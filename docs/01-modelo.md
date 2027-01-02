<a href="../README.md"><img src="img/aerodidactica-logo-compacto.svg" width="200"
     alt="AeroDidáctica"></a>

# Modelos matemáticos y numéricos

[← Índice](../README.md) · [Siguiente: guía de uso →](02-uso.md)

La aplicación resuelve tres modelos de flujo distintos sobre la misma malla, a elección del usuario: las ecuaciones de Navier-Stokes incompresibles, las ecuaciones de Euler compresibles y el flujo potencial incompresible. Todo el cálculo se ejecuta en el navegador, en precisión doble. Los solvers de Navier-Stokes y Euler están escritos en C y compilados a WebAssembly, y el de Euler corre en un hilo aparte; el potencial, la malla y las herramientas de análisis están en JavaScript ([sección 5](#5-implementación-núcleo-en-c-e-hilo-aparte)).

Las magnitudes son adimensionales. La longitud de referencia es la cuerda del perfil (c = 1) o, en el cilindro, su diámetro D. La densidad de referencia es ρ = 1 y, en el solver compresible, la velocidad del sonido aguas arriba es a∞ = 1.

## 1. La malla

Los tres modelos usan una malla estructurada de tipo O, formada por `ni` celdas alrededor del cuerpo y `nj` capas en dirección normal. Es una malla **conforme**: el contorno interior de la malla coincide exactamente con la superficie del cuerpo, nodo a nodo, sin fronteras inmersas ni celdas cortadas.

### Geometrías disponibles

**Perfil NACA de 4 dígitos** `MPXX`, con la distribución de espesor clásica

```
yt = 5·t·( 0,2969·√x − 0,1260·x − 0,3516·x² + 0,2843·x³ − 0,1036·x⁴ )
```

y la línea de curvatura en dos tramos,

```
yc = (m/p²)·(2px − x²)                  si x < p
yc = (m/(1−p)²)·(1 − 2p + 2px − x²)    si x ≥ p
```

aplicada perpendicularmente a la línea media. Los puntos se distribuyen con ley de coseno, lo que concentra nodos en los bordes de ataque y de salida. El borde de salida se cierra (el término −0,1036 x⁴ en lugar del −0,1015 x⁴ original). El origen se sitúa a un cuarto de cuerda del borde de ataque.

**Perfil de Joukowski**: la imagen del círculo de centro (−h, k) que pasa por B = (b, 0) mediante ζ = z + b²/z, escalada a cuerda 1 y con el origen a un cuarto de cuerda. La cuerda se mide en la dirección ξ, desde el punto de menor ξ hasta B′ = 2b. Los nodos se reparten en el ángulo θ del círculo, lo que equivale a la ley de coseno, con una corrección suave para que el nodo central caiga en el borde de ataque. El borde de fuga es una cúspide, sin ángulo. El espesor mínimo que se malla es el de h/b = 0,005 + 0,125·k/b: un 0,65 % de la cuerda sin curvatura, que en la práctica es una placa, y hasta un 4 % con k/b = 0,2 (curvatura del 9 %), el valor máximo de k/b. Ese mínimo crece con la curvatura porque, si no, la malla más gruesa se pliega.

**Placa plana** de espesor ajustable entre el 1 % y el 10 %, con los bordes redondeados mediante un filete de radio igual al semiespesor. El espesor nunca es exactamente nulo, porque la malla en O necesita un contorno interior de área no nula.

**Perfil en diamante**: doble cuña simétrica con el espesor máximo t/c en la mitad de la cuerda, ajustable entre el 2 % y el 15 %; cada cara forma con la cuerda un ángulo δ = arctan(t/c). Es el perfil supersónico clásico, con aristas vivas en los bordes de ataque y de salida y en los dos hombros. Los puntos se reparten con ley de coseno en cada una de las cuatro caras, para concentrar nodos en las cuatro aristas.

**Cilindro** de diámetro D ajustable. Las magnitudes adimensionales (Re, Cl, Cd) se definen con D. Puede **girar** sobre su eje con la velocidad de superficie que fija el cociente α = ΩR/U∞, entre −3 y 3; α > 0 es giro horario, que con la corriente hacia la derecha da sustentación hacia arriba. La geometría y la malla no cambian: el giro solo entra por la condición de pared (secciones 2 y 4).

**Proyectil** bidimensional: ojiva tangente, cuerpo cilíndrico y base plana con la esquina redondeada. La punta lleva un redondeo parabólico de radio 0,6 veces el semidiámetro para evitar una singularidad geométrica; donde ese redondeo alcanza el diámetro del cuerpo queda un pequeño codo, hacia x/L ≈ 0,23. Los puntos del contorno se agrupan hacia la nariz y el centro del culote con la ley s − 0,7 sen(2πs)/(2π) del parámetro de longitud de arco: con un reparto uniforme la nariz quedaba resuelta con unas seis celdas y el Cp de remanso se pasaba un 2 % del valor exacto (validación, sección 13). **No es un cuerpo de revolución**: es la sección longitudinal extruida, de modo que no debe compararse con datos de proyectiles reales.

**Disco actuador** (con los solvers de Euler y potencial): un disco de diámetro D = 1 perpendicular a la corriente, que en 2D es una franja. En Euler se construye con la placa plana de espesor 1 % de D girada 90°, pero sus caras no son pared: forman una **interfaz permeable** con un salto de presión impuesto (ver [3. Solver compresible](#disco-actuador)), y el Mach se limita a 0,6. En potencial el disco salta la presión total y toda su vorticidad está en dos láminas libres que limitan la estela (ver [4. Solver potencial](#disco-actuador-en-flujo-potencial)); la malla solo sirve para mostrar el campo. En los dos el ángulo de ataque y la polar se desactivan.

### Generación

La malla se genera por avance frontal desde la superficie. Cada capa se obtiene desplazando la anterior en dirección normal una distancia que crece geométricamente,

```
δⱼ = δ₀ · r^j
```

donde δ₀ es la altura de la primera celda (entre 0,003 y 0,01 cuerdas, según la resolución) y la razón r se ajusta por bisección para que la última capa alcance el radio exterior prescrito. Tras cada avance se aplica un suavizado laplaciano de la capa, con un número de pasadas que aumenta con la distancia a la pared. Como el suavizado encoge la capa, después se reescala su avance respecto a la anterior para que su radio medio sea el de la capa sin suavizar; sin ese paso el radio real del contorno se quedaba en 6,3 cuerdas en lugar de 10, y en 23,7 en lugar de 40. Con él queda en 10,2 y 40,2 cuerdas en todas las mallas, con la primera celda en su altura nominal; así la malla, muy ajustada al cuerpo cerca de la pared, se vuelve progresivamente circular en el campo lejano.

El radio exterior es de **10 cuerdas en los modelos incompresibles** (Navier-Stokes y potencial) y de **40 cuerdas en el compresible**, donde la influencia del contorno lejano resultó mucho mayor (véase la sección de validación). En Euler se añade además un 10 % de capas radiales.

### Resoluciones

| Nivel | ni × nj (NS) | ni × nj (Euler) | δ₀/c | Celdas (NS) |
|---|---|---|---|---|
| 1 | 64 × 30 | 64 × 33 | 0,010 | 1 920 |
| 2 | 96 × 38 | 96 × 42 | 0,007 | 3 648 |
| 3 | 128 × 46 | 128 × 51 | 0,005 | 5 888 |
| 4 | 160 × 54 | 160 × 59 | 0,004 | 8 640 |
| 5 | 192 × 62 | 192 × 68 | 0,003 | 11 904 |
| 6 | 256 × 92 | 256 × 102 | 0,0024 | 23 552 |
| 7 | — | 384 × 136 | 0,0015 | 52 224 (Euler) |
| 8 | — | 512 × 204 | 0,0012 | 104 448 (Euler) |

El potencial usa los niveles 1 a 5, Navier-Stokes los 1 a 6 y Euler todos; el deslizador llega en cada caso hasta donde el solver está validado.

**Mallas finas.** Las de los niveles 6 a 8 no se generan por avance frontal, que con más de 200 nodos y una primera celda tan fina pliega la malla, sino **dividiendo por dos las celdas de una de las anteriores** en las dos direcciones: la 256 sale de la 128, la 384 de la 192 y la 512 de la 128, dividida dos veces. Los nodos nuevos se interpolan con un polinomio cúbico en los índices de malla, y los de la pared se colocan sobre el contorno exacto del cuerpo, repartiendo esa corrección por las capas próximas. Las mallas quedan **anidadas** (la gruesa está formada por una de cada dos líneas de la fina), lo que sirve tanto para los estudios de convergencia como para arrancar el cálculo en la gruesa.

Al cambiar de resolución, la solución existente se interpola a la malla nueva y el cálculo continúa; en Euler empieza de nuevo.

### Métrica

Las incógnitas se almacenan en el **centro de cada celda** (disposición colocada). De cada cara se precalculan el vector de superficie **S** = `(S_x, S_y)`, el vector **d** que une los dos centros de celda adyacentes y el coeficiente de difusión sobredifusivo

```
g = (módulo de S)² / (S · d)        τ = S − g·d
```

de modo que el flujo difusivo se descompone en una parte ortogonal implícita (proporcional a g) y una corrección explícita de no ortogonalidad (proporcional a **τ**), que es el tratamiento habitual en volúmenes finitos sobre mallas no ortogonales. El denominador **S**·**d** se acota por abajo para evitar divisiones por valores casi nulos en celdas muy oblicuas.

## 2. Solver incompresible

### Ecuaciones

```
∇·u = 0
∂u/∂t + ∇·(u ⊗ u) = −∇p + ν·∇²u
```

con densidad unidad, de modo que p es en realidad p/ρ. **No hay modelo de turbulencia**: lo que se resuelve es flujo laminar bidimensional. El número de Reynolds es Re = U∞·L/ν, con L la cuerda o el diámetro.

### Discretización temporal

Fórmula de diferenciación regresiva de segundo orden (BDF2) con paso fijo Δt = 0,01. El esquema completo no es de segundo orden en el tiempo: el flujo convectivo, el gradiente de presión y la corrección diferida se toman del nivel n y la proyección es incremental, de modo que el acoplamiento es formalmente de primer orden en Δt:

```
( 3·uⁿ⁺¹ − 4·uⁿ + uⁿ⁻¹ ) / (2·Δt) + … = 0
```

### Convección

Upwind de primer orden implícito más una **corrección diferida** que lo eleva a segundo orden:

```
φ_cara = φ_up + β · ∇φ_up · (x_cara − x_up)        con β = 0,9
```

El factor β = 0,9 deja un 10 % de upwind de primer orden como estabilización. Esto introduce una viscosidad numérica del orden de

```
ν_num ≈ (1 − β) · u · h / 2        (u = módulo de la velocidad, h = tamaño de celda)
```

que con la malla más gruesa es comparable a la viscosidad física mínima que permite el deslizador. La consecuencia práctica es que el número de Reynolds efectivo de la simulación puede ser menor que el que indica la interfaz; en la sección de validación se cuantifica su efecto sobre los resultados.

### Acoplamiento presión-velocidad

Método de paso fraccionado (proyección incremental) sobre malla colocada:

1. **Predicción**: se resuelve el sistema de momento con la presión del paso anterior, mediante 4 barridos de Gauss-Seidel. No se itera hasta convergencia; el error residual se absorbe en el avance temporal.
2. **Flujos de cara**: se interpolan con la corrección de **Rhie-Chow**, que resta el salto de presión entre centros menos su interpolación, evitando el modo de presión en tablero de ajedrez propio de las mallas colocadas.
3. **Proyección**: se resuelve la ecuación de Poisson para la corrección de presión,
   ```
   ∇·( (2·Δt/3) · ∇p' ) = ∇·u*
   ```
   y se corrigen los flujos de cara y las velocidades en los centros.

El sistema de Poisson se resuelve con **gradiente conjugado precondicionado**, con un precondicionador de línea: una factorización tridiagonal exacta (algoritmo de Thomas) en la dirección radial, que es la de mayor relación de aspecto de la malla. Se detiene tras 60 iteraciones o cuando `‖r‖² < 10⁻⁴ ‖r₀‖²`, es decir, cuando la norma del residuo ha bajado **dos** órdenes de magnitud. En la práctica manda casi siempre el tope de iteraciones: el cilindro a Re = 100 consume de media 58 de las 60. Apretar la tolerancia a `10⁻⁶` o `10⁻⁸` deja Cl, Cd y el número de Strouhal iguales en las cuatro primeras cifras —en el cilindro a Re = 100, en el NACA 0012 a 10° y en el arranque impulsivo— y cuesta hasta un 50 % más de iteraciones por paso, que restarían fluidez a la simulación en tiempo real.

### Condiciones de contorno

**En la pared** hay dos opciones seleccionables:

*No deslizamiento*: u = v = 0, con el esfuerzo viscoso tratado implícitamente, y ∂p/∂n = 0. Es la condición física de un fluido viscoso.

En el **cilindro giratorio** el fluido junto a la pared se mueve con ella: la velocidad impuesta en la cara de pared de centro (x, y), con el origen en el eje, es

```
u_w = Ω·y,   v_w = −Ω·x,   Ω = α·U∞/R      (α > 0: giro horario)
```

Entra en el término difusivo implícito de la primera celda y en el valor de pared con que se calculan los gradientes. La pared sigue siendo impermeable, porque esa velocidad es tangente a la superficie, así que la ecuación de la presión no cambia. La circulación no se impone: la crea la viscosidad, que arrastra el fluido a favor del giro de un lado y lo frena del otro.

*Deslizamiento*: impermeabilidad (u·n = 0) y **esfuerzo cortante nulo**. En una pared curva esto no equivale a anular la derivada normal de la velocidad tangencial, porque

```
τ_tn = μ · ( ∂u_t/∂n − κ·u_t ) = 0     ⟹     ∂u_t/∂n = κ·u_t
```

con κ la curvatura local. El código incorpora ese término de curvatura, calculado cara a cara y anulado en aristas vivas como el borde de salida. En las fuerzas se incluye además el esfuerzo **normal** viscoso `2μ·∂u_n/∂n`, que no se anula aunque la cortadura lo haga. Ambas correcciones se añadieron tras detectar en la validación del cilindro que su ausencia subestimaba el arrastre en un factor próximo a dos.

**En el contorno exterior** se distingue entre caras de entrada y de salida según el signo de U∞·n. En las de entrada se impone la velocidad incidente y gradiente de presión nulo; en las de salida, p = 0 y velocidad convectada con gradiente nulo.

El caudal que transporta la cantidad de movimiento por una cara de salida es el **de la cara, ya proyectado**, el mismo que cierra la masa de su celda, y no el de la corriente libre U∞·n. La diferencia importa: con el de la corriente libre, el término convectivo de las celdas del borde incluía una fuente ficticia igual a u por el desajuste entre los dos caudales, que disparaba la velocidad en las tres últimas capas (hasta 3 U∞ en el cilindro a Re = 40 con la malla media). Si por una de esas caras entra fluido, ese caudal se trata de forma explícita, para no restar de la diagonal.

Con el **cilindro girando** la corriente lejana incluye además el torbellino de su circulación, como en el solver potencial: en las caras de entrada la velocidad es U∞ más la inducida por Γ en el centro del cilindro, y en las de salida la presión es la de Bernoulli de esa corriente, p = ½(U∞² − |V_lejana|²). La circulación se estima por Kutta-Joukowski, Γ = Cl·U∞·D/2, suavizada con una constante de tiempo de cinco tiempos convectivos. Con Cl de hasta 10, el torbellino aún inclina la corriente unos 2° a 25 diámetros, y sin esta corrección el arrastre dependía del tamaño del dominio: a Re = 20 y α = 3 pasaba de 1,34 a 0,91 al llevar el contorno de 13 a 63 diámetros; con ella queda entre 0,77 y 0,81 ([validación, sección 18](03-validacion.md#17-cilindro-giratorio-efecto-magnus)). En los perfiles, con Cl < 1,5 y el contorno a 10 cuerdas, el efecto es del orden del 1 % del arrastre y no se aplica.

### Fuerzas

Se integran la presión y el esfuerzo viscoso sobre las caras de la pared, y se proyectan sobre las direcciones perpendicular y paralela a la corriente incidente:

```
Cl = (Fy·cos α − Fx·sen α) / (½·ρ·U∞²·L)
Cd = (Fx·cos α + Fy·sen α) / (½·ρ·U∞²·L)
```

Con las mismas fuerzas de cara se integra el **momento de cabeceo** respecto al cuarto de cuerda, positivo a encabritar, y de él sale el **centro de presiones**:

```
Cm,c/4 = Σ (y·Fx − (x − x_c/4)·Fy) / (½·ρ·U∞²·L²)
x_cp/c = 1/4 − Cm,c/4 / Cn,        Cn = Fy / (½·ρ·U∞²·L)
```

con (x, y) el centro de cada cara de pared en ejes del cuerpo y Cn la fuerza normal a la cuerda. El esfuerzo viscoso se calcula siempre con la velocidad **relativa a la pared**, que en el cilindro giratorio es u − u_w.

En el cilindro giratorio se integra además el **par sobre el eje**, que solo recibe la cortadura, y la potencia necesaria para mantener el giro:

```
C_M = M / (½·ρ·U∞²·D²)      (par del fluido sobre el cilindro, horario positivo)
C_P = −Ω·M / (½·ρ·U∞³·D) = −2·α·C_M
```

C_M es negativo cuando el fluido frena el giro, y C_P es la potencia de giro adimensionalizada como el arrastre: el coste energético de la sustentación por efecto Magnus. No incluye la potencia que hay que gastar contra el arrastre para remolcar el cilindro, que es C_D. El momento es el mismo en ejes de viento o de cuerpo, porque el punto de referencia está sobre el eje de giro. Los tres solvers lo calculan, y en el cilindro no se muestra. El centro de presiones solo aparece cuando |Cn| > 0,05: con fuerza normal casi nula se va al infinito.

## 3. Solver compresible

### Ecuaciones

Ecuaciones de Euler en forma conservativa, con gas ideal y γ = 1,4:

```
∂U/∂t + ∇·F(U) = 0          con U = (ρ, ρu, ρv, E)ᵀ
```

No hay viscosidad física: toda la disipación es numérica. El estado aguas arriba es ρ∞ = 1, p∞ = 1/γ, de modo que a∞ = 1 y la velocidad incidente coincide numéricamente con el número de Mach.

### Discretización espacial

Volúmenes finitos con flujo numérico **HLL**,

```
F_HLL = ( S_R·F_L − S_L·F_R + S_L·S_R·(U_R − U_L) ) / ( S_R − S_L )
```

con las velocidades de onda estimadas como `S_L = min(0, u_L − a_L, u_R − a_R)` y `S_R = max(0, u_L + a_L, u_R + a_R)`. HLL no resuelve la onda de contacto, lo que lo hace robusto frente a choques fuertes a costa de difundir algo más la estela y las capas de cortadura.

La reconstrucción es **MUSCL** sobre variables primitivas, con el limitador de van Albada

```
ψ(a,b) = a·b·(a+b) / (a² + b²)   si a·b > 0 ;    ψ(a,b) = 0   si a·b ≤ 0
```

que da segundo orden en las zonas suaves y conserva la monotonía en los choques.

### Avance temporal

Runge-Kutta de dos etapas con **paso de tiempo local**, calculado celda a celda con un CFL de 0,9 a partir del radio espectral. Esto acelera mucho la convergencia al estado estacionario, pero significa que **el transitorio que se ve en pantalla no es físicamente temporal**: solo el estado final converge a la solución estacionaria. El simulador compresible no debe usarse para fenómenos no estacionarios como el buffet transónico.

### Disco actuador

El disco reproduce la teoría de cantidad de movimiento de Rankine-Froude: el fluido lo atraviesa y su flujo de cantidad de movimiento salta

```
Δ(p + ρuₙ²) = J = ± C_T · ½ρ∞U∞²      (Δ: aguas abajo menos aguas arriba)
```

con signo positivo en **hélice** (el disco empuja el fluido y le añade energía) y negativo en **turbina** (lo frena y le extrae energía). C_T = T/(½ρ∞U∞²D) es el coeficiente de empuje, que se fija con un control (de 0 a 2 en hélice y de 0 a 0,95 en turbina).

**J no es exactamente el salto de presión.** En flujo incompresible la velocidad es la misma a los dos lados del disco y Δp = J, como en los libros. En un gas la densidad cambia al cruzarlo, y con ella la velocidad: para saltos pequeños, Δp = J/(1 − Mₙ²), con Mₙ el Mach normal en el disco. En los cálculos con C_T = 1, la presión salta 1,12 · ½ρ∞U∞² a M∞ = 0,3 y 1,47 a M∞ = 0,5, mientras que p + ρuₙ² salta 1,02 y 1,05, medido en las celdas contiguas al disco. El empuje es J por la superficie en todos los casos.

**Límite por bloqueo.** En hélice, el tubo de corriente se estrecha antes del disco y el flujo se acelera. Si C_T y el Mach son altos, alcanza M = 1 justo delante del disco y el tubo se **bloquea**: no hay solución estacionaria con ese empuje, igual que en una tobera. La teoría compresible da el C_T en que ocurre: 2,70 a M∞ = 0,45, 1,90 a 0,5, 1,35 a 0,55 y 0,95 a 0,6. El control se detiene en el 97 % de ese valor, que es 2 hasta M∞ = 0,45, 1,88 a 0,5, 1,33 a 0,55 y 0,93 a 0,6. Además, la presión que el esquema traslada al lado de aguas arriba del disco no puede bajar del 10 % de la local, de modo que un transitorio brusco no rompe el cálculo.

**Geometría.** La placa de espesor 1 % de D tiene sus puntos de malla enfrentados: el punto k de la cara de aguas arriba está a la misma altura que el n − k de la de aguas abajo, de modo que cada cara i forma pareja con la cara n − 1 − i. Cada cara se descompone en dos partes: su proyección sobre el plano del disco (normal +x) es permeable y lleva el salto; la componente a lo largo del disco, que solo existe en las puntas redondeadas, se trata como pared, como el canto de una placa de espesor finito. El salto se aplica completo en el 96 % central del disco y se anula de forma gradual (coseno al cuadrado) en el 4 % de cada extremo, para evitar la singularidad de un salto brusco en la punta; por eso el C_T aplicado es un 2 % menor que el nominal, y la línea de valores muestra el aplicado.

**Flujo a través de la interfaz.** En cada pareja de caras se resuelve un problema de Riemann entre el estado de aguas arriba y el de aguas abajo **llevado a aguas arriba** con las condiciones de salto del disco ideal, que es isentrópico:

```
Δp = J/(1 − Mₙ²),   p* = p − Δp,   ρ* = ρ (p*/p)^(1/γ),   ρ* uₙ* = ρ uₙ,   componente tangencial continua
```

Así, en el estado de equilibrio los dos estados del problema de Riemann coinciden y el salto impuesto no se interpreta como una onda. La celda de aguas arriba recibe el flujo resultante; la de aguas abajo, ese mismo flujo más J·A en la cantidad de movimiento normal y J·uₙ·A en la energía, que es la potencia que el disco añade (o extrae). Los estados se reconstruyen con MUSCL a cada lado, con la celda contigua y la siguiente en dirección x, de modo que la interfaz es de segundo orden como el resto de caras. La masa se conserva exactamente; el empuje sobre el fluido es T = ΣJ·A y la potencia, P = ΣJ·uₙ·A.

**Flujo numérico y bajo Mach.** Con el disco, el flujo HLL se sustituye por **HLLC** (Toro), que restaura la onda de contacto y conserva las capas de cortadura que limitan la estela: con HLL la estela se difuminaba en dos o tres diámetros. Además se aplica la **corrección de bajo Mach** de Thornber et al. (2008), que reduce el salto de velocidad reconstruido en cada cara por el Mach local: a Mach bajo la disipación de los esquemas compresibles es proporcional a la velocidad del sonido y no a la del flujo, y frenaba la estela. Ninguno de los dos cambios afecta al resto de geometrías.

**Lecturas.** La línea de valores muestra el C_T aplicado, la velocidad media en el disco u_disco/U∞ (el caudal que lo atraviesa dividido por D), y además el rendimiento propulsivo η = T·U∞/P en hélice, o el coeficiente de potencia extraída C_P = P/(½ρ∞U∞³D) en turbina. Junto a cada una aparece la **teoría de cantidad de movimiento compresible** al Mach del cálculo (tubo de corriente unidimensional, isentrópico fuera del disco, con el mismo salto que impone el solver) y la incompresible, a la que tiende cuando M → 0:

```
turbina: u_disco = U∞(1 − a),  C_T = 4a(1 − a),  C_P = 4a(1 − a)²,  máximo 16/27 en a = 1/3 (Betz)
hélice:  u_disco = U∞(1 + a'), C_T = 4a'(1 + a'), η = 1/(1 + a') = 2/(1 + √(1 + C_T))
```

A M∞ = 0,3 la diferencia entre ambas teorías es del 1 al 3 %: el flujo se acelera o se frena lo bastante como para que la densidad cambie.

### Condiciones de contorno

**Pared**: condición de deslizamiento exacta para flujo no viscoso, aplicada mediante la presión en la celda adyacente (solo contribución normal al flujo de cantidad de movimiento). Por eso el giro del cilindro no tiene efecto en Euler: sin viscosidad la pared no puede transmitir el movimiento al fluido, y la circulación, nula al principio, sigue nula por el teorema de Kelvin. El control se desactiva y lo explica; lo mismo ocurre en Navier-Stokes con pared de deslizamiento.

**Contorno exterior**: tratamiento característico basado en los invariantes de Riemann. En caras supersónicas se impone el estado aguas arriba o se extrapola el interior según el signo de la velocidad normal; en caras subsónicas se combinan los invariantes entrante y saliente y se reconstruye el estado de contorno conservando la entropía del lado correspondiente.

## 4. Solver potencial

El tercer modelo prescinde a la vez de la viscosidad y de la compresibilidad: flujo **irrotacional** e incompresible, que es la aproximación clásica con la que empieza cualquier curso de aerodinámica.

### Formulación: función de corriente

Se resuelve la función de corriente ψ en lugar del potencial de velocidades φ. La razón es topológica: el exterior de un perfil es un dominio doblemente conexo y φ es **multivaluado** en él, porque salta el valor de la circulación cada vez que se rodea el cuerpo; usarlo obliga a introducir un corte de rama. ψ es monovaluada y evita ese problema.

```
nabla^2 psi = 0
psi = cte            en el cuerpo   (la constante la fija la condicion de Kutta)
psi = U (y cos a - x sin a) + Gamma/(2 pi) ln r     en el contorno exterior
u =  d psi / dy        v = - d psi / dx
```

El operador discreto es **el mismo laplaciano** que usa la proyección de presión del solver incompresible —los coeficientes de dos puntos de cada cara, con la corrección no ortogonal aplicada de forma diferida— pero con Dirichlet en la pared y en el contorno exterior en lugar de Neumann. Se resuelve con el mismo gradiente conjugado precondicionado por líneas radiales, con tolerancia mucho más fina, `‖r‖² < 10⁻¹⁶ ‖r₀‖²` (ocho órdenes de magnitud en la norma del residuo), porque el resultado se compara con soluciones exactas. Apurarla más no cambia la circulación más allá de la sexta cifra.

### Circulación y condición de Kutta

El problema es lineal, de modo que la circulación no se itera: se superponen dos soluciones.

```
psi_1 :  psi = 0 en el cuerpo, campo lejano completo
psi_2 :  psi = 1 en el cuerpo, campo lejano nulo     (modo de circulacion)
psi   =  psi_1 + lambda psi_2
```

El valor de λ sale de una condición algebraica:

- **Perfil NACA y placa plana.** Condición de Kutta: la velocidad ha de ser finita en el borde de fuga, lo que equivale a que las velocidades tangenciales a ambos lados sean iguales. En la malla en O el borde de fuga es el nodo `i = 0`, y las dos celdas de pared que lo flanquean son `i = 0` e `i = ni-1`. Imponiendo que sus derivadas normales de ψ se compensen, λ se despeja de una ecuación lineal.
- **Cilindro y proyectil.** No hay borde de fuga: lo que fija la circulación es la simetría, Γ = 0, y λ se despeja de la misma forma a partir de la circulación de cada modo.
- **Cilindro giratorio.** El potencial no sabe cuánta circulación crea el giro, porque eso lo decide la viscosidad. Se impone la idealización de los textos, como si el giro arrastrara el fluido sin pérdidas: **Γ = 2πR·ΩR = 2πR·U∞·α**, que da Cl = 2πα. Los remansos están en sen θ = −α/2; a α = 2 se juntan en la parte inferior del cilindro y por encima se despegan del cuerpo, hasta r/R = (α + √(α² − 4))/2. La herramienta lo indica como idealización bajo el control.

La circulación se obtiene integrando la derivada normal de ψ sobre la pared, `Gamma = contorno de (d psi / dn) ds`. Como en toda la herramienta, Γ se toma **positiva en sentido horario**, el convenio habitual en aerodinámica: un perfil que sustenta tiene Γ > 0 y Kutta-Joukowski se escribe L' = ρ U∞ Γ.

### Campo lejano

Imponer en el contorno exterior solo la corriente uniforme introduce error, porque el campo de un vórtice decae como 1/r y su función de corriente crece como ln r: a diez cuerdas todavía pesa. Por eso al contorno se le impone corriente uniforme **más vórtice**, con la circulación de la propia solución. Como esa circulación no se conoce de antemano, el par (solución, campo lejano) se itera: converge en dos o tres pasadas, y el modo ψ₂ no hace falta recalcularlo porque no depende del campo lejano.

Con esa corrección el dominio no necesita ser mayor que el de Navier-Stokes: llevarlo de 10 a 25 cuerdas cambia el Cl en menos de un 0,05 % y en cambio empeora el muestreo cerca del cuerpo, porque reparte las mismas celdas sobre más espacio. Se mantiene por tanto en **10 cuerdas**, con lo que los tres modelos comparten exactamente la misma malla y la comparación entre ellos no arrastra ninguna diferencia de discretización.

### Presión y velocidad en la pared

La presión es algebraica, de Bernoulli, sin resolver nada:

```
p = 1/2 ( U^2 - |V|^2 )
```

La velocidad en el interior se obtiene del gradiente de ψ por Green-Gauss. En la **primera capa de celdas**, sin embargo, ese gradiente pierde precisión porque la capa es muy delgada y la celda tiene una relación de aspecto grande; allí se usa en su lugar la derivada normal de ψ a la pared, `(psi_c - psi_pared) / d_n`, que es justo la velocidad tangencial y resulta mucho más exacta.

### Disco actuador en flujo potencial

Con el solver potencial, el disco es el de la teoría de cantidad de movimiento en su forma más pura: incompresible, sin viscosidad y con la estela limitada por dos **láminas de vorticidad libres**. El disco (x = 0, |y| < D/2) salta la presión total

```
p0_abajo − p0_arriba = J = ±C_T · ½ρU∞²        (+ hélice, − turbina)
```

con la velocidad continua: no tiene vorticidad propia. Cada línea de corriente que lo atraviesa lleva desde entonces su nueva presión total, de modo que dentro de la estela p₀ vale p₀∞ + J y fuera, p₀∞. En la frontera, la presión estática debe ser la misma a ambos lados (la lámina no soporta fuerza), lo que con Bernoulli a cada lado fija el salto de velocidad tangencial:

```
½(q_dentro² − q_fuera²) = J/ρ   ⇒   γ = q_dentro − q_fuera = J / (ρ q̄),     q̄ = (q_dentro + q_fuera)/2
```

Es decir, J = ρ γ q̄: el teorema de Kutta-Joukowski aplicado a la lámina. Cada lámina es además línea de corriente, y su forma no se conoce de antemano.

**Cálculo.** La velocidad en cualquier punto es la de la corriente libre más la que inducen las dos láminas (Biot-Savart), sin malla:

- Cada lámina se discretiza en segmentos rectos desde la punta del disco hasta 1000 D aguas abajo, con longitudes en progresión geométrica (0,25 % de D en la punta y un 6 % más cada segmento: unos 175), más una cola recta hasta x = 10⁵. La intensidad varía linealmente a lo largo de cada segmento y es continua en los nodos; la velocidad y la función de corriente de cada segmento se integran de forma exacta. Con intensidad constante a trozos, los saltos de intensidad en los nodos inducían una velocidad normal singular y la lámina dejaba pasar caudal: un 0,9 % a 20 D en la turbina más cargada, frente al 0,05 % con intensidad lineal.
- La forma y la intensidad se iteran desde las láminas rectas de la teoría unidimensional: cada segmento se orienta según la velocidad en su punto medio, que es la media de los dos lados (valor principal, que incluye la contribución del propio segmento), y la intensidad en cada nodo se ajusta a γ = J/q̄, con q̄ la media de los puntos medios vecinos. Con relajación 0,7, converge en 13 a 47 iteraciones, entre 0,15 y 0,6 s.
- El caudal por el disco se integra en x = 0 con 400 puntos agrupados hacia las puntas; la velocidad de la estela lejana se lee en el eje a 500 D.
- Velocidad y presión se evalúan en los centros de celda para dibujar el campo, con p = p₀ − ½ρ|V|² y p₀ según el lado. La presión total se colorea píxel a píxel, porque su frontera son las láminas; el volumen de control evalúa el campo exacto en cada punto de sus lados, porque la interpolación entre celdas emborronaría los saltos de las láminas.

Por construcción, este modelo **no tiene difusión numérica en la estela**, que es lo que en Euler impide reproducir el máximo de Betz. Su error es el de la discretización de las láminas, de primer orden en el crecimiento de los segmentos: en u_disco, 1,1 · 10⁻⁴ U∞ cerca del óptimo de Betz, 1,8 · 10⁻⁴ U∞ en C_T = 0,95 y 2,3 · 10⁻⁴ U∞ en la hélice con C_T = 2 (ver [validación](03-validacion.md#19-disco-actuador-en-flujo-potencial)). El empuje es el que impone el disco, T = J·D, y la potencia, P = J·Q, con Q el caudal por el disco. La línea de valores las compara con la teoría unidimensional incompresible.

**Vista lejana y tubo de corriente.** La malla del disco en potencial llega a 150 D del disco, porque solo sirve para dibujar, y el selector «Vista» abre la ventana a 5, 20 o 100 D (en Euler, la vista de 100 D muestra el dominio entero, de radio 40 D). El **tubo de corriente** es un volumen de control limitado por las dos líneas de corriente que pasan por las puntas del disco y por dos caras verticales, la entrada y la salida, a distancias de 0,5 a 400 D. Las líneas de corriente se obtienen resolviendo ψ(x, y) = ψ_punta en 111 estaciones a cada lado, con la función de corriente exacta de las láminas y el método de falsa posición con la modificación de Illinois, robusto aunque ψ tenga un quiebro en la lámina. En cada cara se integran con 600 puntos el caudal, el flujo de energía cinética, la potencia de la presión, el flujo de cantidad de movimiento x y la fuerza de presión; sobre las paredes laterales, la fuerza de presión. Con ellos se comprueban

```
energía:                 Δ[∫(p − p∞)u dy] + Δ[∫½ρV²u dy] = J·Q
cantidad de movimiento:  Δ[∫ρu² dy] = J·D + F_presión,caras + F_presión,laterales
```

Lejos del disco la presión en las caras tiende a la ambiente y quedan las fórmulas de los problemas de clase, P = ½ρQ(u_e² − U∞²) y T = ρQ(u_e − U∞).

### Solución exacta del perfil de Joukowski

El flujo alrededor del círculo es el del cilindro con circulación. Con z′ = z + h − ik y Γ horaria positiva, el potencial complejo W = φ + iψ es

```
W = U∞·[z′·e^(−iα) + R²·e^(iα)/z′] + (iΓ/2π)·ln(z′/R)
```

y la velocidad en el plano del perfil se obtiene con la regla de la cadena,

```
u_ζ − i·v_ζ = (u − i·v)·z²/(z² − b²)
```

La condición de Kutta pone el remanso en B, θ = −(α + β), y fija Γ = 4πU∞R·sen(α + β). Con L′ = ρU∞Γ y la cuerda verdadera, Cl = 8π(R/c)·sen(α + β); con c ≈ 4R queda 2π·sen(α + β), y β = −α_L=0 es exacto. En el borde de fuga la velocidad es 0/0, y su límite es U∞·cos(α + β)·b/R. Para dibujar el campo en el plano ζ se invierte la transformación píxel a píxel, con la raíz que cae fuera del círculo.

### Lo que esto implica

No hay marcha temporal: el resultado sale de dos resoluciones lineales. Un caso completo tarda entre 0,1 y 2,3 segundos según la malla, y la polar entera, trece ángulos, unos ocho segundos, frente a alrededor de un minuto del solver viscoso. El mismo enlace devuelve siempre exactamente el mismo campo, cosa que no ocurre en los otros dos modelos, donde lo que se ve depende de cuánto se haya dejado converger.

## 5. Implementación: núcleo en C e hilo aparte

Las secciones 2 y 3 describen los métodos; esta, cómo se ejecutan. El programa [`fuentes/nucleo.c`](../fuentes/nucleo.c) contiene la iteración de Euler y el paso de Navier-Stokes, y se compila a **WebAssembly** con `fuentes/compila.sh`, que además lo incrusta en la página: sigue siendo un único fichero HTML sin dependencias. Es una traducción del método, no un método nuevo: las mismas ecuaciones discretas, el mismo flujo HLL, los mismos limitadores y tolerancias, en precisión doble. Lo que cambia es la forma de recorrer la memoria, con una matriz por variable y bucles por filas de la malla, que el compilador convierte en instrucciones vectoriales (SIMD de 128 bits). La idea procede del túnel supersónico de VirtualLab, otro simulador del autor.

La versión en JavaScript se conserva dentro de la página (`stepJS`, `stepEJS`) con dos papeles: es la **referencia** con la que se comprueba el núcleo, del que solo difiere en el redondeo ([validación, sección 21](03-validacion.md#21-núcleo-en-c-y-mallas-finas)), y la **reserva** si el navegador no admite WebAssembly.

**Hilo aparte.** En Euler, donde solo interesa el estado final, el núcleo itera sin parar en un *Web Worker* mientras la página dibuja. Cada pocas decenas de milisegundos envía el campo; si entretanto ha cambiado algo (ángulo, Mach, malla, geometría), la página descarta lo recibido y envía el estado nuevo. Navier-Stokes se calcula en el hilo de la página, tres pasos por fotograma, porque ahí el tiempo sí es físico y la animación debe ir a ritmo constante.

**De gruesa a fina.** En las mallas finas de Euler el cálculo empieza en las más gruesas que están contenidas en ella: 6000 iteraciones en la de una de cada cuatro (o dos) líneas, 3000 en la intermedia y el resto en la pedida. El campo grueso convergido es un punto de partida mucho mejor que la corriente uniforme, porque las perturbaciones de presión tienen que recorrer cuarenta cuerdas y en una malla fina, con pasos de tiempo locales pequeños, tardan muchas iteraciones. La línea de valores indica en qué malla se está calculando. El estado final no depende del camino: es la solución estacionaria del mismo esquema en la malla pedida.

**Lo que no se ha tomado de VirtualLab.** Su núcleo usa el flujo HLLC, precisión simple, presión de pared extrapolada y una malla que llega solo a las paredes del túnel. HLLC se probó aquí y se descartó: en el cilindro a M = 3 produce un *carbunclo* (una deformación espuria del choque de proa) que eleva la presión de remanso un 17 %. La presión de pared extrapolada linealmente también se probó: apenas cambia los perfiles y empeora el remanso subsónico (Cp máximo 1,17 en lugar de 1,14 a M = 0,5 en la malla media, frente a 1,06 exacto). Y el dominio de 40 cuerdas es necesario en flujo exterior.

## 6. Diagnósticos derivados

- **Coeficiente de presión**: Cp = p / (½ρU∞²); en el solver compresible se usa la presión relativa al valor aguas arriba.
- **Vorticidad**: ω = ∂v/∂x − ∂u/∂y, reconstruida con el mismo operador de gradiente de volúmenes finitos.
- **Coeficiente de fricción** en la pared, y detección de los puntos de separación donde cambia de signo.
- **Puntos críticos del campo de velocidad**: en la pared, por cambio de signo de la velocidad tangencial en la primera capa de celdas, distinguiendo remanso de separación según el flujo diverja o converja; en el interior, por el **índice de Poincaré** de cada celda, calculado como el giro acumulado del vector velocidad a lo largo de su contorno. Un índice +1 corresponde a un vórtice y −1 a una silla; el signo se corrige con la orientación real de las celdas, que depende de la geometría.
- **Circulación**: integral de línea de la velocidad sobre una línea de malla a distancia ajustable, comparada con el teorema de Kutta-Joukowski, Cl = 2Γ/(U∞c).
- **Arranque impulsivo**: el campo inicial es la corriente uniforme, y la primera proyección de presión lo convierte en el flujo potencial **sin circulación**, que es exactamente la condición de partida de un cuerpo puesto en marcha de golpe. Mientras la opción está activa, la malla se genera con un contorno exterior a **30 cuerdas** en lugar de 10, para que la vorticidad desprendida tarde en salir del dominio. Cada 0,05 unidades de tiempo se registran:
  - la circulación sobre dos líneas de malla: una **cercana**, a distancia ajustable, que encierra el cuerpo pero no la estela, y otra **lejana**, tres capas antes del contorno exterior (a unas 15 cuerdas), que encierra también la vorticidad desprendida. La de la estela se obtiene como diferencia, Γ_estela = Γ_lejano − Γ_cercano;
  - el **centro de la vorticidad desprendida**, centroide ponderado por área de la vorticidad de signo contrario a la del cuerpo, fuera del contorno cercano y aguas abajo del borde de salida;
  - el Cl, que se compara con la **función de Wagner** en la aproximación de Jones, φ(s) = 1 − 0,165 e^(−0,0455 s) − 0,335 e^(−0,3 s), con s = 2U∞t/c. La amplitud Cl∞ se ajusta por mínimos cuadrados con los puntos de s ≥ 1, para excluir el pico impulsivo del instante inicial, que corresponde a la masa añadida y en la teoría es una delta.
- **Volumen de control**: sobre un rectángulo que el usuario dibuja, cada lado se integra con la regla del punto medio en 192 subintervalos, muestreando el campo de la pantalla por interpolación bilineal; los gradientes de velocidad para los esfuerzos viscosos se obtienen por diferencias centradas. Se calculan por lado los flujos de masa, cantidad de movimiento y energía cinética, las fuerzas de presión y viscosas y sus potencias. La fuerza sobre el cuerpo se despeja del balance de cantidad de movimiento, F = −∮p n ds + ∮τ·n ds − ∮ρ(u − U∞)(u·n) ds − d/dt∫ρu dV, con el flujo medido como déficit respecto a la corriente incidente para que el pequeño error de cierre de masa no se multiplique por U∞. El término transitorio se evalúa integrando ρu en el interior y derivando entre instantes separados al menos 0,25 unidades de tiempo; en Euler no se calcula, porque el paso de tiempo local no es físico.
- **Sonda y número de Strouhal**: la sonda registra en un punto la velocidad, una componente, Cp o la vorticidad. Cuando la señal oscila, el periodo se obtiene de los cruces ascendentes de su media en la segunda mitad de la serie, y St = L/(T·U∞).
- **Bernoulli a lo largo de una línea de corriente**. La línea se integra sobre el campo muestreado en pantalla, el mismo que usa el volumen de control, con un esquema de Runge-Kutta de segundo orden, dirección normalizada y paso de medio píxel, hacia aguas arriba y hacia aguas abajo del punto pulsado. Se detiene al salir de la vista, al tocar el cuerpo o cuando la velocidad cae por debajo del 2 % de U∞; si el extremo tiene menos del 15 % de U∞ se considera un punto de remanso. En cada punto se interpolan p, u, v, ρ y la vorticidad. En Euler, la presión total isentrópica es p₀ = p(1 + (γ−1)/2·M²)^(γ/(γ−1)), con la presión absoluta y M = |V|/√(γp/ρ). El aviso de flujo no estacionario de Navier-Stokes compara la presión total media a lo largo de la línea entre fotogramas: salta si varía más de 0,005 q∞ por unidad de tiempo adimensional. En Euler el aviso es de convergencia: el máximo de las variaciones de Cl, Cd y, con el disco, su caudal, por cada mil iteraciones, con una memoria que decae en unas 300 iteraciones para que no lo engañen las oscilaciones; salta por encima de 0,005.
- **Corte lineal**: el segmento dibujado se muestrea en 401 puntos equiespaciados con la misma interpolación bilineal del campo de pantalla que el volumen de control (y la solución exacta en el disco potencial). De las variables primitivas interpoladas (u, v, p y, en Euler, ρ) se deducen las demás: |V|, Cp, la presión total incompresible Cp₀ = Cp + |V|²/U∞², la vorticidad del mismo campo que usa Bernoulli y, en Euler, M = |V|/√(γp/ρ), p/p∞ = γp, ρ/ρ∞, T/T∞ = γp/ρ, T₀/T₀∞ = (T/T∞)(1 + (γ−1)/2·M²)/(1 + (γ−1)/2·M∞²), p₀/p₀∞ isentrópica y (s − s∞)/c_v = ln(γp/ρ^γ), con p la presión absoluta adimensionalizada con ρ∞a∞². Las magnitudes derivadas se calculan de las primitivas interpoladas, no se interpolan: a través de un choque, donde las primitivas tienen pendiente fuerte, la diferencia entre ambas maneras es del orden del error de interpolación.
- **Ala finita**: línea sustentadora de Prandtl. Con y = −(b/2)·cos θ y Γ = 2bV∞·ΣAₙ·sen nθ (b es la envergadura), se impone en 60 estaciones de media ala

  ```
  ΣAₙ·sen nθ·(sen θ + n·μ) = μ·sen θ·(α − α_L=0),   μ = a₀·c(θ)/(4b)
  ```

  con n impar, porque el ala es simétrica. De ahí salen C_L = π·AR·A₁, α_i = w/V∞ = ΣnAₙ·sen nθ/sen θ, C_D,i = π·AR·ΣnAₙ² y e = A₁²/ΣnAₙ². El sistema es lineal en α, así que la pendiente a se obtiene de la parte sin torsión. Los datos de la sección, a₀ y α_L=0, salen en potencial de dos resoluciones auxiliares a 0° y 6° (Cl = a₀·sen(α − α_L=0) es exacto en ese modelo), tras las que el campo queda idéntico; en Navier-Stokes, de una recta ajustada a la polar entre −4° y 4°. El c_d del ala es la media, ponderada con la cuerda, del de la polar a cada α_eff.
- **Balance de energía en el volumen de control**. Se separa la ecuación de la energía cinética de la de la interna. Los flujos se integran sobre los lados del rectángulo con la misma regla de 192 puntos que la cantidad de movimiento; los términos de volumen, sumando sobre las celdas de la malla cuyo centro cae dentro:
  - **p∇·v**: la divergencia de cada celda se obtiene con Green-Gauss sobre sus caras (flujo nulo en las de pared, salvo en el disco actuador, donde el volumen que lo atraviesa sale de una celda y entra en la de enfrente); las contribuciones negativas (compresión) y positivas (expansión) se acumulan por separado. En Euler se usa la presión absoluta, igual que en la potencia de presión y en ρe = pₐ/(γ − 1).
  - **Disipación en Navier-Stokes**: φᵥ = ν[2(∂u/∂x)² + 2(∂v/∂y)² + (∂u/∂y + ∂v/∂x)²] con los gradientes de la malla, por el área de la celda. El residuo del balance de energía cinética es la disipación numérica del esquema.
  - **Disipación en Euler**: no hay viscosidad, pero sí producción de entropía en choques y por el esquema. Para cada celda se calcula el balance de T∞s = ln(γp/ρ^γ)/(γ(γ − 1)) con flujos de cara centrados, y se multiplica por T/T∞ = γp/ρ para obtener ρT·Ds/Dt. Se atribuye a un choque cuando la celda se comprime con fuerza (−∇·v·h/a > 0,05) y el Mach de ella o de alguna vecina supera 1; el resto se cuenta como numérica. Como contraste, el flujo de entropía por el contorno, T∞∮ρ(s − s∞)(V·n)ds, se compara con D·U∞ (teorema de Oswatitsch).
  - **Corrección de masa**: en los modelos incompresibles la presión solo está definida salvo una constante, y si el muestreo de los lados deja un caudal residual Σṁ = ∮V·n ds ≠ 0, el balance arrastra un término p₀·Σṁ. Se descuenta, con p₀ medida como la media de p + ½V² sobre el contorno.
- **Schlieren numérico**: módulo del gradiente de densidad, análogo a una visualización schlieren.
- **Compresión y expansión p∇·v** (solo Euler): presión absoluta por la divergencia de cada celda, obtenida con Green-Gauss y dividida por su área. Es la densidad del término de intercambio reversible entre energía cinética e interna.
- **Trazador pasivo**: un escalar φ transportado por el flujo, que resuelve

  ```
  ∂φ/∂t + u·∇φ = 0
  ```

  con φ = 1 impuesto en las celdas que el usuario marca como focos de emisión, φ = 0 en el contorno de entrada y extrapolación en el de salida. Se discretiza con volúmenes finitos sobre los mismos flujos de cara que usa el solver, reconstrucción **MUSCL de segundo orden con limitador de van Albada** y avance explícito con subpasos ajustados al número de Courant local, acotando φ al intervalo [0, 1] en cada subpaso. No lleva difusividad física: toda la dispersión que se observa es numérica, lo que lo convierte en un indicador visual de la calidad de la malla. Esta ecuación solo se integra mientras el campo está seleccionado en pantalla; en cuanto se elige otro, φ se pone a cero y deja de calcularse.
- **Polar**: barrido automático de ángulo de ataque entre −4° y 20°, con un número fijo de pasos por punto y promediado de la última parte de la ventana. Como referencia se superpone la teoría de perfiles delgados, Cl = 2π(α − α₀), con la corrección de Prandtl-Glauert en régimen compresible subsónico.

## 7. Resumen de hipótesis

| | Incompresible | Compresible | Potencial |
|---|---|---|---|
| Ecuaciones | Navier-Stokes | Euler | Laplace (ψ) |
| Dimensión | 2D | 2D | 2D |
| Turbulencia | ninguna (laminar) | no aplica | no aplica |
| Viscosidad | física + numérica | solo numérica | ninguna |
| Rotacionalidad | sí | sí (tras los choques) | nula por hipótesis |
| Orden espacial | 2 (nominal) | 2 (nominal) | 2 (nominal) |
| Orden temporal | BDF2 en la derivada temporal; 1 en el acoplamiento (flujos y presión en el nivel n) | 1 en tiempo físico (paso local) | no hay tiempo |
| Circulación | resultado del flujo | resultado del flujo | impuesta por Kutta (o por el giro del cilindro) |
| Cilindro giratorio | pared móvil, circulación por viscosidad | sin efecto | Γ = 2πR·ΩR impuesta |
| Disco actuador | no disponible | interfaz permeable con salto de presión (HLLC, corrección de bajo Mach) | salto de presión total y láminas de vorticidad libres (Biot-Savart), sin malla |
| Contorno exterior | 10 c | 40 c | 10 c |

[← Índice](../README.md) · [Siguiente: guía de uso →](02-uso.md)

---

*Documentación de AeroDidáctica, de A. Navas Montilla y P. Vallés Oliván, con licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). El código tiene licencia [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html). [Detalles](../README.md#licencia).*

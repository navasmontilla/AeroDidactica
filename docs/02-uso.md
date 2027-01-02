<a href="../README.md"><img src="img/aerodidactica-logo-compacto.svg" width="200"
     alt="AeroDidáctica"></a>

# Guía de uso

[← Modelos](01-modelo.md) · [Índice](../README.md) · [Siguiente: validación →](03-validacion.md)

Para empezar en clase hay una [guía rápida del estudiante](https://navasmontilla.github.io/AeroDidactica/AeroDidactica-guia-rapida.pdf) de seis páginas: qué modelo usar, ejes y signos, qué comprobar antes de anotar un resultado y errores frecuentes. Esta página es la guía completa.

## Puesta en marcha

La aplicación es una única página HTML sin dependencias: basta abrirla en un navegador moderno de escritorio. No necesita servidor, instalación ni conexión a internet, salvo para la tipografía, que se sustituye automáticamente si no está disponible.

Todo el cálculo ocurre en el equipo del usuario, con un núcleo compilado (WebAssembly). En Euler va en un hilo aparte, de modo que la página responde igual en todas las mallas: con las cinco primeras el resultado estacionario llega en unos segundos, y con las tres más finas, entre medio minuto y unos pocos minutos. Navier-Stokes avanza a tres pasos por fotograma y solo baja de ese ritmo en las mallas más finas. Conviene mantener la pestaña visible, porque los navegadores detienen las animaciones en segundo plano. Si el navegador no admite WebAssembly, la página calcula con una versión equivalente en JavaScript, unas diez veces más lenta.

## Disposición de la pantalla

A la izquierda está la animación, con la barra de color y sus límites debajo, una línea de texto con los valores instantáneos y la fila de descargas. A la derecha, el panel de controles, encabezado por el logo, que abre esta documentación en una pestaña nueva, y por el botón **ES | EN**, que cambia el idioma de la herramienta. Debajo de la animación aparecen, cuando se activan, los paneles de las herramientas: capa límite, sonda y series temporales, arranque impulsivo, volumen de control y Bernoulli. En pantallas estrechas el panel de controles se coloca debajo.

![Disposición de la aplicación](img/captura-completa.png)

### Idioma

La herramienta arranca en español. El botón **EN** la pasa a inglés al instante, sin reiniciar el cálculo: controles, avisos, gráficas, paneles y también los ficheros que se descargan, con los nombres de las columnas en inglés. El navegador recuerda la elección para la próxima visita. El enlace de un caso copiado en inglés lleva `lang=en` y se abre en inglés; añadiendo `lang=en&` detrás de `#` en cualquier enlace se consigue lo mismo. Esta documentación está solo en español.

## Elegir el modelo

**Solver** selecciona entre tres modelos de flujo. Al cambiar de solver se regenera la malla y se reinicia el flujo, porque cambian tanto las ecuaciones como el tamaño del dominio.

- *Navier-Stokes incompresible*: flujo viscoso, para capa límite, separación, estelas y desprendimiento de vórtices. Se controla con la velocidad y la viscosidad, cuya relación da el número de Reynolds mostrado en pantalla.
- *Euler compresible*: flujo no viscoso, para régimen transónico y supersónico. Se controla con un único deslizador de número de Mach, entre 0,3 y 3.
- *Flujo potencial*: flujo irrotacional e incompresible, la aproximación clásica de la teoría de perfiles. No hay viscosidad ni, por tanto, condición de pared que elegir: el deslizador de viscosidad y el selector de pared desaparecen. Tampoco hay tiempo físico: el caso se resuelve de una vez, en menos de un segundo, y el campo que se ve es el definitivo. Las partículas siguen moviéndose porque se advectan sobre ese campo congelado, de modo que sus trayectorias son exactamente las líneas de corriente.

El tercer modelo existe sobre todo para **comparar**. El mismo perfil, el mismo ángulo y la misma malla en los tres solvers dan, para un NACA 2412 a 8°:

| modelo | Cl | Cd |
|---|---|---|
| Potencial | 1,220 | 0,002 |
| Navier-Stokes, Re = 1000, pared con deslizamiento | 1,039 | 0,043 |
| Navier-Stokes, Re = 1000, sin deslizamiento | 0,390 | 0,149 |
| Euler, M∞ = 0,5 | 1,376 | 0,024 |

Se lee de arriba abajo como un inventario de lo que va añadiendo cada física: el potencial da la sustentación «ideal» y arrastre nulo; quitar la hipótesis de irrotacionalidad pero no la pared libre cuesta un 15 % de sustentación; añadir la condición de no deslizamiento cuesta otro 62 %; y la compresibilidad a M∞ = 0,5 la aumenta un 13 %, cerca del factor de Prandtl-Glauert.

**Condición en la pared** (solo en Navier-Stokes; en los otros dos modelos la pared es siempre de deslizamiento) permite comparar no deslizamiento con deslizamiento, lo que equivale a activar o desactivar la capa límite sin cambiar nada más. Es una comparación muy directa para ver cuánto de lo que ocurre se debe a la viscosidad en la pared.

## Elegir la geometría

El desplegable **Geometría** ofrece seis cuerpos y, con los solvers de Euler y potencial, el disco actuador; debajo aparecen solo los controles del que esté seleccionado.

| Geometría | Controles propios | Notas |
|---|---|---|
| Perfil NACA | cuatro dígitos | curvatura de 0 a 6 %, con su máximo entre 0,2 y 0,8 cuerdas (segundo dígito de 2 a 8; 0 si el perfil es simétrico), y espesor del 4 al 40 %; un código fuera de rango se rechaza con un aviso |
| Perfil de Joukowski | h/b, de 0 a 0,25 (espesor), y k/b, de 0 a 0,2 (curvatura) | con borde de fuga en cúspide; tiene solución exacta, que se dibuja en un panel propio: ver [Perfil de Joukowski](#perfil-de-joukowski) |
| Placa plana | espesor, del 1 % al 10 % | bordes redondeados |
| Perfil en diamante | espesor, del 2 % al 15 % | doble cuña simétrica; pensado para el régimen supersónico |
| Cilindro | diámetro D, giro ΩR/U∞ | Re, Cl y Cd se definen con D; el ángulo de ataque y la polar se desactivan; el giro, a cero por defecto, se describe en [Cilindro giratorio](#cilindro-giratorio) |
| Proyectil | diámetro/longitud, longitud de la ojiva | sección 2D, no cuerpo de revolución |
| Disco actuador | funcionamiento (hélice o turbina), C_T | con Euler o potencial: con Navier-Stokes la opción está desactivada; diámetro D = 1; se describe en [Disco actuador](#disco-actuador) |

Al cambiar de geometría se reinicia el flujo y se borra la polar.

## Controles del flujo

**Ángulo de ataque**, entre −10° y 25°, en pasos de 0,25°. Al moverlo, el campo existente se rota y el cálculo continúa, de modo que la respuesta es inmediata; conviene dejar pasar un tiempo antes de leer coeficientes.

**Velocidad U∞** (solo incompresible). Reescala el campo actual. Como Cl y Cd son coeficientes adimensionales, apenas cambian con la velocidad a viscosidad fija: lo que cambia es el número de Reynolds, tal como se explica en el apartado siguiente. Para ver el efecto dimensional, la línea de texto muestra también la sustentación y el arrastre con dimensiones.

**Viscosidad ν** (solo incompresible), en escala logarítmica. Junto con la velocidad fija el número de Reynolds.

**Mach M∞** (solo compresible), entre 0,3 y 3.

**Resolución de malla**: ocho niveles en Euler, de 64 × 33 a 512 × 204; seis en Navier-Stokes, hasta 256 × 92, y cinco en potencial, hasta 192 × 62. El valor muestra las celdas alrededor del cuerpo y en dirección normal. Al cambiarla, la solución se interpola a la malla nueva.

En Euler, los tres niveles más finos empiezan el cálculo en una malla más gruesa y van afinando; la línea de valores lo indica («de gruesa a fina: ahora 128 × 51»). Hasta que ese aviso desaparece, los coeficientes son los de la malla gruesa. Para explorar conviene la malla 96 × 42 o la 128 × 51, y reservar la 256 × 102 o las siguientes para ver choques nítidos o medir: el arrastre espurio en subsónico baja de 0,003 a menos de 0,001.

### Perfil de Joukowski

El perfil que resulta de transformar un círculo con **ζ = z + b²/z**. Está disponible con los tres solvers, y la notación es la de los apuntes de Aerodinámica: en el **plano z = x + iy**, un círculo de centro (−h, k) y radio R que pasa por B = (b, 0); en el **plano ζ = ξ + iη**, el perfil, con el borde de fuga en B′ = (2b, 0). β es el ángulo en B entre el radio y el eje x, con sen β = k/R.

La casilla **Planos z y ζ, con la solución exacta**, marcada por defecto, muestra bajo la animación:

- **Los dos planos a la vez, con el mismo flujo.** El centro del círculo se puede **arrastrar**, con el ratón o con el dedo, y el perfil cambia al momento; el solver se recalcula al soltar. Hacia la izquierda (h) crece el espesor y hacia arriba (k), la curvatura. El extradós va en naranja y el intradós en azul en los dos planos, los remansos en verde y la línea ψ = 0 más gruesa.
- **Dibujo de los planos**: líneas de corriente, líneas de corriente y equipotenciales (que se cortan a 90° en los dos planos), Cp o velocidad.
- **Circulación Γ/Γ de Kutta**: con 1 se cumple la condición de Kutta, Γ = 4πU∞R·sen(α + β), y el remanso está en B. Con cualquier otro valor el flujo rodea el borde de fuga con velocidad infinita. Solo cambia la solución exacta: los solvers no se alteran.
- **Cp(x/c)**: en líneas, la solución exacta; en puntos, la del solver elegido. En potencial coinciden; con Navier-Stokes la diferencia es el efecto de la viscosidad, y con Euler, el de la compresibilidad.
- **Una tabla** con el valor exacto y el de la teoría de perfil delgado: cuerda (c ≈ 4b), espesor (≈ 1,3·h/b), curvatura (≈ β/2), Γ, Cl (≈ 2π·sen(α + β)) y la velocidad en B′.

Con h = 0 el perfil no tiene espesor: una placa plana si k = 0 y un arco de circunferencia si k > 0. El panel los dibuja de forma exacta, pero una malla no puede rodear un cuerpo sin espesor, así que en la animación se usa el espesor más pequeño que la malla admite: un 0,65 % de la cuerda en la placa, que a simple vista no se distingue de una línea, y algo más en los arcos, hasta un 4 % con k/b = 0,2. El panel indica el valor empleado.

![Panel del perfil de Joukowski](img/joukowski_panel.png)

*Perfil con h/b = k/b = 0,1 a 8°. Los puntos del solver potencial caen sobre la solución exacta.*

![El mismo perfil con circulación nula](img/joukowski_kutta.png)

*El mismo perfil con Γ = 0: el remanso posterior queda sobre el extradós y el flujo dobla el borde de fuga.*

![El perfil con h/b = 0,1 y k/b = 0,05 en Navier-Stokes a Re ≈ 2500](img/joukowski_ns.png)

*Navier-Stokes a Re ≈ 2500 y α = 4°, con h/b = 0,1 y k/b = 0,05: la distancia entre los puntos y las líneas es el efecto de la viscosidad.*

### Cilindro giratorio

Con el cilindro aparece el control **Giro del cilindro ΩR/U∞**, entre −3 y 3 y a cero por defecto: la velocidad de la superficie dividida por la de la corriente. Positivo es giro horario, que con la corriente hacia la derecha empuja hacia arriba; negativo, antihorario. Una flecha sobre el cilindro indica el sentido. Lo que hace depende del modelo:

- **Navier-Stokes con no deslizamiento**: la pared arrastra el fluido, la viscosidad crea la circulación y aparece la sustentación por **efecto Magnus**. La línea de valores añade el **par sobre el eje**, C_M = M/(½ρU²D²), negativo cuando el fluido frena el giro, y la **potencia de giro**, C_P = −2α·C_M, adimensionalizada como el arrastre. Por encima de α ≈ 1,8–1,9 el giro apaga la calle de Kármán.
- **Flujo potencial**: el giro no puede crear circulación por sí mismo, así que se impone la de los libros, Γ = 2πR·ΩR, como si el fluido se arrastrara sin pérdidas. Da Cl = 2πα y los remansos en sen θ = −α/2, que se juntan a α = 2 y por encima se despegan del cilindro. Un aviso bajo el control lo recuerda.
- **Euler, o Navier-Stokes con deslizamiento**: sin viscosidad la pared no arrastra nada y la circulación sigue nula (teorema de Kelvin). El control se desactiva y lo explica.

Con el cilindro girando cambian algunas lecturas: la fricción de la gráfica de capa límite se mide respecto a la pared, pero Cf = 0 ya no marca la separación y la herramienta no la indica; y los puntos de remanso se despegan de la superficie, de modo que se detectan en el fluido, como sillas.

### Disco actuador

Con los solvers de **Euler** y **potencial**; con Navier-Stokes la opción aparece desactivada, y si se cambia a ese solver con el disco elegido se vuelve al perfil NACA. Es un disco de diámetro D = 1, perpendicular a la corriente, que el fluido atraviesa y en el que la presión salta Δp = C_T·½ρ∞U∞². Sus controles son:

- **Funcionamiento**: **hélice**, en la que el disco empuja el fluido y le añade energía (la presión sube al cruzarlo y la estela se acelera y se estrecha), o **turbina**, en la que lo frena y le extrae energía (la presión baja y la estela se frena y se ensancha).
- **Coeficiente de empuje C_T** = T/(½ρ∞U∞²D), de 0 a 2 en hélice y de 0 a 0,95 en turbina. Se puede mover con el cálculo en marcha. Con Euler y Mach por encima de 0,45 el máximo de la hélice baja (1,88 a M∞ = 0,5; 0,93 a 0,6), porque con más carga el flujo llega a M = 1 delante del disco y el tubo de corriente se bloquea ([modelo](01-modelo.md#disco-actuador)).

En los dos solvers, el ángulo de ataque y la polar se desactivan, igual que la fuerza resultante, la gráfica de Cp, la capa límite y el trazador pasivo, que no tienen sentido en un disco permeable; al volver a otra geometría se recuperan el Mach y las casillas que hubiera. La ventana se amplía a cinco diámetros para ver el tubo de corriente y la estela, y el selector **Vista** la abre a 20 o a 100 diámetros para mirar lejos del disco; al cambiar de vista, el volumen de control y las líneas de Bernoulli conservan su posición en el flujo. Los dos modelos se complementan:

- **Con Euler** el disco es una placa permeable en la malla y el flujo se calcula con el solver compresible. Al elegirlo el Mach pasa a 0,3 si era mayor de 0,5, y queda limitado a 0,6. La **línea de valores** muestra el C_T aplicado, la velocidad media en el disco u_disco/U∞ y el rendimiento propulsivo η = T·U∞/P (hélice) o el coeficiente de potencia C_P = P/(½ρ∞U∞³D) (turbina), cada uno junto a la teoría de cantidad de movimiento compresible al Mach del cálculo y la incompresible. El cálculo tarda en converger: conviene esperar a que la iteración pase de unas 5000 antes de leer valores. Es la opción para ver el disco como lo ve un código de CFD, con sus balances integrales sobre un campo calculado.
- **Con el solver potencial** el disco es el modelo ideal de la teoría: incompresible, sin viscosidad, con toda la vorticidad en las dos **láminas libres** que salen de sus puntas y limitan la estela, dibujadas con línea discontinua ámbar. Su forma e intensidad se calculan en menos de medio segundo, sin malla y sin difusión numérica. La línea de valores muestra u_disco/U∞, la velocidad de la estela lejana y η o C_P, junto a la teoría unidimensional incompresible. Con este solver aparecen además el **tubo de corriente**, un volumen de control para los balances de clase (ver [Tubo de corriente](#tubo-de-corriente-disco-actuador-en-potencial)), y la vista de 100 D tiene campo en toda la ventana. El volumen de control evalúa este campo exacto en cada punto de sus lados y, si encierra el disco, muestra junto a la fuerza su potencia, J·Q: la energía que no cierra. Es la opción para el límite de Betz y el teorema de Froude, que reproduce dentro del 0,03 %.

Con Euler, en hélice y en turbina hasta C_T ≈ 0,6, la simulación coincide con la teoría dentro del 1 %; en turbina muy cargada frena menos el fluido de lo que predice la teoría (un 3,6 % cerca del óptimo de Betz), porque la estela lejana se mezcla numéricamente. El modelo potencial converge a la teoría unidimensional en todo el rango, con un error de discretización por debajo del 0,03 %. Ver la validación, secciones [18](03-validacion.md#18-disco-actuador) y [19](03-validacion.md#19-disco-actuador-en-flujo-potencial).

## Variables adimensionales y casos reales

Todas las magnitudes del simulador son **adimensionales**. El código fija tres referencias:

| Referencia | Valor | Qué es |
|---|---|---|
| Longitud | 1 | la cuerda del perfil, o el diámetro D del cilindro |
| Densidad | 1 | ρ |
| Velocidad | U∞, o la del sonido a∞ = 1 en modo compresible | el deslizador correspondiente |

En modo compresible, como a∞ = 1, el valor de la velocidad incidente coincide numéricamente con el número de Mach.

### No hay un caso dimensional que configurar

Para flujo incompresible la solución adimensional depende solo del **número de Reynolds, el ángulo de ataque y la forma del cuerpo**. Dos situaciones con el mismo Reynolds dan el mismo Cl, Cd y Cp, sean un ala de modelismo o el cable de un puente. El criterio, por tanto, es calcular el Reynolds del caso real e igualarlo, sin preocuparse de qué valores concretos de velocidad y viscosidad se usan:

```
Re = U_real · L_real / ν_real
```

La receta más simple es dejar U∞ = 1 y poner ν = L/Re, donde L es 1 para el perfil, la placa y el proyectil, y el diámetro elegido para el cilindro. En modo compresible el parámetro es el Mach y se introduce directamente.

### Reynolds accesible

Los deslizadores limitan la viscosidad entre 4·10⁻⁴ y 5·10⁻², y la velocidad entre 0,2 y 2:

| Geometría | Re mínimo | Re máximo |
|---|---|---|
| Perfil, placa, proyectil (L = 1) | ≈ 4 | ≈ 5000 |
| Cilindro con D = 0,4 | ≈ 1,6 | ≈ 2000 |

**No puede simularse un Reynolds de vuelo**, del orden de 10⁶. Y aunque el deslizador lo permitiera, el modelo es bidimensional y laminar, sin turbulencia, de modo que por encima de unos pocos miles deja de representar la realidad. Esa es la razón de que la pendiente de la curva Cl-α quede muy por debajo del valor 2π de la teoría de perfiles delgados.

### Convertir la salida a magnitudes reales

| Magnitud | Conversión |
|---|---|
| Sustentación y resistencia por unidad de envergadura | `L' = Cl · ½ρU²c`,  `D' = Cd · ½ρU²c` |
| Presión en un punto | `p − p∞ = Cp · ½ρU²` |
| Velocidad local | `V_real = (V_sim / U_sim) · U_real` |
| Tiempo | `t_real = t* · c/U`, con `t*` el tiempo adimensional que muestra la pantalla: «t U/c» en los perfiles, «t U/D» en el cilindro y «t U/L» en el proyectil, y `c` la longitud correspondiente |
| Frecuencia de desprendimiento | `f = St · U/L`, con el St que calcula la sonda |
| Vorticidad | `ω_real = (ω_sim · L_sim / U_sim) · U_real / L_real`, con L la cuerda (1 en el simulador) o el diámetro del cilindro |

La opción **Presión** del campo de color muestra p/ρ, en unidades de velocidad al cuadrado; para pasarla a pascales hay que multiplicarla por `ρ_real·(U_real/U_sim)²`. En modo compresible esa misma opción muestra la presión relativa a p∞ en unidades donde p∞ = 1/γ, de modo que `p_real = p∞ · (1 + 1,4·p_sim)`.

### Dos detalles prácticos

Subir U∞ a viscosidad fija no es «ir más rápido» en sentido físico: es subir el Reynolds. El efecto visible es que la animación corre más deprisa, porque el paso de tiempo es fijo.

En el cilindro, cambiar D no cambia el tamaño del dominio, que siempre está a 10 unidades de radio. Con D = 0,2 el contorno exterior queda a 50 diámetros y con D = 0,6 a unos 17, de modo que un diámetro pequeño sufre menos efecto de bloqueo. Los casos de validación usaron D = 0,4.

## Visualización

**Campo de color** elige qué magnitud se pinta: módulo de la velocidad, coeficiente de presión, presión, presión total, vorticidad, componentes de la velocidad y, en modo compresible, Mach local, schlieren numérico y compresión-expansión p∇·v.

Cuatro de esos campos merecen comentario aparte:

- **Trazador pasivo**: un escalar advectado por el flujo que se inyecta en los puntos que marques con el ratón, descrito en su propio [apartado](#trazador-pasivo). Es el único campo que añade cálculo, y solo mientras está seleccionado.

- **Presión total**: la pérdida de presión de remanso respecto a la corriente incidente, con el **blanco en cero**. En Navier-Stokes es (p + ½·ρ·V² − p₀∞) / (½·ρ·U∞²), con V el módulo de la velocidad, de modo que el blanco marca exactamente la región donde se conserva Bernoulli y el azul la capa límite y la estela, donde deja de valer. En Euler es el cociente de presiones de remanso isentrópicas, así que el azul aparece solo detrás de las ondas de choque. Es la forma más directa de mostrar en qué parte del flujo es lícito aplicar Bernoulli.

- **Mach local**: paleta divergente con el **blanco exactamente en M = 1**, lograda con una normalización de dos tramos que mantiene el punto sónico en el centro de la paleta aunque los extremos no sean simétricos. Lo subsónico sale en azules y lo supersónico en naranjas y rojos. Además se traza en negro la **línea sónica**, es decir la isolínea M = 1, de modo que la frontera de la zona supersónica se ve sin ambigüedad. La barra de color lleva una marca en esa posición.
- **Schlieren numérico**: escala de grises con el fondo en blanco y los gradientes fuertes en negro, como en las fotografías schlieren publicadas. La respuesta es no lineal, para que las ondas débiles se distingan sin que los choques saturen la imagen. Sobre este fondo claro, las líneas de corriente, las partículas y las flechas de succión pasan automáticamente a tonos oscuros.
- **Compresión y expansión p∇·v**: el trabajo de compresión por unidad de área, p∇·v, con la presión absoluta y la divergencia de cada celda. En azul donde el gas se comprime y la energía cinética pasa a interna (choques, zonas de remanso); en rojo donde se expande y la interna vuelve a cinética (abanicos de expansión). El blanco es ∇·v = 0. La escala es simétrica y se ajusta a la cuarta parte del valor máximo, de modo que los choques saturan y las ondas débiles se ven. Es el término ámbar del balance de energía del volumen de control, visto punto a punto.

Las casillas del panel están en dos grupos: **Visualización**, que cambia lo que se ve sobre la animación, y **Medida**, que abre herramientas de análisis.

La casilla **Escala de color fija** mantiene los límites de la barra constantes al cambiar la velocidad, de modo que el cambio de colores sea comparable entre casos.

Las demás casillas de **Visualización** activan los elementos superpuestos:

- **Líneas de corriente** y **partículas**, que muestran la topología y el movimiento del flujo. Las partículas hacen visible que el fluido del extradós y el del intradós no llegan a la vez al borde de salida.
- **Presiones sobre el perfil**: flechas normales a la superficie, de longitud proporcional al valor absoluto de Cp. Las blancas, hacia fuera, son succión; las rojas, hacia dentro, sobrepresión.
- **Fuerza resultante (L, D, R)**: la suma de todas esas fuerzas de presión y rozamiento, dibujada como una flecha **R** con origen en el centro de presiones sobre la cuerda y descompuesta en la sustentación **L**, perpendicular a la corriente, y el arrastre **D**, paralelo a ella. Las tres se escalan con Cl y Cd, de modo que la inclinación de R muestra a simple vista la eficiencia L/D. Una línea discontinua marca la recta de acción de R, y un pequeño recuadro en la esquina inferior derecha da la eficiencia L/D. En el cilindro la flecha nace en el centro.
- **Gráfica Cp(x/c)** en la esquina superior derecha, con el extradós en rojo y el intradós en azul, según la convención aerodinámica de Cp negativo hacia arriba. En modo compresible se añade la línea discontinua de Cp\*, el valor sónico: los puntos por encima tienen flujo local supersónico.
- **Malla**, para ver el refinamiento real cerca de la pared.
- **Puntos de remanso**, que se describen en [su apartado](#puntos-de-remanso).

Las casillas de **Medida** (capa límite, circulación, arranque impulsivo, sonda, volumen de control, Bernoulli, corte lineal y ala finita) se describen en [Herramientas de análisis](#herramientas-de-análisis). Cuando una de ellas espera un clic, el cursor pasa a ser una cruz y un aviso en la esquina inferior derecha de la animación dice qué hará el próximo clic.

## Exportar figuras y datos

El botón **Guardar PNG**, en la esquina inferior izquierda de la animación, descarga la imagen tal como se ve en ese momento, incluidas las superposiciones activas, y le añade debajo la barra de color con sus límites y una línea con las condiciones de la simulación. El resultado es autosuficiente para una transparencia o una memoria.

A su lado, el botón **VTK** descarga el campo completo para abrirlo en ParaView, VisIt o cualquier otra herramienta de post-proceso. El archivo es una rejilla estructurada curvilínea (`STRUCTURED_GRID` en formato legacy ASCII) que reproduce la malla en O tal cual, con la columna inicial repetida al final para cerrarla, de modo que no hay costura ni celdas degeneradas.

Los campos van por celda y dependen del modelo:

| Campo | Incompresible | Euler |
|---|---|---|
| `velocidad` (vector) | sí | sí |
| `velocidad_modulo` | sí | sí |
| `presion` y `Cp` | sí | sí |
| `vorticidad` | sí | sí |
| `presion_total` | p + ½V² | presión de remanso absoluta |
| `perdida_presion_total` | respecto a la corriente libre | respecto a la corriente libre |
| `densidad`, `Mach_local`, `presion_absoluta` | — | sí |
| `trazador` | si está activo | — |

La malla se escribe en el sistema de referencia del cuerpo, con la cuerda sobre el eje x, que es la convención habitual en aerodinámica: el ángulo de ataque aparece entonces como una corriente incidente inclinada. Las condiciones del caso —Reynolds o Mach, ángulo, viscosidad, cuerda, Cl y Cd— viajan dentro del archivo como `FIELD condiciones`, así que un `.vtk` suelto sigue siendo interpretable.

El campo `capa_radial` numera las capas de la malla desde la pared (0) hasta el contorno exterior, y sirve para filtrar en el post-proceso.

**Las últimas capas del modelo incompresible.** Los ficheros exportados con versiones anteriores a la de diciembre de 2026 tienen en el sector de salida, en las tres últimas capas, unas pocas celdas con velocidades anómalas (hasta 2,5 veces la de la corriente libre), y conviene filtrarlas con `capa_radial`. Venían de la condición de salida y ya no aparecen ([modelo](01-modelo.md)): en el NACA 2412 a Re = 1000 la velocidad en esas capas queda entre 0,87 y 1,01 U∞.

Bajo la animación, diez enlaces discretos descargan los datos en CSV:

| Enlace | Contenido |
|---|---|
| superficie (Cp, Cf) | `x_c`, `y_c`, `Cp`, `Cf` y la cara (extradós o intradós) |
| polar | `alpha_deg`, `Cl`, `Cd`, `Cm_c4` para cada punto calculado |
| capa límite | `y_c`, `ut_U` y la variable de semejanza `eta` del perfil seleccionado |
| series temporales | `t_U_c` (o `iteracion`), `Cl`, `Cd` y la señal de la sonda si está colocada |
| arranque | `t_U_c`, `s_2Ut_c`, `Cl`, `Cd`, las circulaciones cercana, lejana y de la estela, el `Cl` de Wagner ajustado y la distancia del vórtice de arranque |
| volumen de control | las integrales de cada lado y su suma, la fuerza del balance frente a la de la pared y todos los términos del balance de energía (ver [Volumen de control](#volumen-de-control)) |
| Bernoulli | el perfil a lo largo de cada línea de corriente: distancia, posición, velocidad, Cp, presión dinámica, presión total, vorticidad y, en Euler, Mach y presión total isentrópica |
| corte lineal | a lo largo del segmento: `s`, `x`, `y` en unidades de L y todas las variables del solver (Cp, velocidad y sus componentes, presión total, vorticidad y, en Euler, Mach, p/p∞, ρ/ρ∞, T/T∞, T₀/T₀∞, p₀/p₀∞ y entropía) |
| Joukowski | la solución exacta en cada punto de la malla: θ, posición en el plano z y en el plano ζ, x/c, velocidad y Cp exactas, y el Cp del solver; en la cabecera, R, β, c, espesor, curvatura, Γ y Cl |
| ala finita | a lo largo de la envergadura: 2y/b, cuerda, α geométrico, α_i, α_eff, c_l local y carga; en la cabecera, a₀, a, C_L, C_D,i, e y c_d |

Los puntos de remanso y el trazador no se exportan como datos, pero el botón **Guardar PNG** los incluye tal como se ven, con la leyenda y la barra de color.

Cada enlace solo se puede pulsar cuando su herramienta está activa y tiene datos del caso que se está viendo; mientras tanto aparece atenuado y, al pasar el ratón por encima, dice qué falta. La superficie está disponible siempre, salvo con el disco actuador, que no tiene superficie sólida; las series, en cuanto el cálculo ha dado unos pasos. La polar, cuando se ha calculado para el caso actual: si después se cambia el perfil, el solver, el Reynolds o el Mach, se desactiva. La capa límite, con su casilla marcada, un punto de pared seleccionado y Navier-Stokes con no deslizamiento. El arranque, con el arranque impulsivo en marcha. El volumen de control, con su casilla marcada y el rectángulo completo, con sus dos clics. Bernoulli, con su casilla marcada y al menos una línea trazada. El corte lineal, con su casilla marcada y el segmento completo. Al desmarcar una herramienta, su enlace vuelve a desactivarse. Todos los ficheros empiezan con líneas de comentario precedidas de `#` que registran la geometría, el solver, el Reynolds o el Mach, el ángulo, la condición de pared, la malla y los coeficientes, de modo que un fichero suelto sigue siendo interpretable meses después.

El formato usa coma como separador y punto decimal, así que `pandas.read_csv("archivo.csv", comment="#")` lo lee directamente. En Excel conviene importarlo con el asistente de datos si la configuración regional usa la coma como separador decimal.

**En inglés.** Con la herramienta en inglés cambian los nombres de los ficheros, de las columnas y de los campos del VTK (`mass_flux` por `flujo_masa`, `vorticity` por `vorticidad`, `upper` y `lower` por `extrados` e `intrados`). El orden de las columnas y los números son los mismos. Un script que lea las columnas por su nombre tiene que usar los del idioma con el que se descargó el fichero.

### Compartir un caso

El último enlace, **copiar enlace del caso**, no descarga nada: guarda toda la configuración actual en la dirección de la página y la copia al portapapeles. Quien abra ese enlace encuentra la geometría y sus parámetros, incluido el giro del cilindro, el solver, el ángulo, el Reynolds o el Mach, la malla, la pared, el campo de color, las casillas, el rectángulo del volumen de control con su pestaña, las líneas de Bernoulli y el segmento del corte lineal con su variable, tal como estaban, lo que permite repartir en clase un caso ya montado o volver a uno concreto más adelante.

El enlace funciona en la versión publicada en un servidor web y en el archivo abierto en local; dentro del visor de artefactos de Claude la dirección no conserva estos parámetros. El botón **Reiniciar configuración** vuelve siempre a los valores de fábrica del programa, no a los del enlace con el que se abrió la página: para recuperar ese caso basta con recargar.

## Herramientas de análisis

### Polar

El botón **Calcular polar** barre el ángulo de ataque de −4° a 20° en pasos de 2°, promediando cada punto. El desplegable permite ver Cl frente a α, Cd frente a α o Cl frente a Cd. En Cl-α se superpone la recta de la teoría de perfiles delgados.

El barrido se interrumpe si se cambia el perfil, el solver, el Reynolds, el Mach, la pared o la malla, y el botón **Reiniciar flujo** lo borra. En modo compresible cada punto necesita 5000 iteraciones: el barrido completo tarda alrededor de un minuto en las mallas gruesas y varios en las finas, donde además cada ángulo pasa antes por las mallas gruesas.

### Capa límite

Al activar la casilla y hacer clic sobre el perfil aparece, bajo la animación, el perfil de velocidad tangencial en la normal del punto elegido y, a su lado, el coeficiente de fricción a lo largo del extradós y el intradós, con los puntos de separación marcados. Requiere Navier-Stokes con no deslizamiento.

### Sonda y series temporales

Al activar la casilla **Sonda** y hacer clic en cualquier punto del flujo se fija ahí un marcador, y bajo la animación aparecen dos gráficas:

- A la izquierda, la **evolución temporal de la variable seleccionada** en la sonda: módulo de la velocidad, una de sus componentes, el coeficiente de presión o la vorticidad. El desplegable de variable aparece junto a la casilla.
- A la derecha, la **evolución de Cl y Cd**, que se acumula siempre, haya sonda o no.

Cuando la señal oscila de forma regular, el título de cada gráfica indica el periodo detectado y el número de Strouhal, St = f·L/U∞, calculado por cruces ascendentes de la media en la segunda mitad de la serie. Es la forma directa de medir la frecuencia de desprendimiento de una estela: con el cilindro a Re = 100 debería salir St ≈ 0,16 leído sobre Cl.

Conviene saber que **una sonda situada en el eje de la estela mide el doble de esa frecuencia**, porque por ahí pasan alternativamente vórtices de los dos signos y el módulo de la velocidad alcanza un mínimo con cada uno. Colocándola por encima o por debajo del eje se recupera la frecuencia de desprendimiento. Esa diferencia es, en sí misma, un buen ejercicio sobre la estructura de la calle de Kármán.

Las series se vacían automáticamente al cambiar cualquier condición (geometría, ángulo, Reynolds, Mach, malla, pared o variable de la sonda), de modo que lo que se mide corresponde siempre a un único caso. En modo compresible la abscisa es el número de iteración, no un tiempo físico, así que no se calcula frecuencia.

### Trazador pasivo

Es una opción del **campo de color**, no una casilla. Al elegirla, el programa resuelve una ecuación de transporte adicional para un escalar pasivo φ, que se inyecta en los puntos que marques y se deja arrastrar por el flujo: el equivalente numérico del humo de un túnel de viento.

Cada clic sobre el flujo añade un foco de emisión, marcado con un punto rojo, y un clic sobre un foco existente lo elimina. Pueden ponerse hasta dieciséis. En las celdas de los focos se mantiene φ = 1, de modo que emiten de forma continua.

El escalar **solo se calcula mientras esta opción está seleccionada**. Al cambiar a cualquier otro campo, el campo de trazador se pone a cero y deja de calcularse, sin coste alguno; los focos se conservan, así que al volver a seleccionarlo el penacho se rehace desde cero. También se borra al reiniciar el flujo o cambiar de geometría, solver o malla.

La escala de color es adaptativa: sigue la concentración típica del penacho, de modo que el filamento se ve igual de bien cerca del foco, donde φ ≈ 1, y lejos, donde la dilución lo ha dejado en una décima parte.

**Paso a paso**

1. Elige **Trazador pasivo** en el desplegable de campo de color. La pantalla se pone en blanco: todavía no hay trazador.
2. Haz clic en el punto del flujo donde quieras la «boquilla de humo». Aparece un punto rojo y, en unos segundos, el penacho.
3. Añade los focos que quieras repitiendo el clic, y quita uno volviendo a pulsar sobre él.
4. Para ver mejor el penacho, desactiva las líneas de corriente y las partículas, que se dibujan encima.
5. Si cambias de campo de color, el trazador se borra; los focos se guardan y el penacho se rehace al volver.

Qué se ve y qué conviene advertir:

- Con dos o tres focos alineados aguas arriba de un cilindro a Re ≈ 100, los filamentos rodean el cuerpo y la estela muestra la calle de Kármán, igual que en las fotografías clásicas de humo.
- Aguas abajo el penacho se difumina. Parte de esa dilución es física, pero la mayor parte es **difusión numérica**, que crece donde la malla se hace gruesa. Verlo es útil: mide directamente la calidad de la discretización, y es el mismo efecto que explica el arrastre espurio de Euler subsónico.
- En las zonas donde el filamento es más fino que una celda aparece un patrón de damero. Es submuestreo de la malla, no una inestabilidad: se reduce subiendo la resolución.

### Puntos de remanso

La casilla **Puntos de remanso** localiza automáticamente los puntos críticos del campo de velocidad y los marca sobre la animación, con una leyenda que cuenta cuántos hay de cada tipo:

| Marca | Qué es |
|---|---|
| Punto verde | **remanso**: el flujo se divide, en el borde de ataque o en el de salida |
| Punto naranja | **separación o reunión**: el flujo converge sobre la pared y se desprende |
| Círculo azul | **vórtice**: centro de una recirculación |
| Aspa roja | **silla**: punto donde se cierra una burbuja o se separan dos recirculaciones |

Los de pared se obtienen del cambio de signo de la velocidad tangencial en la primera capa de celdas, interpolando la posición, y se distinguen entre remanso y separación según el flujo diverja o converja. En flujo potencial y en Euler, sin capa límite que pueda separarse, todo cambio de signo en la pared se marca como remanso. Los del interior del fluido se obtienen del **índice de Poincaré** de cada celda: se recorre el contorno sumando el giro del vector velocidad, y un giro total de ±360° indica que hay un punto crítico dentro, con el signo diciendo si es un vórtice o una silla.

**Paso a paso**

1. Marca la casilla **Puntos de remanso**. No hace falta hacer clic en ninguna parte: la búsqueda es automática y se repite en cada fotograma.
2. Espera a que el flujo se estabilice. Con el cálculo recién arrancado aparecen y desaparecen puntos que no significan nada.
3. Lee la leyenda del borde inferior, que dice cuántos hay de cada tipo, y localízalos por color sobre la animación.
4. Para interpretarlos, activa también las líneas de corriente: los vórtices quedan en el centro de las espirales y las sillas donde dos líneas de corriente se cruzan.

El método es robusto, pero conviene tenerlo presente: en flujos con desprendimiento los puntos se mueven y aparecen o desaparecen continuamente, porque la topología del flujo cambia con el tiempo; y los puntos muy débiles pueden no detectarse, ya que se exige que la velocidad sea pequeña en la celda.

Es la herramienta más directa para discutir **topología del flujo**. En el cilindro a Re = 40 aparecen los siete puntos críticos del caso de libro: los remansos delantero y trasero, dos separaciones simétricas, los dos vórtices de la burbuja y la silla donde se cierra. El recuento no es casual: en un plano con un solo cuerpo, los vórtices menos las sillas, contando cada punto de la pared como media silla, tienen que sumar −1 (Hunt y colaboradores, 1978). Aquí, 2 − (1 + ½ · 4) = −1; en un flujo sin separación solo quedan los dos remansos, 0 − ½ · 2 = −1. En un perfil, pasar de deslizamiento a no deslizamiento hace surgir la separación del extradós y los vórtices de la estela, que antes no existían.

### Volumen de control

La casilla **Volumen de control** abre el análisis integral. Dos clics sobre la animación fijan dos esquinas opuestas de un rectángulo; mientras se mueve el ratón entre el primer clic y el segundo se ve el rectángulo provisional. Un tercer clic empieza uno nuevo. Los vértices quedan etiquetados **A** (abajo-izquierda), **B** (abajo-derecha), **C** (arriba-derecha) y **D** (arriba-izquierda), de modo que el contorno se recorre en sentido antihorario y la normal de cada lado apunta hacia fuera.

Sobre cada lado se dibujan los vectores de velocidad, en naranja donde el flujo sale del volumen y en amarillo donde entra, unidos por una línea blanca que es el perfil de velocidad de ese lado. Todos llevan contorno oscuro para que se lean sobre cualquier mapa de color, también sobre el schlieren en blanco y negro. En el lado de salida se aprecia de un vistazo el déficit de la estela.

![Análisis de volumen de control sobre un NACA 2412](img/volumen_control.png)

*Volumen de 2,3 × 1,3 cuerdas alejado del perfil. La sustentación deducida del balance coincide con la de pared en un 0,4 %.*

Bajo la figura aparece un panel con tres pestañas: **Flujos, fuerzas y potencias**, la tabla de integrales; **Balance de energía**, el esquema de las transparencias del tema 2; y **Diagrama de flujos de energía**, la misma información como diagrama de Sankey. La pestaña elegida viaja en el enlace del caso (`vcv=t`, `a` o `s`). La tabla recoge las integrales sobre cada lado y su suma:

```
Flujo de masa          ∫ ρ (V·n) ds
Momento en x           ∫ ρ u (V·n) ds
Momento en y           ∫ ρ v (V·n) ds
Energía cinética       ∫ ρ ½V² (V·n) ds
Esf. presión, x e y    ∫ p n ds
Esf. viscosos, x e y   ∫ (τ·n) ds        con  τ = μ (∇V + ∇Vᵀ)
Pot. presión           ∫ p (V·n) ds      (presión absoluta pₐ en Euler)
Pot. viscosos          ∫ (τ·n)·V ds
Energía interna        ∫ ρe (V·n) ds     (solo Euler; ρe = pₐ/(γ−1))
Entropía               T∞ ∫ ρ(s − s∞)(V·n) ds   (solo Euler)
```

Las ocho primeras filas son flujos y fuerzas, y alimentan el balance de cantidad de movimiento. Las dos siguientes son **potencias**: el trabajo por unidad de tiempo que el fluido exterior ejerce sobre el que está dentro del rectángulo, a través de la presión y de los esfuerzos viscosos. Las dos últimas solo tienen sentido en el modelo compresible, y en los otros muestran un guion. Cada fila de energía lleva a la izquierda una marca del color con que ese término aparece en los dos diagramas.

La columna de la suma es la que interesa. El flujo de masa total debe anularse: si no lo hace, la solución no está convergida o el rectángulo sale del dominio calculado. La herramienta marca en naranja esa suma cuando supera el 2 % del caudal que atraviesa el volumen.

**Sobre los términos viscosos.** Son pequeños cuando los lados quedan lejos del cuerpo, pero no son despreciables en principio: son los que cierran el balance cuando un lado corta la estela o pasa cerca de la pared, donde los gradientes de velocidad son fuertes. Con el volumen grande del perfil la potencia viscosa vale 1,4·10⁻⁴ frente a una disipación de 0,069; con el volumen ajustado del cilindro sube a 8,7·10⁻³ frente a 0,224, y entonces sí pesa. En el modelo de Euler son nulos por definición, y la herramienta lo indica.

#### Lo que se deduce del balance

El bloque inferior derecho usa la ecuación integral de cantidad de movimiento. Con el cuerpo dentro del volumen, su superficie es frontera interna y la fuerza que ejerce sobre el fluido aparece en el balance, de manera que la fuerza sobre el cuerpo se despeja:

```
F = -∮ p n ds + ∮ (τ·n) ds - ∮ ρ (V - V∞)(V·n) ds - d/dt ∫ ρ V dV
```

El flujo de cantidad de movimiento se mide como **déficit respecto a la corriente incidente**. En el continuo eso no cambia nada, porque `∮ρ(V·n)ds = 0` por conservación de masa; en el cálculo discreto, donde esa integral no se anula del todo, evita que el residuo se cuele en el balance multiplicado por la velocidad incidente. En los casos viscosos la diferencia es pequeña, porque allí la masa cierra al 0,02 %, pero en flujo potencial es lo que separa un arrastre de 0,012 de uno de 0,000.

El resultado se presenta como `Cd` y `Cl` deducidos del balance, junto a los que la herramienta calcula integrando la presión y la fricción sobre la pared, y la diferencia relativa entre ambos. Son dos caminos independientes hacia la misma fuerza: **la diferencia entre ellos no es un error de la herramienta, sino la medida del error de discretización de la solución**.

**En flujo potencial.** El panel cambia tres filas, porque tres de las magnitudes dejan de tener sentido. Los esfuerzos y la potencia viscosos salen **cero exacto**, no aproximado. El término transitorio aparece como *no aplica*, porque el campo no evoluciona. Y en lugar de la disipación interior se muestra el **cierre de energía**: la misma combinación de flujo de energía cinética y potencia de presión que en los otros modelos daba la disipación, pero que aquí debe anularse, porque Bernoulli se conserva en todo el campo. Lo que se lea en esa casilla es, por tanto, una medida directa del error de muestreo, igual que lo es el arrastre del balance, que también vale cero exactamente. Con un volumen de 2,3 cuerdas sobre el NACA 2412 a 8°, el arrastre del balance sale −0,000 y el cierre de energía 1·10⁻⁴ una vez descontado el error de masa, mientras los tres caminos hacia la sustentación —pared, balance y Kutta-Joukowski— coinciden dentro del 0,7 %.

**Dónde colocar el rectángulo.** Lo que importa es que encierre el cuerpo entero. Si un lado corta el perfil, la fuerza que da el balance es la del trozo encerrado: un rectángulo de 1,40 × 0,81 cuerdas desplazado hacia la estela deja fuera el borde de ataque y da Cl = 0,26 frente a 0,39. Centrado en el perfil, en cambio, el tamaño casi no influye en la sustentación: entre 1,04 × 0,66 y 2,6 × 1,4 cuerdas queda dentro del 0,3 % de la de pared, y el arrastre, entre un 5 y un 16 % por encima ([validación, sección 9](03-validacion.md#9-balance-en-volumen-de-control)). La herramienta muestra el **margen**, la distancia mínima entre el perfil y los lados, y avisa cuando baja de un cuarto de cuerda, porque con los lados tan cerca el arrastre es menos fiable.

Con el volumen bien colocado, la sustentación coincide con el valor de pared dentro del 0,3 %. El arrastre conserva una diferencia del orden del 10 %, que baja a la mitad al refinar la malla. La razón es de cancelación: el arrastre es la diferencia entre el flujo de cantidad de movimiento y la fuerza de presión, dos términos de magnitud parecida y signo contrario, de modo que un error del 1 % en cada uno se convierte en un 10 % en la diferencia. La sustentación no sufre ese problema porque sus términos se suman en vez de cancelarse. Repitiendo el análisis sobre un cilindro a Re = 40, cuyo arrastre es diez veces mayor, esa cancelación desaparece y el balance acierta el Cd con un 1,5 % de diferencia.

Además se muestran:

- **Cierre de masa**, con el residuo en porcentaje del caudal.
- **Término transitorio** `d/dt ∫ρV dV`, que es el que hace falta para cerrar el balance cuando el flujo no es estacionario, como en la calle de Kármán. En el modelo de Euler no se calcula, porque el paso de tiempo local hace que la evolución intermedia no sea física.
- **Circulación** sobre el mismo contorno, en sentido horario como en el resto de la herramienta (`Γ = −∮V·dl` con el recorrido antihorario, positiva cuando el cuerpo sustenta), con el `Cl` que predice Kutta-Joukowski. Es un tercer camino hacia la sustentación, independiente de los otros dos.
- **Disipación interior**, despejada del balance de energía mecánica a partir de las tres filas de energía de la tabla:

```
Φ  =  - ( ∫ ρ ½V² (V·n) ds  +  ∫ p (V·n) ds )  +  ∫ (τ·n)·V ds
          energía cinética      pot. presión      pot. viscosos
```

  Φ es la potencia que la viscosidad degrada en calor dentro del rectángulo, `∫ 2μ S:S dA`. Conviene leerla con dos cautelas. La primera es que **no tiene por qué coincidir con `D·U∞`**, aunque la herramienta muestre ambos valores al lado: la igualdad entre disipación y potencia de arrastre solo vale para un volumen que contenga toda la estela hasta relajarse, y un rectángulo finito deja salir por su lado derecho el déficit de energía cinética que todavía no se ha disipado. Por eso sale corta, y más en el cilindro (72 % de `D·U∞`) que en el perfil (92 %): la estela del cilindro es más energética y tarda más en degradarse. La segunda es de precisión: Φ es la única magnitud del panel que depende del **cuadrado** de los gradientes, de modo que es la más sensible a la resolución con que se muestrea el campo.

- **En el modelo de Euler**, la casilla de disipación muestra ρT·Ds/Dt, la degradación de energía que se deduce de la producción de entropía de las celdas (ver *Balance de energía* más abajo), y la nota inferior añade la **pérdida de presión de remanso**, otra medida de irreversibilidad: solo la producen los choques y la disipación del propio esquema. Se da como porcentaje de `p₀∞`, promediada ponderando por caudal: en el caso transónico de referencia, NACA 0012 a M∞ = 0,8 y α = 1,25°, sale un 0,6 %.

#### Balance de energía

Las otras dos pestañas presentan el balance de energía del volumen separando la energía cinética de la interna, como en las transparencias de la asignatura:

```
d/dt ∫ρ½V² dV = −∮ρ½V²(V·n)ds − ∮p(V·n)ds + ∮(τ·n)·V ds + ∫p∇·v dV − ∫φᵥ dV
       (1)              (2)            (3)              (4)           (5)          (6)

d/dt ∫ρe dV = −∮ρe(V·n)ds − ∫p∇·v dV + ∫φᵥ dV
```

(1) variación, (2) flujo neto de energía cinética, (3) potencia de presión, (4) potencia viscosa, (5) trabajo de compresión y expansión, (6) disipación. El convenio es el de las transparencias: es positivo lo que **gana** la energía cinética del volumen. Los términos (2) a (4) salen de los lados del rectángulo; (5) y (6), de sumar sobre las celdas de la malla cuyo centro queda dentro.

**Pestaña «Balance de energía».** Una caja partida en dos: arriba la energía cinética, abajo la interna. Las flechas de los flujos y potencias entran o salen de la caja según su signo, con grosor proporcional al valor; los términos nulos o no modelados (fuerzas másicas, calor) aparecen en gris y con trazo discontinuo, para que se vea que existen en la ecuación aunque aquí no actúen. Entre las dos mitades:

- **p∇·v**, en ámbar. En un gas hay zonas que se comprimen y zonas que se expanden, y el balance neto esconde dos términos grandes de signo contrario. Por eso se dibujan por separado: la **compresión** como flecha llena hacia abajo (de cinética a interna) y la **expansión** como flecha discontinua hacia arriba (de interna a cinética). Es un intercambio **reversible**, en los dos sentidos. En los modelos incompresibles vale cero.
- **Disipación**, en rosa, siempre hacia abajo: es un sumidero de energía cinética y una fuente de interna, también en Euler. En Navier-Stokes es φᵥ = 2μS:S, calculada con los gradientes de la malla. En Euler no hay viscosidad: la energía se degrada en los choques y en el propio esquema numérico, y se mide como ρT·Ds/Dt a partir de la producción de entropía de cada celda; la parte de las celdas con choque (flecha llena) se separa de la numérica (discontinua).

Bajo la caja se dan los dos cierres. El de la energía cinética debe anularse; en Navier-Stokes su residuo es la **disipación numérica** del esquema, que baja al refinar la malla. En los modelos incompresibles se descuenta antes el término p₀·Σṁ que deja el pequeño error de cierre de masa del muestreo, porque la presión solo está definida salvo una constante. El de la energía interna solo se comprueba en Euler, que resuelve la ecuación de la energía; en Navier-Stokes incompresible se **deduce**, y así se indica. La última línea compara la disipación con la potencia de arrastre D·U∞: en Euler aparece además el flujo de entropía por el contorno, T∞Ṡ, que según el teorema de Oswatitsch iguala a D·U∞ cuando el volumen encierra toda la entropía generada.

**Pestaña «Diagrama de flujos de energía».** Los mismos términos como diagrama de Sankey: las fuentes de energía cinética a la izquierda, sus salidas a la derecha y, abajo, el paso de cinética a interna. Cada banda lleva una punta de flecha en el extremo al que llega y su grosor es proporcional a la potencia. La banda de expansión recorre el camino inverso, de la interna a la cinética, y por eso su punta está en el nodo de la cinética. Los residuos se dibujan en gris discontinuo.

![Pestaña de balance de energía, NACA 0012 a M = 0,8](img/balance_energia.png)

*NACA 0012 en Euler, M = 0,8, α = 2°. La compresión y la expansión (ámbar) son los términos mayores y casi se cancelan; la disipación (rosa) sale en un 90 % del choque.*

![Pestaña de diagrama de flujos de energía, mismo caso](img/flujos_energia.png)

*El mismo caso como diagrama de Sankey: la banda clara de expansión vuelve de la energía interna a la cinética.*

Qué buscar en cada modelo:

- **Navier-Stokes.** Entran energía cinética y potencia de presión; sale disipación hacia la interna. Solo una parte de D·U∞ se disipa dentro del rectángulo: el resto sale como déficit de energía cinética de la estela.
- **Euler subsónico.** Sin choques, toda la disipación es numérica, y vale lo mismo que la potencia del arrastre espurio.
- **Euler transónico y supersónico.** Compresión y expansión son las bandas más anchas y casi se cancelan. En transónico el choque concentra la disipación y se cumple Oswatitsch; en supersónico solo se disipa una fracción, porque la potencia de arrastre se va con las ondas.
- **Potencial.** Lo que entra como energía cinética sale como potencia de presión, sin disipación: es Bernoulli, y la paradoja de d'Alembert vista desde la energía.

El rectángulo viaja en el enlace del caso dentro del parámetro `vcr`, con las dos esquinas en coordenadas del lienzo, así que un enunciado puede fijar también el volumen de control y todos los alumnos parten del mismo: [abrir un caso con el volumen ya definido](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.fx.vc&vcr=33.6,24.3,432.0,251.1). Las coordenadas son internas del lienzo y no de la pantalla, de modo que el rectángulo se restaura idéntico aunque la ventana tenga otro tamaño. El botón **volumen de control** de la fila de descargas guarda toda la tabla en CSV, con las filas de energía interna y entropía en Euler y, al final, todos los términos del balance de energía: compresión, expansión, disipación (con su reparto entre choques y esquema en Euler), flujo de entropía, corrección de masa y los dos residuos. Con el disco actuador, el enlace guarda también la vista (`zm`), para que esas coordenadas correspondan al mismo lugar del flujo.

### Circulación

Dibuja un contorno cerrado sobre una línea de malla, a distancia ajustable, y muestra la circulación Γ junto a dos valores de Cl: el que predice Kutta-Joukowski, Cl = 2Γ/(U∞c), y el que se obtiene integrando las fuerzas en la pared. Nótese que Γ es numéricamente la mitad del Cl cuando U∞ = 1 y c = 1, por el factor ½ de la presión dinámica.

La diferencia entre ambos Cl no es un error del programa: Kutta-Joukowski es un teorema de flujo potencial estacionario, y las discrepancias por viscosidad, por la estela que cruza el contorno, por falta de estacionariedad o por error numérico son precisamente el objeto de discusión.

### Arranque impulsivo

La casilla **Arranque impulsivo** (solo en Navier-Stokes) reinicia el flujo desde el reposo, como si el cuerpo se pusiera en marcha de golpe, y sigue lo que ocurre en los primeros instantes. Mientras está activa el contorno exterior se aleja a 30 cuerdas, para que la vorticidad desprendida no salga del dominio antes de tiempo; al desmarcarla, la malla vuelve a la normal y el flujo se reinicia. Cambiar el ángulo de ataque con la casilla activa es un arranque nuevo: el flujo vuelve al reposo y las curvas empiezan de cero.

Sobre la animación aparece un contorno discontinuo amarillo, el **contorno cercano**, cuya distancia fija el mismo deslizador que la casilla de circulación, y un recuadro con el tiempo adimensional, la variable s = 2U∞t/c (semicuerdas recorridas), la circulación en el contorno cercano, la de la estela y la total, y la distancia del centro de la vorticidad desprendida al borde de salida, que se marca en rosa mientras está a la vista. Debajo se abre un panel con dos gráficas frente a s:

- **Cl de la simulación y función de Wagner**, con la amplitud Cl∞ ajustada a los datos. El pico del instante inicial, que es la masa añadida del arranque, no se dibuja.
- **Circulación cercana (azul), de la estela (rojo) y total (gris)**. El teorema de Kelvin exige que la total siga siendo nula mientras el contorno lejano encierre todo lo desprendido: la circulación que gana el cuerpo la pierde la estela.

El botón **arranque** de la barra de descargas exporta toda la serie en CSV, con la curva de Wagner ajustada.

Conviene saber que el vórtice de arranque sale del campo de visión en algo más de una unidad de tiempo: para verlo formarse, mejor pausar al poco de empezar y avanzar con pausas cortas. A partir de ahí la historia se sigue en las gráficas.

![Arranque impulsivo del NACA 0012 a 5°](img/arranque_impulsivo.png)

*Arriba, el NACA 0012 a 5° en t U/c = 0,66: el vórtice de arranque se separa del borde de salida y la circulación del cuerpo ya vale 0,111, exactamente la de la estela con signo contrario. Abajo, el panel en t U/c = 12: la sustentación sigue la curva de Wagner y la circulación total permanece nula.*

### Bernoulli a lo largo de una línea de corriente

La casilla **Bernoulli (clic en el flujo)** traza la línea de corriente que pasa por el punto pulsado, aguas arriba y aguas abajo, y analiza sobre ella la ecuación de Bernoulli. Un segundo clic añade otra línea para comparar; un tercero empieza de nuevo. Si el volumen de control también está activo, los clics van primero a él hasta que el rectángulo queda cerrado. Con el corte lineal activo, los clics van al corte si fue la última de estas herramientas en activarse.

Sobre el flujo se dibujan las líneas, en blanco la primera y en magenta la segunda, con su extremo de aguas arriba (A), el de aguas abajo (B) y un círculo en el punto pulsado. Bajo la figura aparece un panel con:

- **Una gráfica a lo largo de la línea**, con la distancia recorrida desde A en el eje horizontal y tres curvas en coeficientes respecto a q∞ = ½ρ∞U∞²: la presión estática Cp, la dinámica ½ρV²/q∞ y su suma, la presión total Cp₀. Si Bernoulli se cumple, la presión total es horizontal y las otras dos se intercambian: es el equivalente en presiones de las líneas de energía y piezométrica de hidráulica. La segunda línea añade sus tres curvas en punteado, con los mismos colores.
- **Una tabla** con los valores en A, en el punto pulsado y en B, y la diferencia B − A.
- **Comprobaciones**: cómo termina cada extremo (borde de la vista, pared o punto de remanso), la pérdida de presión total entre A y B, la vorticidad máxima que encuentra la línea y, con dos líneas, la diferencia de presión total entre ellas.

Según el modelo:

- **Flujo potencial.** La presión total es la misma en todo el dominio. Lo que se aparte de ella es error numérico.
- **Navier-Stokes.** La presión total se conserva fuera de la capa límite y de la estela y cae al entrar en ellas. El campo «Presión total» muestra lo mismo en todo el dominio; esta herramienta lo cuantifica sobre una partícula.
- **Euler.** Se dibujan dos presiones totales. La incompresible, Cp + ½ρV²/q∞, deja de ser constante al crecer el Mach: en un punto de remanso el error es del orden de M²/4. La isentrópica, p₀ = p(1 + (γ−1)/2·M²)^(γ/(γ−1)), se da como p₀/p₀∞: se conserva salvo en los choques, donde cae en escalón. La tabla añade el Mach local.

Si la línea muere en un punto de remanso, el panel lo dice: allí la presión estática iguala a la total, que es el principio del tubo de Pitot. Entre líneas distintas Bernoulli solo vale si el flujo es irrotacional; la vorticidad máxima de cada línea y el teorema de Crocco (∇p₀ = ρV × ω) ayudan a discutirlo.

Bernoulli estacionario no vale si el campo cambia con el tiempo, porque falta el término ∂φ/∂t. En Navier-Stokes la herramienta vigila la presión total media de la línea y avisa en rojo si varía con el tiempo: en la calle de Kármán, en el arranque impulsivo o mientras el flujo se asienta. En Euler no hay tiempo físico, así que el aviso es otro: aparece mientras la solución no ha convergido, es decir, mientras Cl, Cd o el caudal del disco cambian más de 0,005 por cada mil iteraciones, o mientras se calcula todavía en una malla gruesa.

Las semillas de las líneas viajan en el enlace del caso, en el parámetro `brs` (coordenadas de pantalla, como `vcr`). El botón **Bernoulli** de la fila de descargas guarda el perfil a lo largo de cada línea en CSV: distancia, posición en el sistema del cuerpo, velocidad, Cp, presión dinámica, presión total, vorticidad y, en Euler, Mach y presión total isentrópica.

![Herramienta de Bernoulli sobre el NACA 2412 a Re = 1000](img/bernoulli_ns_lineas.png)

![Panel de Bernoulli del mismo caso](img/bernoulli_ns.png)

*NACA 2412 a 8°, Re = 1000. La línea blanca pasa junto al intradós y entra en la estela: pierde un 57 % de la presión total. La magenta, por encima, la conserva ([abrir el caso](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=T&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.br&brs=20,145,20,95)).*

![Panel de Bernoulli en el diamante a M = 2](img/bernoulli_diamante.png)

*Diamante del 6 % a M = 2 y α = 4°, línea por debajo del perfil. La presión total isentrópica cae un 0,7 % en el choque del borde de ataque, como predice la teoría del choque oblicuo; la incompresible sube un 30 % sin que haya pérdida alguna ([abrir el caso](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=2&al=4&U=1&nu=-2.8&res=2&wall=slip&fld=k&tp=2&td=6&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.br&brs=20,150,20,120)).*

### Corte lineal

La casilla **Corte lineal (dos clics)** dibuja un segmento sobre el flujo: el primer clic fija el extremo A y el segundo el B; un tercer clic empieza un segmento nuevo. A lo largo del segmento se representa la variable elegida en el desplegable **Variable del corte**, que aparece al marcar la casilla. Funciona con los tres solvers y con todas las geometrías, también con el disco actuador.

Las variables disponibles dependen del solver; las que no tienen sentido en el solver activo aparecen desactivadas en el desplegable:

| Variable | Navier-Stokes | Euler | Potencial |
|---|---|---|---|
| Cp = (p − p∞)/q∞ | sí | sí | sí |
| \|V\|/U∞, u/U∞, v/U∞ | sí | sí | sí |
| Presión total Cp₀ = (p₀ − p∞)/q∞ | sí | — | sí |
| Vorticidad ωL/U∞ | sí | sí | — |
| Mach local | — | sí | — |
| p/p∞, ρ/ρ∞, T/T∞ | — | sí | — |
| Temperatura de remanso T₀/T₀∞ | — | sí | — |
| Presión total isentrópica p₀/p₀∞ | — | sí | — |
| Entropía (s − s∞)/c_v = ln[(p/p∞)/(ρ/ρ∞)^γ] | — | sí | — |

u y v son las componentes en los ejes de la corriente incidente: u en la dirección de U∞ y v normal a ella, positiva hacia arriba. L es la longitud de referencia de la geometría: la cuerda c en los perfiles y la placa, el diámetro D en el cilindro y el disco, y la longitud L en el proyectil. En potencial la vorticidad es nula por construcción y no se ofrece; en Euler la presión total incompresible se sustituye por la isentrópica, que es la que se conserva fuera de los choques.

El segmento se muestrea en 401 puntos con la misma interpolación bilineal que el volumen de control y Bernoulli; con el disco actuador en potencial se evalúa la solución exacta. Los puntos que caen dentro del cuerpo o fuera de la vista no tienen valor y la curva se interrumpe allí. El panel muestra:

- **La gráfica** de la variable frente a la distancia desde A, en unidades de L, con una línea de trazos en el valor de la corriente libre (0 para Cp, la vorticidad, v y la entropía; 1 para las demás).
- **Una tabla** con los valores en A y en B, la diferencia B − A, el mínimo y el máximo con su posición, y la media a lo largo del corte.
- **El segmento**: las coordenadas de A y B en ejes del cuerpo, su longitud y su inclinación respecto a la corriente incidente, una nota sobre cómo leer la variable y, si parte del segmento queda dentro del cuerpo o fuera de la vista, qué porcentaje.

Si hay varias herramientas de clic activas (volumen de control, Bernoulli y corte lineal), los clics van al corte cuando es la última que se activó; un volumen de control o un segmento a medio dibujar se terminan antes. El aviso de la esquina inferior derecha indica en cada momento cuál va a recibir el clic. Para volver a dibujar el segmento basta con desmarcar y marcar de nuevo la casilla. Al cambiar la vista del disco el segmento conserva su posición física, como el volumen de control.

El segmento viaja en el enlace del caso en el parámetro `lcs` (coordenadas de pantalla de A y B, como `vcr`), y la variable en `lcv`. El enlace **corte lineal** de la fila de descargas guarda, para cada punto válido, la distancia desde A, la posición en ejes del cuerpo y **todas las variables del solver**, no solo la que se está viendo.

![Corte lineal bajo el proyectil a M = 2](img/corte_lineal_vista.png)

![Panel del corte lineal: presión p/p∞ a lo largo del segmento](img/corte_lineal_panel.png)

*Proyectil a M = 2 y α = 0°, segmento horizontal a 0,55 L por debajo del eje. La presión salta en el choque de proa hasta 2,15 p∞, cae por debajo de la ambiente con la expansión del cuerpo y empieza a recuperarse al final de la vista: es el principio de la firma de presión que, lejos del cuerpo, da la onda en N del estampido sónico ([abrir el caso](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=proj&solver=e&mach=2&al=0&res=2&wall=slip&fld=p&dp2=0.2&ln=0.45&lcv=pp&k=sl.lc&lcs=3.4,229.3,474.0,229.3)).*

Algunos usos: el salto de presión, densidad, temperatura y entropía a través de un choque oblicuo, frente a la teoría (sección 20 de la [validación](03-validacion.md#20-corte-lineal)); la corriente ascendente delante de un perfil y la descendente detrás, con v/U∞ en un corte horizontal; el perfil de velocidad de la estela de un cilindro; el salto de presión total a través del disco actuador; o la temperatura de remanso en la nariz de un cuerpo supersónico.

### Ala finita

La casilla **Ala finita (3D)** calcula un ala de envergadura finita con el perfil que se está viendo, con la **línea sustentadora de Prandtl**. Funciona con los perfiles NACA, de Joukowski, en diamante y la placa plana, en Navier-Stokes y en flujo potencial; en Euler se desactiva, porque la teoría es incompresible. No cambia nada del flujo 2D: toma de él los datos de la sección.

- **Datos de la sección.** *Este perfil, con el solver elegido* usa a₀ y α_L=0 del propio perfil. En potencial se obtienen al momento. En Navier-Stokes salen de la polar: hay que pulsar antes «Calcular polar», y entonces se usa también su c_d; mientras no la haya, el panel lo avisa y toma a₀ = 2π. *Teoría de perfiles delgados* usa siempre a₀ = 2π.
- **Forma en planta**: elíptica, o trapezoidal con el **estrechamiento λ** = c_punta/c_raíz, de 0 a 1 (1 es un ala rectangular).
- **Alargamiento AR** = b²/S, de 2 a 20, con b la envergadura.
- **Torsión en la punta**, de −10° a 5°, lineal desde la raíz. Negativa es *washout*.

El ángulo de ataque del simulador es el de la raíz. El panel muestra el ala con su distribución de sustentación y la estela de torbellinos, más intensos en las puntas; la carga comparada con la elíptica y el c_l local; los ángulos α, α_i y α_eff = α − α_i; la recta del perfil (a₀) junto a la del ala (a), y una tabla:

| Magnitud | Qué es |
|---|---|
| a | pendiente del ala, calculada con la línea sustentadora |
| a₀/(1 + a₀/πeAR) | la fórmula de los apuntes. Es exacta en el ala elíptica; en las demás da una pendiente algo mayor (un 2,6 % en un ala rectangular de AR = 8), porque usa para la sustentación la misma e que para la resistencia |
| e | eficiencia: 1 en el ala elíptica sin torsión, menor en las demás |
| C_D,i = C_L²/(πeAR) | resistencia inducida |
| C_D = c_d + C_D,i | resistencia total; en potencial c_d = 0 |

Vale para alas rectas, sin flecha y con AR por encima de 4. No predice la pérdida, pero el máximo de c_l local indica qué sección llegaría antes a ella.

![Panel del ala finita](img/ala_panel.png)

*NACA 2412 a 6°, AR = 8 y λ = 0,5, con los datos del solver potencial.*

### Tubo de corriente (disco actuador en potencial)

Con el disco actuador y el solver potencial, la casilla **Tubo de corriente (volumen de control)** dibuja en verde azulado el volumen de control de los problemas de clase: sus paredes laterales son las dos líneas de corriente que pasan por las puntas del disco, por las que no pasa caudal, y sus caras son dos segmentos verticales, la **entrada** aguas arriba y la **salida** aguas abajo. Dos deslizadores fijan su distancia al disco, de 0,5 a 400 D en escala logarítmica; con la vista de 100 D se ven caras de hasta unos 28 D aguas arriba y 72 D aguas abajo.

El panel da, para la entrada, la salida y las paredes laterales, la anchura del tubo, el caudal, la presión media (p − p∞)/q∞, el flujo de energía cinética ∫½ρV²u dy, la potencia de la presión ∫(p − p∞)u dy, el flujo de cantidad de movimiento ∫ρu² dy y la fuerza x de la presión sobre el fluido. Debajo comprueba los dos balances:

- **Energía**: la potencia del disco, J·Q, frente a la suma de la diferencia de energía cinética y la de la potencia de la presión, y qué parte explica solo la energía cinética.
- **Cantidad de movimiento**: la fuerza del disco, J·D, frente al flujo de cantidad de movimiento menos las fuerzas de presión en las caras y en las paredes, y qué parte explica solo el flujo.

Al alejar las caras, la presión en ellas tiende a la ambiente y la energía cinética y el flujo de cantidad de movimiento pasan a explicarlo todo: es la hipótesis de p = p∞ en la entrada y la salida. En 2D la presión cae despacio, como 1/x: en la hélice con C_T = 1, la energía cinética explica el 78 % de la potencia con las caras a 1 D, el 98 % a 10 D y el 99,8 % a 100 D. La fuerza de presión sobre las paredes laterales del tubo es pequeña a cualquier distancia. Las caras viajan en el enlace del caso (`tci`, `tco`, valores de 0 a 100 de los deslizadores; `tc` en la lista de casillas).

![Tubo de corriente con las caras a 20 y 62 D](img/tubo_corriente_vista.png)

![Panel del tubo de corriente](img/tubo_corriente_panel.png)

*Hélice con C_T = 1, vista de 100 D, entrada a 19,8 D y salida a 61,5 D. La presión media en las caras es −0,006 y 0,002 q∞: la energía cinética explica el 99,2 % de la potencia, y el flujo de cantidad de movimiento, el 99,2 % del empuje.*

## Lectura de los valores

La línea bajo la animación muestra, en incompresible, el número de Reynolds, Cl, Cd, el arrastre y la sustentación con dimensiones y el tiempo adimensional transcurrido; en compresible, el Mach, Cl, Cd y el número de iteración; en flujo potencial, Cl, Cd, la circulación Γ (horaria) y el Cl que da Kutta-Joukowski con ella. En los tres, salvo en el cilindro, añade el coeficiente de momento respecto al cuarto de cuerda, Cm c/4, y la posición del centro de presiones, x_cp/c. Con el cilindro girando muestra ΩR/U∞ y, en Navier-Stokes, el par sobre el eje C_M y la potencia de giro C_P.

Los botones del final del panel gobiernan la sesión: **Reiniciar flujo** vuelve a empezar el cálculo con la configuración actual, **Reiniciar configuración** devuelve además todos los controles a sus valores iniciales y borra la polar, el punto de capa límite, la sonda y las series acumuladas, y **Pausar** detiene el avance sin perder nada.

Conviene esperar: en flujos estacionarios, a que los valores dejen de cambiar; en flujos con desprendimiento, a que las oscilaciones sean regulares, y leer entonces el valor medio y la amplitud. En modo compresible, el contador de iteraciones ayuda a juzgar si la solución ha convergido.

## Actividades sugeridas

Cuarenta y cuatro actividades, con la misma numeración que la tabla de enlaces del final y que el capítulo 9 de la memoria:

**01. Dónde vale Bernoulli.** Con el campo de presión total y pared sin deslizamiento, pedir al alumnado que señale dónde puede aplicarse Bernoulli entre dos puntos. El contraste entre el fondo blanco y la estela azul lo resuelve de un vistazo. En Euler subsónico, la estela azul que aparece pese a no haber viscosidad es error numérico, y sirve para hablar de ello.

**02. Bernoulli sobre una línea de corriente.** El mismo perfil a 8° y Re = 1000, con la casilla «Bernoulli» y dos clics a la izquierda del perfil: uno algo por debajo de él y otro bastante por encima. La línea alta rodea el perfil sin tocar la capa límite: en la gráfica, Cp y la presión dinámica se intercambian y su suma, la presión total, se mantiene. La baja roza el intradós y entra en la estela, y allí la presión total cae, 0,58 q∞, y no se recupera. Es la actividad anterior con números, sobre una partícula concreta. Para cerrar, dos variantes: cambiar a «Flujo potencial», donde las dos líneas conservan la presión total, y preguntar si se puede aplicar Bernoulli entre un punto de la línea alta y otro de la baja ([abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=T&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.br&brs=20,145,20,95)).

**03. El efecto de la viscosidad.** Con el mismo perfil y ángulo, alternar entre no deslizamiento y deslizamiento. Cl sube y Cd baja drásticamente; la diferencia es la contribución de la capa límite.

**04. Separación y entrada en pérdida.** Con no deslizamiento, activar la capa límite y subir el ángulo poco a poco, siguiendo cómo el punto de separación del extradós avanza hacia el borde de ataque. La casilla de puntos de remanso lo marca directamente sobre el perfil.

**05. Topología del flujo.** Con el cilindro a Re = 40 y los puntos de remanso activados, identificar los siete puntos críticos y comprobar la regla del recuento: vórtices menos sillas, con cada punto de la pared contado como media silla, siempre suma −1 ([puntos de remanso](#puntos-de-remanso)). Si falta alguno, hay que buscarlo. Repetirlo a Re = 100 para ver cómo la topología deja de ser estacionaria.

**06. Reynolds y pendiente de sustentación.** Calcular la polar a Reynolds bajo y compararla con la recta 2πα. La distancia entre ambas mide cuánto pesa la viscosidad: a Re ≈ 10³ la pendiente es muy inferior a la teórica, y se acerca al aumentar Re.

**07. La polar sin fricción de pared.** Repetir la polar del NACA 2412 a Re = 1000, pero con pared de deslizamiento y con los puntos de remanso activados al mismo tiempo. Ocurren dos cosas a la vez. La curva se pega a la recta de perfil delgado en el tramo lineal: la pendiente sube a 5,98 por radián, el 95 % de 2π, frente a 3,04 (el 48 %) del caso con no deslizamiento. Y aun así aparece pérdida, y muy nítida: el Cl llega a 1,22 a 12° y cae hasta 0,95 a 20°, con el flujo oscilando. Los puntos naranjas marcan sobre el perfil dónde se separa el flujo, de modo que en la misma pantalla se ve la rotura de la curva y su causa.

![Polar con pared de deslizamiento y puntos de separación simultáneos](img/polar_deslizamiento.png)

*El perfil a 16°, ya pasada la pérdida: la curva rompe y los puntos naranjas marcan la separación.*

El resultado es contraintuitivo y merece discutirse en clase: sin fricción en la pared el perfil se comporta más como uno real a Reynolds alto que el propio caso viscoso a Re = 1000, donde la capa límite es tan gruesa que degrada la curva desde el primer grado y nunca llega a formarse un pico claro. Y la pregunta de fondo: si no hay fricción en la pared, ¿qué despega el flujo a 14°? El gradiente de presión adverso del extradós, que acaba invirtiendo el flujo aunque la pared no lo frene.

**08. Kutta-Joukowski a prueba.** Con pared de deslizamiento, un NACA 2412 a 8° y la casilla de circulación activada, medir Γ y comprobar el teorema. Como ρ = U∞ = c = 1, el enunciado L = ρ·U∞·Γ se lee directamente: la sustentación que indica la herramienta debe coincidir con Γ, y el coeficiente con Cl = 2Γ. En este caso salen Cl = 1,04 y L = 0,519, de modo que Γ debe valer 0,519; el contorno da 0,517. Después, mover el control de distancia del contorno: Γ no cambia mientras el contorno encierre el perfil, que es justamente lo que afirma el teorema de Kelvin. Repetirlo con no deslizamiento para ver cuánto se desvía la igualdad cuando la estela viscosa atraviesa el contorno.

**09. De dónde sale la circulación.** Partiendo de α = 0° y subiendo el ángulo poco a poco con la circulación activada, seguir cómo crece Γ y cómo el punto de remanso posterior se mantiene pegado al borde de fuga. Es la condición de Kutta en acción: el alumnado ve que la circulación no es un artificio de cálculo, sino lo que impone que el flujo abandone el perfil por el borde afilado.

**10. El vórtice de arranque.** NACA 0012 a 5° con pared de deslizamiento, campo de vorticidad y la casilla de arranque impulsivo. Al arrancar, el flujo rodea el borde de salida, se despega de él y deja atrás un remolino: el vórtice de arranque. El panel inferior cuenta el resto. La circulación del perfil crece desde cero y la de la estela crece igual con signo contrario, de modo que la total se mantiene en cero, que es el teorema de Kelvin a la vista. Y la sustentación no aparece de golpe: cuando el perfil ha recorrido una cuerda (s = 2) vale dos tercios de la final, y necesita unas seis cuerdas y media (s ≈ 13) para llegar al 90 %. Sigue la función de Wagner con diferencias del 1 al 2 % a partir de s = 2. La pregunta para el alumnado: si el aire empezó en reposo y sin rotación, ¿de dónde sale la circulación que sustenta? Para cerrar, repetirlo con no deslizamiento a Re = 1000: la sustentación sube por encima de la final y después cae, porque la capa límite que se va engrosando le resta curvatura efectiva al perfil, y Wagner deja de servir.

**11. Mach crítico.** En modo compresible, subir el Mach observando la gráfica de Cp hasta que la curva del extradós toque la línea Cp\*: ese es el Mach crítico del perfil a ese ángulo.

**12. Ondas de choque.** Con el solver de Euler, a M = 0,8 con NACA 0012 y α = 1,25° aparece el choque del extradós; por encima de M = 1 se forma la onda de proa, muy visible con el campo de schlieren numérico.

**13. Onda de proa del proyectil.** Con la geometría de proyectil, modo Euler y el campo de schlieren numérico, subir el Mach desde 1,2 hasta 3. La punta es redondeada, así que la onda de proa está siempre separada; conviene fijarse en cómo la distancia de separación se reduce y la onda se cierra sobre el cuerpo al aumentar M. Lejos del proyectil, las ondas débiles tienden al ángulo de Mach: midiendo su inclinación sobre la pantalla y comparándola con μ = arcsin(1/M∞) —30° a M = 2, 19,5° a M = 3— se obtiene una verificación cuantitativa inmediata.

**14. Arrastre de onda.** Con el mismo proyectil a α = 0°, anotar Cd a M = 0,6 y a M = 2: pasa de 0,062 a 0,233. No hay viscosidad en el modelo, de manera que ese aumento es arrastre de onda puro, la energía que se lleva el sistema de choques. Es un buen punto de partida para discutir por qué un proyectil o un avión supersónico necesitan mucha más potencia que su equivalente subsónico. Conviene advertir que el valor subsónico no es cero porque el culote es romo: el flujo no se cierra detrás y aparece arrastre de base, otra discusión interesante en sí misma.

**15. Choque oblicuo y teoría de Ackeret.** Perfil en diamante del 6 % a M = 2 y α = 4°, con el campo de Mach local. En el borde de ataque nacen dos choques oblicuos, más fuerte el del intradós, que desvía la corriente 7,4°, y en los hombros dos abanicos de expansión de Prandtl-Meyer; la gráfica de Cp muestra las cuatro caras como cuatro mesetas. El alumnado puede medir el ángulo del choque sobre la pantalla y compararlo con el diagrama θ-β-M: 36,6° según la teoría. Después, barrer α de 0° a 10°: el Cl crece linealmente como predice Ackeret, Cl = 4α/√(M² − 1), y el Cd, que es arrastre de onda puro, crece con α², con un mínimo en α = 0 que no es nulo porque el espesor ya cuesta 4(t/c)²/√(M² − 1). A α = 10° y M = 3 la teoría lineal ya se queda un 4 % corta en sustentación y un 6 % en arrastre, mientras la de choque-expansión sigue a la simulación al 0,3 %. La pregunta para el alumnado: ¿por qué el arrastre de onda de un perfil supersónico depende del cuadrado del espesor? Para cerrar, el caso límite: con el diamante del 12 % a M = 1,5 y α = 8°, el intradós desvía la corriente 14,8°, más que los 12,1° que admite un choque oblicuo a ese Mach, y el choque se desprende del borde de ataque ([abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=1.5&al=8&U=1&nu=-2.8&res=2&wall=slip&fld=s&tp=2&td=12&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=pt.gp)).

![Perfil en diamante a M = 2 y α = 4°](img/diamante_mach.png)

*Mach local alrededor del diamante del 6 % a M = 2 y α = 4°. Los choques del borde de ataque, más intenso el del intradós, y los abanicos de expansión de los hombros separan regiones de flujo uniforme, como en la teoría de choque-expansión.*

**16. El balance de fuerzas, comprobado.** Con un NACA 2412 a 8° y Re = 1000, activar el volumen de control y dibujar un rectángulo amplio que encierre el perfil con holgura, de unas dos cuerdas de ancho. La herramienta ofrece entonces tres caminos independientes hacia la sustentación: integrar la presión y la fricción sobre la pared, aplicar el balance integral sobre el contorno, y Kutta-Joukowski a partir de la circulación. Los tres coinciden dentro del 2 %. La tabla es la primera pestaña del panel, «Flujos, fuerzas y potencias»; sus filas de energía y potencia, marcadas con color, alimentan las dos actividades siguientes. Conviene recorrerla término a término y preguntar de dónde sale cada número: qué lado aporta el flujo de masa que entra, cuál lo devuelve, por qué la suma de la fila de masa debe anularse y qué significaría que no lo hiciera. Es una de las pocas ocasiones en que el alumnado ve que el principio de conservación de la cantidad de movimiento que ha estudiado en pizarra da el mismo número que la fuerza sobre el cuerpo.

**17. Adónde va la energía.** Con el mismo caso y el mismo volumen, abrir la pestaña «Balance de energía». Entra energía cinética por el flujo neto, 0,010, y sobre todo por la potencia de presión, 0,059: el aire se frena contra el perfil y la presión trabaja sobre él. Como el fluido es incompresible, p∇·v vale cero, y la única vía de la energía cinética hacia la interna es la disipación viscosa, la flecha rosa, que siempre baja. La herramienta la calcula con los gradientes de la malla: 0,050, frente a 0,069 que según el balance pierde la energía cinética. La diferencia es la disipación numérica del esquema, y el alumnado puede comprobarlo moviendo el deslizador de malla: pasa del 47 % al 28 % y al 17 % de la pérdida. Dos preguntas para cerrar: por qué la disipación solo puede ir de cinética a interna, y adónde va el tercio de D·U∞ que no se disipa dentro del rectángulo. La respuesta a la segunda está en el lado derecho: sale como déficit de energía cinética de la estela, que se disiparía más abajo ([abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.fx.vc&vcr=33.6,24.3,432.0,251.1&vcv=a)).

**18. Compresión y expansión.** Diamante del 6 % en Euler a M = 2 y α = 4°, con el campo «Compresión y expansión p∇·v» y el mismo volumen. El campo pinta de azul donde el gas se comprime y cede energía cinética a la interna, en los choques de los bordes de ataque y de salida, y de rojo donde se expande y la devuelve, en los abanicos de los hombros. En la pestaña «Balance de energía» esas dos zonas son las dos flechas ámbar de sentido opuesto: compresión 0,469 y expansión 0,510, veinte veces la disipación, que vale 0,025 y sale en un 74 % de los choques. El diagrama de flujos lo deja aún más claro: la banda de expansión es la única que vuelve de la energía interna a la cinética. La idea que conviene fijar es que p∇·v es un intercambio **reversible**, en los dos sentidos y casi compensado, mientras que la disipación solo va en uno. Para el alumnado: si compresión y expansión casi se cancelan, ¿qué término obliga al perfil a gastar potencia? Un matiz que sale solo: dentro del volumen se disipa un tercio de D·U∞; el resto sale con las ondas por arriba y por abajo, y se disiparía lejos ([abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=2&al=4&U=1&nu=-2.8&res=2&wall=slip&fld=k&tp=2&td=6&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=pt.vc&vcr=33.6,24.3,432.0,251.1&vcv=a)).

**19. Influencia de la forma del volumen de control.** Con el mismo caso, el balance en el eje vertical da la sustentación como suma de dos términos: el flujo neto de cantidad de movimiento vertical a través de los lados y la integral de presión sobre ellos. Con un volumen de 2,3 × 1,3 cuerdas el reparto es 36 % y 64 %. Con uno ancho y bajo, de 2,6 × 0,6 cuerdas, cuyos lados superior e inferior pasan más cerca del perfil, la sustentación total no cambia —0,391 frente a 0,390— pero el reparto pasa a 13 % y 87 %. El reparto depende solo de dónde se colocan las fronteras; no dice nada sobre el origen físico de la sustentación. Para el alumnado: ¿cómo cambiará con un volumen alto y estrecho? Basta con dibujarlo y comprobarlo.

![El mismo caso con un volumen ancho y bajo](img/volumen_control_ancho.png)

*El mismo caso con un volumen de 2,6 × 0,6 cuerdas: la sustentación total no cambia, pero el flujo de cantidad de movimiento pasa de aportar el 36 % al 13 %.*

*Para ampliar la 19.* **Dónde falla el balance.** Partiendo del caso anterior, encoger el rectángulo a 1,40 × 0,81 cuerdas sin moverlo de su centro, que está desplazado hacia la estela: el lado izquierdo corta el borde de ataque y el balance da Cl = 0,26 frente a 0,39. Centrar después el mismo rectángulo en el perfil, o uno todavía más ajustado, de 1,04 × 0,66: mientras encierre el perfil entero, el Cl sale bien, dentro del 0,2 %. La lección es que el tamaño del volumen no importa y que lo que encierra, sí: la fuerza que da el balance es la que recibe lo que hay dentro.

*Para ampliar la 19.* **Un volumen sin cuerpo dentro.** Dibujar el rectángulo en una zona limpia del flujo, fuera del perfil. Todas las sumas deben anularse: no hay fuerza porque no hay nada que la ejerza. Lo que quede es el error numérico, y sirve de calibración antes de creerse los números del caso anterior.

**20. Por qué el cilindro sale mejor.** Cilindro a Re = 40 con un volumen que lo encierre con holgura. El balance da Cd = 1,580 frente a 1,556 en la pared, un 1,5 % de diferencia, cuando en el perfil era del 11 %. El método y el código son los mismos: lo que cambia es que el arrastre del cilindro es diez veces mayor y deja de ser una resta entre dos términos casi iguales. La sustentación y la circulación salen nulas, como corresponde a un flujo simétrico. Si el balance acierta en un cuerpo romo y falla en uno fuselado, el problema no está en el método, sino en la precisión relativa que exige cada caso.

**21. La calle de vórtices de Kármán.** Con el cilindro, no deslizamiento y Re = UD/ν por encima de unos 50, se desarrolla la calle de Kármán. Con el campo de trazador pasivo y dos o tres focos aguas arriba se ve cómo se enrolla, igual que con humo en un túnel. Con la sonda colocada en la estela, la gráfica de Cl da directamente el número de Strouhal; a Re = 100 sale St ≈ 0,16, frente al valor publicado de 0,164.

**22. Semejanza dinámica.** Plantear un caso real (un cable, un álabe, un modelo de túnel), calcular su Reynolds y montarlo en el simulador con el apartado de variables adimensionales. Si el Reynolds real supera unos pocos miles, la conclusión interesante es precisamente que este simulador no puede reproducirlo, y por qué.

**23. Verificación numérica.** Repetir cualquiera de los casos anteriores en varias resoluciones. Si los coeficientes siguen cambiando al refinar, la solución aún no está convergida en malla, lo que es una lección en sí misma.

### Con el modelo potencial

**24. La sustentación ideal.** NACA 2412 a 8°. Abrir el caso en «Flujo potencial», anotar Cl, y cambiar el solver a Navier-Stokes incompresible con Re = 1000 sin deslizamiento, sin tocar nada más. El flujo potencial da la sustentación que la teoría llama ideal: el aire rodea el perfil sin desprenderse y el Cl es el máximo que esa geometría puede dar. Al pasar a Navier-Stokes aparece la capa límite, el flujo se despega cerca del borde de fuga y la sustentación cae a menos de un tercio. La diferencia entre ambos números es, literalmente, el precio de la viscosidad.

**25. La paradoja de d'Alembert.** Cilindro en flujo potencial, campo de presión y gráfica Cp(x/c). Mover después el deslizador de malla por sus cinco posiciones. El campo de presión es perfectamente simétrico entre proa y popa: lo que empuja por delante lo devuelve por detrás, y el arrastre sale cero. No es una aproximación numérica afortunada, es el resultado exacto, y por eso al refinar la malla el Cd residual baja en vez de estabilizarse. Esta es la paradoja que desconcertó a la hidrodinámica durante siglo y medio.

**26. Kutta, de cerca.** NACA 0012 a 10° en potencial, con puntos de remanso y el contorno de circulación activados. El punto de remanso posterior está clavado exactamente en el borde de fuga, no en el intradós. Eso no sale de las ecuaciones: Laplace admite infinitas soluciones, una por cada valor de la circulación, y todas salvo una ponen una velocidad infinita en la esquina. La condición de Kutta elige la única que no lo hace, y al elegirla fija Γ y con él toda la sustentación.

**27. Una polar sin pérdida.** NACA 2412 en potencial. Pulsar «Calcular polar» y esperar unos ocho segundos: el barrido completo de −4° a 20°. La polar sale perfectamente recta hasta los 20°, paralela a la teoría de perfil delgado y un poco por encima de ella por el espesor del perfil. No hay pérdida, ni la habrá por mucho que se suba el ángulo: el modelo no tiene ningún mecanismo con el que producirla, porque la pérdida nace de la separación y la separación nace de la viscosidad.

### Fuerza resultante y eficiencia

**28. Cuánto cuesta sustentar.** NACA 2412 a 4°, Re ≈ 2500, el máximo de la herramienta, sin deslizamiento, con «Presiones sobre el perfil» y «Fuerza resultante» activadas. Anotar L/D cuando se estabilice, pasar después la pared a deslizamiento y, por último, el solver a flujo potencial. La flecha amarilla R es la suma de todas las flechas de presión y rozamiento. Nace en el centro de presiones y se descompone en L, perpendicular a la corriente, y D, paralela a ella. Sin deslizamiento, a un Reynolds tan bajo, la capa límite es gruesa: el arrastre llega a casi la mitad de la sustentación y R se inclina 23° hacia atrás (L/D = 2,4; Cl 0,205, Cd 0,086). Con deslizamiento la sustentación se triplica, el arrastre se divide por seis y R queda casi vertical, a 1,2° (L/D = 49; Cl 0,670, Cd 0,014): así es un perfil eficiente. En potencial el arrastre desaparece y R es perpendicular a la corriente (Cl 0,742, Cd < 0,001). El centro de presiones pasa de 0,28 c a 0,34 c y 0,33 c. Un perfil real a Reynolds de vuelo alcanza eficiencias del orden de 100, más cerca del caso con deslizamiento que del viscoso de la herramienta. Pregunta para el alumnado: L/D es también el planeo, los metros que avanza un velero por cada metro que desciende; ¿cuánto avanzaría desde 1000 m con cada uno de los tres perfiles?

### Con el cilindro giratorio

**29. El efecto Magnus.** Cilindro a Re = 100 sin deslizamiento, giro ΩR/U∞ = 1, puntos de remanso activados. Por arriba la pared se mueve con la corriente y el fluido se acelera; por abajo va en contra y se frena. La estela se desvía hacia abajo y aparece una sustentación hacia arriba, Cl = 2,48 (2,49 en Kang et al., 1999). Pasar después el solver a flujo potencial: con la circulación de los libros, Γ = 2πR·ΩR, los remansos bajan por la superficie hasta sen θ = −1/2 y Cl = 2π = 6,28. La viscosidad aprovecha menos de la mitad de la circulación ideal, y además es la que la crea: el modelo potencial no sabe cuánta circulación produce el giro, se la imponemos. En Euler o con pared de deslizamiento el control de giro se desactiva, porque la pared no puede arrastrar el fluido. Pregunta para el alumnado: ¿hacia qué lado se curva un balón golpeado con efecto, y qué pasaría en un fluido sin viscosidad?

**30. El giro apaga la calle de Kármán.** Mismo cilindro, campo de vorticidad y sonda en la estela. Subir el giro de 0 a 2 en pasos de 0,5 y dejar que se asiente cada vez. Con poco giro la calle sigue, con casi la misma frecuencia (St 0,158–0,160), pero torcida y asimétrica. Hacia α ≈ 1,8 la oscilación de la sonda se va apagando, cada vez más despacio, y a α = 2 la estela es estacionaria. Kang et al. dan α = 1,8 para este Reynolds. De paso el arrastre baja de 1,33 a 0,51. Conviene avisar de que cerca del umbral la oscilación decae muy despacio: hay que esperar decenas de periodos.

**31. Remansos que se despegan.** Cilindro en flujo potencial, campo de presión y puntos de remanso. Subir el giro de 0 a 3. Los dos remansos bajan por la superficie siguiendo sen θ = −α/2 (medido −30,0° a α = 1, −48,6° a α = 1,5), se juntan en el punto más bajo a α = 2 y por encima se despegan del cilindro: queda una silla en el fluido, en r/R = (α + √(α² − 4))/2 (1,93 medido frente a 2,00 a α = 2,5), y un anillo de fluido que gira con el cilindro sin llegar nunca aguas abajo.

**32. Cuánto cuesta girar.** Cilindro a Re = 200 con giro 2,5 y la línea de valores a la vista: muestra el par que el fluido opone al giro, C_M, y la potencia para mantenerlo, C_P = −2α·C_M, adimensionalizada como el arrastre. Anotar Cl, Cd y C_P a α = 1, 2,5 y 3. Cl/Cd sube de 2,3 a 88, pero la eficiencia que cuenta, Cl/(Cd + C_P), solo de 2,0 a 5,4: la potencia de giro crece más deprisa que la sustentación. Pregunta para el alumnado: un barco con rotores Flettner aprovecha el viento para avanzar; ¿por qué le compensa gastar energía en hacer girar los cilindros?

### Con el disco actuador (solvers de Euler y potencial)

Pensadas para una asignatura de propulsión: la hélice es el caso central y la turbina, el contraste. La primera usa Euler, para medir el empuje sobre un campo calculado; las siguientes, el modelo potencial, que reproduce la teoría; la 38 compara los dos, y la 39 pone a prueba la hipótesis de presión ambiente de los problemas de clase.

**33. El empuje como flujo de cantidad de movimiento** (Euler). Disco actuador con el solver de Euler, hélice con C_T = 1 y el volumen de control alrededor del disco, sin tocarlo. Anotar la fuerza x del balance; agrandar el volumen y repetir. Después, un volumen que encierre solo un trozo de la estela. El balance mide el empuje sin tocar la hélice: es la cantidad de movimiento que sale con la estela menos la que entra, más la presión de las caras. Al agrandar el volumen el resultado no cambia, aunque cambie el reparto entre los dos términos. En la estela el fluido va más deprisa, pero allí no actúa ninguna fuerza y el balance se anula. M∞ = 0,3, C_T = 0,98 aplicado. Con el volumen del enlace (2 × 2,2 D), −0,968 (1,2 %). Con la malla 128 × 51 y volúmenes de 0,8 × 1,4, 2 × 2,2 y 2,6 × 2,6 D: −0,970, −0,959 y −0,965. Solo estela: −0,004. El signo es el de la fuerza del disco sobre el fluido: negativa en hélice, porque el fluido empuja al disco hacia delante. Con el solver potencial el mismo balance da −1,000 frente a −1,000. Pregunta para el alumnado: ¿Por qué en un volumen pequeño pesa tanto la presión de las caras y en uno grande casi todo es flujo de cantidad de movimiento?

**34. Bernoulli a cada lado del disco** (potencial). Disco actuador con el solver potencial, hélice con C_T = 1, campo de presión total y la herramienta de Bernoulli con una línea que atraviesa el disco y otra que pasa por fuera. En la línea que atraviesa el disco la presión total es constante antes, salta lo que impone el disco y vuelve a ser constante después; en la que pasa por fuera no cambia. Bernoulli vale a cada lado del disco, pero no a través de él: allí se añade energía. La presión estática sube al acercarse, salta en el disco y baja después, mientras la velocidad varía de forma continua. C_T = 1. Cambio de p₀ a lo largo de la línea 1: 1,000 q∞, igual al salto impuesto. Línea 2: p₀ = 1,000 q∞, sin cambio. La velocidad pasa de 1,00 U∞ a 1,41 U∞ sin salto en el disco. Con el solver de Euler el salto es casi el mismo (0,99 q∞), pero la velocidad baja un poco al cruzar el disco: el salto de presión sube la densidad y lo que se conserva es el caudal másico ρu. Pregunta para el alumnado: Si la velocidad es continua a través del disco, ¿de dónde sale la energía que lleva de más la estela?

**35. Mover mucho aire despacio** (potencial). Disco actuador con el solver potencial, hélice con C_T = 0,5 y luego con C_T = 2, campo de velocidad horizontal. Anotar la velocidad en el disco, la de la estela lejana y el rendimiento propulsivo de la línea de valores. Con más carga la estela es más rápida y más estrecha. La velocidad en el disco es exactamente la media entre la de la corriente libre y la de la estela (teorema de Froude), y el rendimiento propulsivo, η = T·U∞/P = 2/(1 + V_j/U∞), baja al acelerar más el chorro: para un mismo empuje conviene mover mucho aire despacio. C_T = 0,5: u_disco = 1,1124 U∞ (teoría 1,1124), estela 1,2247 U∞, η = 0,899 (0,899). C_T = 2: u_disco = 1,3663 U∞ (1,3660), estela 1,7319 U∞ (1,7321), η = 0,732 (0,732). Es un disco 2D, una franja: las relaciones de la teoría se cumplen, pero los números no son los de un rotor circular. Pregunta para el alumnado: ¿Por qué los turbofanes civiles tienen un índice de derivación tan alto y los cazas no?

**36. El límite de Betz** (potencial). Disco actuador con el solver potencial, turbina, barriendo C_T de 0,2 a 0,95 y anotando C_P en cada caso; comparar con la curva teórica C_P = 4a(1 − a)². C_P crece con C_T, alcanza su máximo cerca de C_T = 8/9, con el fluido frenado un tercio en el disco, y vuelve a bajar: frenar más el aire aumenta la fuerza, pero reduce el caudal que pasa por el disco. El máximo es el límite de Betz, 16/27 ≈ 0,593. La estela se ensancha tanto más cuanto más se frena. C_T = 0,2: C_P = 0,1894 (teoría 0,1894). C_T = 0,6: 0,4897 (0,4897). C_T = 0,8: 0,5788 (0,5789). C_T = 0,89: 0,5925 (0,5926). C_T = 0,95: 0,5810 (0,5812). Con el solver de Euler la misma turbina no muestra el máximo: la estela se mezcla numéricamente (actividad 38). Pregunta para el alumnado: Si una turbina frenara el aire hasta pararlo, ¿extraería toda su energía? ¿Por qué no?

**37. La estela, entre dos láminas de vorticidad** (potencial). Disco actuador con el solver potencial y el campo de vorticidad. Hélice con C_T = 1,5 y después turbina con C_T = 0,89; observar las dos láminas que salen de las puntas. Fuera de las láminas el flujo es irrotacional: toda la vorticidad del problema está en ellas, con signo opuesto arriba y abajo. Cada lámina es línea de corriente y no soporta fuerza: la presión estática es la misma a ambos lados, y como dentro p₀ es mayor (hélice) o menor (turbina), la velocidad salta lo justo, γ = J/(ρq̄). El empuje del disco es J = ργq̄, el teorema de Kutta-Joukowski aplicado a la lámina. Turbina, C_T = 0,89, a 500 D: velocidad dentro 0,333 U∞ y fuera 1,000 U∞, salto γ = −0,6674 U∞, igual a J/(ρq̄) = −0,445/0,6667. La presión estática a ambos lados de la lámina difiere en menos de 10⁻⁴ q∞. En el campo de vorticidad las láminas aparecen como bandas del ancho de una celda: es la representación en la malla de una lámina de espesor nulo, que el cálculo trata de forma exacta. Pregunta para el alumnado: ¿Por qué la estela de la hélice se estrecha y la de la turbina se ensancha?

**38. Del modelo ideal al cálculo** (Euler y potencial). Turbina con C_T = 0,89, primero con el solver de Euler (esperar unas 6000 iteraciones) y después con el potencial. Comparar la velocidad en el disco, C_P y el aspecto de la estela. El modelo potencial reproduce la teoría; Euler frena menos el fluido y da un C_P por encima de Betz. No es un fallo de la teoría, sino del cálculo: en Euler la estela lenta y ancha se mezcla numéricamente con el aire de fuera, se acelera, y en 2D esa estela lejana todavía influye en el disco. Una parte menor de la diferencia es la compresibilidad a M = 0,3. Potencial: u_disco = 0,666 U∞ (teoría 0,666), C_P = 0,5925 (0,5926). Euler, malla 96 × 42: u_disco = 0,699 U∞ (teoría compresible 0,668), C_P = 0,608 (0,582); con la malla 160 × 59, 0,692 y 0,602. Al refinar la malla de Euler la diferencia baja muy despacio: la mezcla numérica de la estela es un error del cálculo, no de la teoría. Pregunta para el alumnado: Si un código de CFD da un C_P por encima del límite de Betz, ¿qué comprobarías antes de creértelo?

**39. Lejos del disco, la presión es la ambiente** (potencial). Disco actuador con el solver potencial, hélice con C_T = 1, vista de 100 D y el tubo de corriente. Alejar las caras de 1 D a 100 D y anotar la presión media en ellas y qué parte de la potencia y del empuje explican la energía cinética y el flujo de cantidad de movimiento. El tubo es el volumen de control de clase: sus paredes son las líneas de corriente de las puntas. Lejos del disco, la presión en las caras es la ambiente: la potencia sale de la energía cinética, ½ρQ(u_e² − U∞²), y el empuje, del flujo de cantidad de movimiento, ρQ(u_e − U∞). Las paredes laterales apenas cuentan. Hélice, C_T = 1. La energía cinética explica el 77,7 % de J·Q con las caras a 1 D, el 97,8 % a 10 D y el 99,8 % a 98 D; el flujo de cantidad de movimiento, el 77,3, 97,7 y 99,8 % del empuje. Presión media en la entrada: −0,111, −0,011 y −0,001 q∞. En 2D la presión tiende a la ambiente como 1/x: hacen falta decenas de diámetros. En un rotor real decae como 1/x² y bastan unos pocos. Pregunta para el alumnado: ¿Por qué vale p = p∞ en una entrada y una salida lejanas, pero no justo delante o detrás del disco?

### Con el perfil de Joukowski y el ala finita

Siguen la notación de los apuntes de la asignatura de Aerodinámica: círculo en el plano z y perfil en el plano ζ, con h, k, R y β; en el ala, AR, a₀, a, α_i, α_eff, w, e y C_D,i.

**40. Del círculo al perfil** (potencial). Perfil de Joukowski con el solver potencial y α = 4°. Arrastrar el centro del círculo en el plano z: primero hacia la izquierda, con k = 0, y después hacia arriba. Anotar el espesor y la curvatura de la tabla y compararlos con 1,3·h/b y β/2. El círculo pasa siempre por B, y B siempre va al borde de fuga, B′ = 2b. Alejar el centro hacia la izquierda (h) da espesor; subirlo (k) da curvatura. Las líneas de corriente y las equipotenciales se cortan a 90° en los dos planos: la transformación es conforme, salvo en B. h/b = 0,1 y k/b = 0,1: t/c = 11,9 % (aprox. 13,0 %), curvatura 4,5 % (4,5 %), c = 4,034 b. Con h/b = 0,05, t/c = 6,2 % (6,5 %); con h/b = 0,2, 21,6 % (26,0 %). Las fórmulas aproximadas valen para perfiles delgados: la del espesor falla más cuanto mayor es h. Con h = 0 el perfil no tiene espesor: es una placa o un arco. Pregunta para el alumnado: ¿Qué círculo da una placa plana? ¿Y un arco de circunferencia sin espesor?

**41. ¿Cuánto debe valer la circulación?** (potencial). Perfil de Joukowski con h/b = k/b = 0,1 y α = 8°, solver potencial y los planos con Cp. Empezar con Γ = 0 y subir el deslizador Γ/Γ de Kutta hasta 1 y después hasta 1,5, mirando el remanso posterior en los dos planos. Con cualquier Γ hay una solución: Laplace no elige. Si el remanso del círculo no está en B, el flujo del perfil dobla el borde de fuga con velocidad infinita. Solo Γ = 4πU∞R·sen(α + β) lleva el remanso a B, y entonces la velocidad en B′ es finita. Esa Γ fija la sustentación: L′ = ρU∞Γ. Γ de Kutta: Cl = 1,571, frente a 2π·sen(α + β) = 1,434; la diferencia viene de tomar c ≈ 4R. Velocidad en B′: 0,881 U∞ = U∞·cos(α + β)·b/R. Con Γ = 0, Cl = 0. El deslizador de Γ solo cambia la solución exacta: el solver potencial impone siempre la condición de Kutta. Pregunta para el alumnado: ¿Por qué el borde de fuga de un perfil de Joukowski no es un punto de remanso, aunque B sí lo sea?

**42. El mismo perfil, ideal y viscoso** (Navier-Stokes). Perfil de Joukowski con h/b = 0,1 y k/b = 0,05, α = 4°, Navier-Stokes sin deslizamiento a Re ≈ 2500. Dejar que se asiente y comparar los puntos con las líneas de la gráfica de Cp. Repetir con Re = 1000 y con la pared con deslizamiento. La solución exacta es la del flujo ideal. La capa límite, gruesa a este Reynolds, cambia la forma efectiva del perfil y reduce la succión del extradós; el Cp no se recupera en el borde de fuga y aparece arrastre. Con la pared con deslizamiento los puntos se acercan mucho a la línea. Cl ideal 0,789. Navier-Stokes sin deslizamiento: 0,249 a Re ≈ 2500 y 0,271 a Re = 1000, con Cd de 0,086 y 0,129. Con deslizamiento a Re ≈ 2500: Cl = 0,728 y Cd = 0,015. A los Reynolds de un avión la capa límite es mucho más delgada, y a ángulos pequeños la teoría se acerca bastante más a los ensayos. Pregunta para el alumnado: ¿En qué parte del perfil se separan más las dos curvas? ¿Qué está ocurriendo allí?

**43. Del perfil al ala** (potencial). NACA 2412 a 6° con el solver potencial, «Ala finita (3D)» y planta elíptica. Anotar C_L, C_D,i y la pendiente a con AR = 4, 8 y 16. Comparar a con a₀/(1 + a₀/πeAR) y C_D,i con C_L²/(πeAR). Los torbellinos de punta inducen una corriente descendente w que gira el viento que ve cada sección: α_eff = α − α_i. Por eso el ala sustenta menos que el perfil y la sustentación, inclinada hacia atrás, da una resistencia que existe incluso sin viscosidad. Al alargar el ala, los dos efectos bajan. a₀ = 6,93 1/rad. AR = 4: a = 4,47, C_L = 0,635, C_D,i = 0,0321. AR = 8: 5,43, 0,772 y 0,0237. AR = 16: 6,09, 0,866 y 0,0149. El perfil da c_l = 0,985. La línea sustentadora supone un ala recta, sin flecha y con AR por encima de 4. No incluye la pérdida. Pregunta para el alumnado: ¿Por qué los veleros tienen alas muy alargadas y un avión acrobático no?

**44. La forma del ala: estrechamiento y torsión** (potencial). NACA 2412 a 6° con el solver potencial y «Ala finita (3D)», AR = 8. Cambiar el estrechamiento λ de 1 a 0,2 y anotar e y la posición del máximo de c_l local. Después, con λ = 0,2, poner −4° de torsión en la punta. La carga más parecida a una elipse es la que menos resistencia inducida da: e es máxima cerca de λ = 0,4. Pero la sección con mayor c_l es la primera en entrar en pérdida: en el ala rectangular está en el centro y en la muy estrechada, cerca de la punta, donde están los alerones. La torsión negativa (washout) descarga la punta y lleva el máximo hacia la raíz. e = 0,943 con λ = 1; 0,989 con λ = 0,4; 0,978 con λ = 0,2. Máximo de c_l: en el centro con λ = 1, al 62 % de la semienvergadura con λ = 0,4 y al 80 % con λ = 0,2. Con −4° de torsión y λ = 0,2, al 29 %. El cálculo no predice la pérdida: solo indica qué sección llega antes a su c_l máximo. Pregunta para el alumnado: ¿Por qué conviene que la pérdida empiece en la raíz y no en la punta?

### Todos los casos, con su enlace

Las cuarenta y cuatro actividades tienen enlace que abre el simulador ya configurado. Sirven para repartir en clase un caso montado, para pegarlos en un guion de prácticas o para volver a uno concreto más adelante. Los de la 16 a la 20 llevan además el rectángulo del volumen de control ya colocado, y los de la 17 y la 18 abren directamente la pestaña del balance de energía.

| # | Actividad | Qué se monta | Caso |
|---|---|---|---|
| 01 | Dónde vale Bernoulli | Presión total y pérdidas | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=6&U=1&nu=-3.00&res=2&wall=no&fld=T&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx) |
| 02 | Bernoulli sobre una línea de corriente | Presión estática, dinámica y total, punto a punto | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=T&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.br&brs=20,145,20,95) |
| 03 | El efecto de la viscosidad | Dos condiciones en la pared, mismo perfil | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.dp.gp.fx) |
| 04 | Separación y entrada en pérdida | Capa límite y punto de separación | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=15&U=1&nu=-3.00&res=2&wall=no&fld=w&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.bc.cp2) |
| 05 | Topología del flujo | Puntos críticos y su recuento | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-2.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.fx.cp2) |
| 06 | Reynolds y pendiente de sustentación | Polar automática frente a la teoría | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=1&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.fx) |
| 07 | La polar sin fricción de pared | Pérdida y separación, a la vez | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=16&U=1&nu=-3.00&res=1&wall=slip&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.cp2.fx) |
| 08 | Kutta-Joukowski a prueba | Circulación y sustentación | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=slip&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.gc.fx) |
| 09 | De dónde sale la circulación | La condición de Kutta en acción | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-3.00&res=2&wall=slip&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.gc.fx.cp2) |
| 10 | El vórtice de arranque | Teorema de Kelvin y función de Wagner | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=i&mach=0.8&al=5&U=1&nu=-3.40&res=1&wall=slip&fld=w&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.25&sv=V&pk=l&k=ai) |
| 11 | Mach crítico | El primer punto sónico | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=e&mach=0.7&al=2&U=1&nu=-2.8&res=2&wall=slip&fld=M&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.gp.fx) |
| 12 | Ondas de choque | Régimen transónico | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=e&mach=0.8&al=1.25&U=1&nu=-2.8&res=2&wall=slip&fld=s&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.gp.fx) |
| 13 | Onda de proa del proyectil | Supersónico y ángulo de Mach | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=proj&naca=2412&solver=e&mach=2&al=0&U=1&nu=-2.8&res=2&wall=slip&fld=s&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.fx) |
| 14 | Arrastre de onda | Lo que cuesta cruzar el sónico | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=proj&naca=2412&solver=e&mach=0.6&al=0&U=1&nu=-2.8&res=2&wall=slip&fld=M&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.fx) |
| 15 | Choque oblicuo y teoría de Ackeret | Diagrama θ-β-M y arrastre de onda | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=2&al=4&U=1&nu=-2.8&res=2&wall=slip&fld=M&tp=2&td=6&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=pt.gp) |
| 16 | El balance de fuerzas, comprobado | Conservación de la cantidad de movimiento en un volumen de control | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.fx.vc&vcr=33.6,24.3,432.0,251.1) |
| 17 | Adónde va la energía | Balance de energía y disipación viscosa | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.fx.vc&vcr=33.6,24.3,432.0,251.1&vcv=a) |
| 18 | Compresión y expansión | Compresión, expansión y disipación en supersónico | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=2&al=4&U=1&nu=-2.8&res=2&wall=slip&fld=k&tp=2&td=6&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=pt.vc&vcr=33.6,24.3,432.0,251.1&vcv=a) |
| 19 | Influencia de la forma del volumen de control | Reparto de la sustentación en el balance | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.fx.vc&vcr=33.6,24.3,432.0,251.1) |
| 20 | Por qué el cilindro sale mejor | Cancelación numérica, demostrada | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-2.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.fx.vc&vcr=43.2,29.7,436.8,243.0) |
| 21 | La calle de vórtices de Kármán | Inestabilidad y frecuencia de desprendimiento | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-2.40&res=2&wall=no&fld=w&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.sd) |
| 22 | Semejanza dinámica | Del caso adimensional al caso real | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-3.40&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.fx) |
| 23 | Verificación numérica | ¿Está la solución convergida en malla? | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=e&mach=0.8&al=1.25&U=1&nu=-2.8&res=0&wall=slip&fld=s&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.gp.fx) |
| 24 | La sustentación ideal | Flujo potencial frente a viscoso | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=p&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=slip&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.fx) |
| 25 | La paradoja de d'Alembert | Por qué el flujo ideal no arrastra | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=p&mach=0.8&al=0&U=1&nu=-3.00&res=2&wall=slip&fld=q&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.cp2) |
| 26 | Kutta, de cerca | Qué fija la circulación | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=p&mach=0.8&al=10&U=1&nu=-3.00&res=2&wall=slip&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.fx.cp2.gc) |
| 27 | Una polar sin pérdida | El límite del modelo ideal | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=p&mach=0.8&al=14&U=1&nu=-3.00&res=2&wall=slip&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.fx) |
| 28 | Cuánto cuesta sustentar | Fuerza resultante y eficiencia L/D | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=4&U=1&nu=-3.40&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.fx.dp.fr) |
| 29 | El efecto Magnus | Circulación creada por el giro | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-2.40&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=1&k=sl.pt.fx.cp2) |
| 30 | El giro apaga la calle de Kármán | Giro y desprendimiento de torbellinos | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-2.40&res=2&wall=no&fld=w&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0.5&k=sl.fx.sd) |
| 31 | Remansos que se despegan | Topología del flujo potencial con giro | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=p&mach=0.8&al=0&U=1&nu=-3.00&res=2&wall=slip&fld=p&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=1.5&k=sl.pt.fx.cp2) |
| 32 | Cuánto cuesta girar | Potencia de giro y eficiencia | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-2.70&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=2.5&k=sl.pt.fx.cp2) |
| 33 | El empuje como flujo de cantidad de movimiento | Balance integral de cantidad de movimiento | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=disk&naca=2412&solver=e&mach=0.3&al=0&U=1&nu=-3.00&res=1&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=v&dm=h&dct=1&k=sl.pt.vc&vcr=57.6,29.4,249.6,240.6) |
| 34 | Bernoulli a cada lado del disco | Presión total y energía añadida | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=disk&naca=2412&solver=p&mach=0.3&al=0&U=1&nu=-3.00&res=3&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=T&dm=h&dct=1&k=sl.br&brs=38.4,115.8,38.4,19.8) |
| 35 | Mover mucho aire despacio | Teorema de Froude y rendimiento propulsivo | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=disk&naca=2412&solver=p&mach=0.3&al=0&U=1&nu=-3.00&res=2&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=u&dm=h&dct=0.5&k=sl.pt) |
| 36 | El límite de Betz | Potencia máxima que extrae una turbina | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=disk&naca=2412&solver=p&mach=0.3&al=0&U=1&nu=-3.00&res=2&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=v&dm=t&dct=0.89&k=sl.pt) |
| 37 | La estela, entre dos láminas de vorticidad | Láminas de vorticidad libres y Kutta-Joukowski | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=disk&naca=2412&solver=p&mach=0.3&al=0&U=1&nu=-3.00&res=3&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=w&dm=h&dct=1.5&k=sl) |
| 38 | Del modelo ideal al cálculo | Difusión numérica y límites de un modelo | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=disk&naca=2412&solver=e&mach=0.3&al=0&U=1&nu=-3.00&res=1&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=v&dm=t&dct=0.89&k=sl.pt) |
| 39 | Lejos del disco, la presión es la ambiente | Tubo de corriente y balances de clase | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=disk&naca=2412&solver=p&mach=0.3&al=0&U=1&nu=-3.00&res=2&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=u&dm=h&dct=1&k=sl.tc&zm=100&tci=55&tco=72) |
| 40 | Del círculo al perfil | Transformación de Joukowski | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=jouk&naca=2412&solver=p&mach=0.3&al=4&U=1&nu=-3.00&res=2&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=v&jh=0.1&jk=0.1&jg=1&jv=l&k=sl.pt.jc) |
| 41 | ¿Cuánto debe valer la circulación? | Condición de Kutta en los dos planos | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=jouk&naca=2412&solver=p&mach=0.3&al=8&U=1&nu=-3.00&res=2&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=v&jh=0.1&jk=0.1&jg=0&jv=p&k=sl.pt.jc) |
| 42 | El mismo perfil, ideal y viscoso | Lo que la teoría no incluye | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=jouk&naca=2412&solver=i&mach=0.3&al=4&U=1&nu=-3.40&res=2&wall=no&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=v&jh=0.1&jk=0.05&jg=1&jv=l&k=sl.pt.jc) |
| 43 | Del perfil al ala | Ángulo inducido y resistencia inducida | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=p&mach=0.3&al=6&U=1&nu=-3.00&res=2&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=v&alaS=s&alaP=e&alaA=5&k=sl.pt.ala) |
| 44 | La forma del ala: estrechamiento y torsión | Distribución de carga y eficiencia | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=p&mach=0.3&al=6&U=1&nu=-3.00&res=2&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=v&alaS=s&alaP=r&alaA=8&alaL=0.2&alaT=0&k=sl.pt.ala) |

Las actividades 22 y 23 no se apoyan en una configuración única: el enlace abre un punto de partida razonable, el cilindro al Reynolds más alto que alcanza la herramienta en un caso y el transónico en la malla más gruesa en el otro.

## Limitaciones que conviene advertir al alumnado

- El flujo es **bidimensional y laminar**, sin modelo de turbulencia. Los coeficientes no son comparables con datos de túnel a Reynolds altos.
- La **viscosidad numérica** no es despreciable con mallas gruesas, de modo que el Reynolds efectivo puede ser menor que el indicado.
- En modo compresible el **transitorio no es físico**, por el uso de paso de tiempo local.
- El **proyectil es 2D**, no un cuerpo de revolución.
- El **flujo potencial** no tiene viscosidad: no da arrastre ni pérdida, y la presión total es la misma en todo el dominio.
- Los valores que ofrece la herramienta son orientativos y de uso didáctico. En la [sección de validación](03-validacion.md) se detalla en qué casos concuerdan con la bibliografía y en cuáles no.

[← Modelos](01-modelo.md) · [Índice](../README.md) · [Siguiente: validación →](03-validacion.md)

---

*Documentación de AeroDidáctica, de A. Navas Montilla y P. Vallés Oliván, con licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). El código tiene licencia [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html). [Detalles](../README.md#licencia).*

# Modelos matemáticos y numéricos

[← Índice](../README.md) · [Siguiente: guía de uso →](02-uso.md)

La aplicación resuelve dos sistemas de ecuaciones distintos sobre la misma malla, a elección del usuario: las ecuaciones de Navier-Stokes incompresibles y las ecuaciones de Euler compresibles. Todo el cálculo se ejecuta en el navegador, en JavaScript de precisión doble y un solo hilo.

Las magnitudes son adimensionales. La longitud de referencia es la cuerda del perfil (c = 1) o, en el cilindro, su diámetro D. La densidad de referencia es ρ = 1 y, en el solver compresible, la velocidad del sonido aguas arriba es a∞ = 1.

## 1. La malla

Ambos solvers usan una malla estructurada de tipo O, formada por `ni` celdas alrededor del cuerpo y `nj` capas en dirección normal. Es una malla **conforme**: el contorno interior de la malla coincide exactamente con la superficie del cuerpo, nodo a nodo, sin fronteras inmersas ni celdas cortadas.

### Geometrías disponibles

**Perfil NACA de 4 dígitos** `MPXX`, con la distribución de espesor clásica

$$y_t = 5t\left(0{,}2969\sqrt{x} - 0{,}1260\,x - 0{,}3516\,x^2 + 0{,}2843\,x^3 - 0{,}1036\,x^4\right)$$

y la línea de curvatura en dos tramos,

$$y_c = \frac{m}{p^2}\left(2px - x^2\right) \;\; (x < p), \qquad y_c = \frac{m}{(1-p)^2}\left(1 - 2p + 2px - x^2\right) \;\; (x \ge p)$$

aplicada perpendicularmente a la línea media. Los puntos se distribuyen con ley de coseno, lo que concentra nodos en los bordes de ataque y de salida. El borde de salida se cierra (el término −0,1036 x⁴ en lugar del −0,1015 x⁴ original). El origen se sitúa a un cuarto de cuerda del borde de ataque.

**Placa plana** de espesor ajustable entre el 1 % y el 10 %, con los bordes redondeados mediante un filete de radio igual al semiespesor. El espesor nunca es exactamente nulo, porque la malla en O necesita un contorno interior de área no nula.

**Cilindro** de diámetro D ajustable. Las magnitudes adimensionales (Re, Cl, Cd) se definen con D.

**Proyectil** bidimensional: ojiva tangente, cuerpo cilíndrico y base plana con la esquina redondeada. La punta lleva un pequeño redondeo para evitar una singularidad geométrica. **No es un cuerpo de revolución**: es la sección longitudinal extruida, de modo que no debe compararse con datos de proyectiles reales.

### Generación

La malla se genera por avance frontal desde la superficie. Cada capa se obtiene desplazando la anterior en dirección normal una distancia que crece geométricamente,

$$\delta_j = \delta_0\, r^{\,j},$$

donde δ₀ es la altura de la primera celda (entre 0,003 y 0,01 cuerdas, según la resolución) y la razón r se ajusta por bisección para que la última capa alcance el radio exterior prescrito. Tras cada avance se aplica un suavizado laplaciano de la capa, con un número de pasadas que aumenta con la distancia a la pared; así la malla, muy ajustada al cuerpo cerca de la pared, se vuelve progresivamente circular en el campo lejano.

El radio exterior es de **10 cuerdas en el solver incompresible** y de **40 cuerdas en el compresible**, donde la influencia del contorno lejano resultó mucho mayor (véase la sección de validación). En Euler se añade además un 10 % de capas radiales.

### Resoluciones

| Nivel | ni × nj (NS) | ni × nj (Euler) | δ₀/c | Celdas (NS) |
|---|---|---|---|---|
| 1 | 64 × 30 | 64 × 33 | 0,010 | 1 920 |
| 2 | 96 × 38 | 96 × 42 | 0,007 | 3 648 |
| 3 | 128 × 46 | 128 × 51 | 0,005 | 5 888 |
| 4 | 160 × 54 | 160 × 59 | 0,004 | 8 640 |
| 5 | 192 × 62 | 192 × 68 | 0,003 | 11 904 |

Al cambiar de resolución, la solución existente se interpola a la malla nueva y el cálculo continúa.

### Métrica

Las incógnitas se almacenan en el **centro de cada celda** (disposición colocada). De cada cara se precalculan el vector de superficie **S** = (S_x, S_y), el vector **d** que une los dos centros de celda adyacentes y el coeficiente de difusión sobredifusivo

$$g = \frac{|\mathbf{S}|^2}{\mathbf{S}\cdot\mathbf{d}}, \qquad \boldsymbol{\tau} = \mathbf{S} - g\,\mathbf{d},$$

de modo que el flujo difusivo se descompone en una parte ortogonal implícita (proporcional a g) y una corrección explícita de no ortogonalidad (proporcional a **τ**), que es el tratamiento habitual en volúmenes finitos sobre mallas no ortogonales. El denominador **S**·**d** se acota por abajo para evitar divisiones por valores casi nulos en celdas muy oblicuas.

## 2. Solver incompresible

### Ecuaciones

$$\nabla\cdot\mathbf{u} = 0, \qquad \frac{\partial \mathbf{u}}{\partial t} + \nabla\cdot(\mathbf{u}\otimes\mathbf{u}) = -\nabla p + \nu\,\nabla^2\mathbf{u}$$

con densidad unidad, de modo que p es en realidad p/ρ. **No hay modelo de turbulencia**: lo que se resuelve es flujo laminar bidimensional. El número de Reynolds es Re = U∞·L/ν, con L la cuerda o el diámetro.

### Discretización temporal

Fórmula de diferenciación regresiva de segundo orden (BDF2) con paso fijo Δt = 0,01:

$$\frac{3\mathbf{u}^{n+1} - 4\mathbf{u}^{n} + \mathbf{u}^{n-1}}{2\Delta t} + \dots = 0$$

### Convección

Upwind de primer orden implícito más una **corrección diferida** que lo eleva a segundo orden:

$$\phi_f = \phi_{up} + \beta\,\nabla\phi_{up}\cdot(\mathbf{x}_f - \mathbf{x}_{up}), \qquad \beta = 0{,}9$$

El factor β = 0,9 deja un 10 % de upwind de primer orden como estabilización. Esto introduce una viscosidad numérica del orden de

$$\nu_{num} \sim (1-\beta)\,\frac{|u|\,h}{2},$$

que con la malla más gruesa es comparable a la viscosidad física mínima que permite el deslizador. La consecuencia práctica es que el número de Reynolds efectivo de la simulación puede ser menor que el que indica la interfaz; en la sección de validación se cuantifica su efecto sobre los resultados.

### Acoplamiento presión-velocidad

Método de paso fraccionado (proyección incremental) sobre malla colocada:

1. **Predicción**: se resuelve el sistema de momento con la presión del paso anterior, mediante 4 barridos de Gauss-Seidel. No se itera hasta convergencia; el error residual se absorbe en el avance temporal.
2. **Flujos de cara**: se interpolan con la corrección de **Rhie-Chow**, que resta el salto de presión entre centros menos su interpolación, evitando el modo de presión en tablero de ajedrez propio de las mallas colocadas.
3. **Proyección**: se resuelve la ecuación de Poisson para la corrección de presión,
   $$\nabla\cdot\left(\frac{2\Delta t}{3}\nabla p'\right) = \nabla\cdot\mathbf{u}^*,$$
   y se corrigen los flujos de cara y las velocidades en los centros.

El sistema de Poisson se resuelve con **gradiente conjugado precondicionado**, con un precondicionador de línea: una factorización tridiagonal exacta (algoritmo de Thomas) en la dirección radial, que es la de mayor relación de aspecto de la malla. Se limita a 60 iteraciones o a una reducción del residuo de cuatro órdenes de magnitud.

### Condiciones de contorno

**En la pared** hay dos opciones seleccionables:

*No deslizamiento*: u = v = 0, con el esfuerzo viscoso tratado implícitamente, y ∂p/∂n = 0. Es la condición física de un fluido viscoso.

*Deslizamiento*: impermeabilidad (u·n = 0) y **esfuerzo cortante nulo**. En una pared curva esto no equivale a anular la derivada normal de la velocidad tangencial, porque

$$\tau_{t n} = \mu\left(\frac{\partial u_t}{\partial n} - \kappa\,u_t\right) = 0 \;\Longrightarrow\; \frac{\partial u_t}{\partial n} = \kappa\,u_t,$$

con κ la curvatura local. El código incorpora ese término de curvatura, calculado cara a cara y anulado en aristas vivas como el borde de salida. En las fuerzas se incluye además el esfuerzo **normal** viscoso 2μ ∂u_n/∂n, que no se anula aunque la cortadura lo haga. Ambas correcciones se añadieron tras detectar en la validación del cilindro que su ausencia subestimaba el arrastre en un factor próximo a dos.

**En el contorno exterior** se distingue entre caras de entrada y de salida según el signo de U∞·n. En las de entrada se impone la velocidad incidente y gradiente de presión nulo; en las de salida, p = 0 y velocidad convectada con gradiente nulo.

### Fuerzas

Se integran la presión y el esfuerzo viscoso sobre las caras de la pared, y se proyectan sobre las direcciones perpendicular y paralela a la corriente incidente:

$$C_l = \frac{F_y\cos\alpha - F_x\sin\alpha}{\tfrac12\rho U_\infty^2 L}, \qquad C_d = \frac{F_x\cos\alpha + F_y\sin\alpha}{\tfrac12\rho U_\infty^2 L}$$

## 3. Solver compresible

### Ecuaciones

Ecuaciones de Euler en forma conservativa, con gas ideal y γ = 1,4:

$$\frac{\partial \mathbf{U}}{\partial t} + \nabla\cdot\mathbf{F}(\mathbf{U}) = 0, \qquad \mathbf{U} = (\rho,\ \rho u,\ \rho v,\ E)^T$$

No hay viscosidad física: toda la disipación es numérica. El estado aguas arriba es ρ∞ = 1, p∞ = 1/γ, de modo que a∞ = 1 y la velocidad incidente coincide numéricamente con el número de Mach.

### Discretización espacial

Volúmenes finitos con flujo numérico **HLL**,

$$\mathbf{F}_{HLL} = \frac{S_R\mathbf{F}_L - S_L\mathbf{F}_R + S_L S_R(\mathbf{U}_R - \mathbf{U}_L)}{S_R - S_L},$$

con las velocidades de onda estimadas como S_L = min(0, u_L − a_L, u_R − a_R) y S_R = max(0, u_L + a_L, u_R + a_R). HLL no resuelve la onda de contacto, lo que lo hace robusto frente a choques fuertes a costa de difundir algo más la estela y las capas de cortadura.

La reconstrucción es **MUSCL** sobre variables primitivas, con el limitador de van Albada

$$\psi(a,b) = \frac{ab\,(a+b)}{a^2+b^2} \;\; (ab>0), \qquad 0 \;\; (ab\le 0),$$

que da segundo orden en las zonas suaves y conserva la monotonía en los choques.

### Avance temporal

Runge-Kutta de dos etapas con **paso de tiempo local**, calculado celda a celda con un CFL de 0,9 a partir del radio espectral. Esto acelera mucho la convergencia al estado estacionario, pero significa que **el transitorio que se ve en pantalla no es físicamente temporal**: solo el estado final converge a la solución estacionaria. El simulador compresible no debe usarse para fenómenos no estacionarios como el buffet transónico.

### Condiciones de contorno

**Pared**: condición de deslizamiento exacta para flujo no viscoso, aplicada mediante la presión en la celda adyacente (solo contribución normal al flujo de cantidad de movimiento).

**Contorno exterior**: tratamiento característico basado en los invariantes de Riemann. En caras supersónicas se impone el estado aguas arriba o se extrapola el interior según el signo de la velocidad normal; en caras subsónicas se combinan los invariantes entrante y saliente y se reconstruye el estado de contorno conservando la entropía del lado correspondiente.

## 4. Diagnósticos derivados

- **Coeficiente de presión**: Cp = p / (½ρU∞²); en el solver compresible se usa la presión relativa al valor aguas arriba.
- **Vorticidad**: ω = ∂v/∂x − ∂u/∂y, reconstruida con el mismo operador de gradiente de volúmenes finitos.
- **Coeficiente de fricción** en la pared, y detección de los puntos de separación donde cambia de signo.
- **Puntos críticos del campo de velocidad**: en la pared, por cambio de signo de la velocidad tangencial en la primera capa de celdas, distinguiendo remanso de separación según el flujo diverja o converja; en el interior, por el **índice de Poincaré** de cada celda, calculado como el giro acumulado del vector velocidad a lo largo de su contorno. Un índice +1 corresponde a un vórtice y −1 a una silla; el signo se corrige con la orientación real de las celdas, que depende de la geometría.
- **Circulación**: integral de línea de la velocidad sobre una línea de malla a distancia ajustable, comparada con el teorema de Kutta-Joukowski, Cl = 2Γ/(U∞c).
- **Schlieren numérico**: módulo del gradiente de densidad, análogo a una visualización schlieren.
- **Trazador pasivo**: un escalar φ transportado por el flujo, que resuelve

$$\frac{\partial \phi}{\partial t} + \mathbf{u}\cdot\nabla\phi = 0$$

  con φ = 1 impuesto en las celdas que el usuario marca como focos de emisión, φ = 0 en el contorno de entrada y extrapolación en el de salida. Se discretiza con volúmenes finitos sobre los mismos flujos de cara que usa el solver, reconstrucción **MUSCL de segundo orden con limitador de van Albada** y avance explícito con subpasos ajustados al número de Courant local, acotando φ al intervalo [0, 1] en cada subpaso. No lleva difusividad física: toda la dispersión que se observa es numérica, lo que lo convierte en un indicador visual de la calidad de la malla. Esta ecuación solo se integra mientras el campo está seleccionado en pantalla; en cuanto se elige otro, φ se pone a cero y deja de calcularse.
- **Polar**: barrido automático de ángulo de ataque entre −4° y 20°, con un número fijo de pasos por punto y promediado de la última parte de la ventana. Como referencia se superpone la teoría de perfiles delgados, Cl = 2π(α − α₀), con la corrección de Prandtl-Glauert en régimen compresible subsónico.

## 5. Resumen de hipótesis

| | Incompresible | Compresible |
|---|---|---|
| Ecuaciones | Navier-Stokes | Euler |
| Dimensión | 2D | 2D |
| Turbulencia | ninguna (laminar) | no aplica |
| Viscosidad | física + numérica | solo numérica |
| Orden espacial | 2 (nominal) | 2 (nominal) |
| Orden temporal | 2 (BDF2) | 1 en tiempo físico (paso local) |
| Contorno exterior | 10 c | 40 c |

[← Índice](../README.md) · [Siguiente: guía de uso →](02-uso.md)

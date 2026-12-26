<a href="../README.md"><img src="img/aerodidactica-logo-compacto.svg" width="200"
     alt="AeroDidáctica"></a>

# Guía de uso

[← Modelos](01-modelo.md) · [Índice](../README.md) · [Siguiente: validación →](03-validacion.md)

## Puesta en marcha

La aplicación es una única página HTML sin dependencias: basta abrirla en un navegador moderno de escritorio. No necesita servidor, instalación ni conexión a internet, salvo para la tipografía, que se sustituye automáticamente si no está disponible.

Todo el cálculo ocurre en el equipo del usuario y en un solo hilo. En un portátil reciente, la malla más gruesa avanza con fluidez; las más finas reducen la velocidad de la animación. Conviene mantener la pestaña visible, porque los navegadores ralentizan las animaciones en segundo plano.

## Disposición de la pantalla

A la izquierda está la animación, con la barra de color y sus límites debajo, una línea de texto con los valores instantáneos y la fila de descargas. A la derecha, el panel de controles, encabezado por el logo, que abre esta documentación en una pestaña nueva. Debajo de la animación aparecen, cuando se activan, los paneles de las herramientas: capa límite, sonda y series temporales, arranque impulsivo, volumen de control y Bernoulli. En pantallas estrechas el panel de controles se coloca debajo.

![Disposición de la aplicación](img/captura-completa.png)

## Elegir el modelo

**Solver** selecciona entre tres modelos de flujo. Al cambiar de solver se regenera la malla y se reinicia el flujo, porque cambian tanto las ecuaciones como el tamaño del dominio.

- *Navier-Stokes incompresible*: flujo viscoso, para capa límite, separación, estelas y desprendimiento de vórtices. Se controla con la velocidad y la viscosidad, cuya relación da el número de Reynolds mostrado en pantalla.
- *Euler compresible*: flujo no viscoso, para régimen transónico y supersónico. Se controla con un único deslizador de número de Mach, entre 0,3 y 3.
- *Flujo potencial*: flujo irrotacional e incompresible, la aproximación clásica de la teoría de perfiles. No hay viscosidad ni, por tanto, condición de pared que elegir: el deslizador de viscosidad y el selector de pared desaparecen. Tampoco hay tiempo físico: el caso se resuelve de una vez, en menos de un segundo, y el campo que se ve es el definitivo. Las partículas siguen moviéndose porque se advectan sobre ese campo congelado, de modo que sus trayectorias son exactamente las líneas de corriente.

El tercer modelo existe sobre todo para **comparar**. El mismo perfil, el mismo ángulo y la misma malla en los tres solvers dan, para un NACA 2412 a 8°:

| modelo | Cl | Cd |
|---|---|---|
| Potencial | 1,220 | 0,002 |
| Navier-Stokes, Re = 1000, pared con deslizamiento | 0,997 | 0,047 |
| Navier-Stokes, Re = 1000, sin deslizamiento | 0,383 | 0,149 |
| Euler, M∞ = 0,5 | 1,376 | 0,024 |

Se lee de arriba abajo como un inventario de lo que va añadiendo cada física: el potencial da la sustentación «ideal» y arrastre nulo; quitar la hipótesis de irrotacionalidad pero no la pared libre cuesta un 18 % de sustentación; añadir la condición de no deslizamiento cuesta otro 62 %; y la compresibilidad a M∞ = 0,5 la aumenta un 13 %, cerca del factor de Prandtl-Glauert.

**Condición en la pared** (solo en Navier-Stokes; en los otros dos modelos la pared es siempre de deslizamiento) permite comparar no deslizamiento con deslizamiento, lo que equivale a activar o desactivar la capa límite sin cambiar nada más. Es una comparación muy directa para ver cuánto de lo que ocurre se debe a la viscosidad en la pared.

## Elegir la geometría

El desplegable **Geometría** ofrece cinco cuerpos, y debajo aparecen solo los controles del que esté seleccionado.

| Geometría | Controles propios | Notas |
|---|---|---|
| Perfil NACA | cuatro dígitos | curvatura de 0 a 6 %, con su máximo entre 0,2 y 0,8 cuerdas (segundo dígito de 2 a 8; 0 si el perfil es simétrico), y espesor del 4 al 40 %; un código fuera de rango se rechaza con un aviso |
| Placa plana | espesor, del 1 % al 10 % | bordes redondeados |
| Perfil en diamante | espesor, del 2 % al 15 % | doble cuña simétrica; pensado para el régimen supersónico |
| Cilindro | diámetro D, giro ΩR/U∞ | Re, Cl y Cd se definen con D; el ángulo de ataque y la polar se desactivan; el giro, a cero por defecto, se describe en [Cilindro giratorio](#cilindro-giratorio) |
| Proyectil | diámetro/longitud, longitud de la ojiva | sección 2D, no cuerpo de revolución |

Al cambiar de geometría se reinicia el flujo y se borra la polar.

## Controles del flujo

**Ángulo de ataque**, entre −10° y 25°, en pasos de 0,25°. Al moverlo, el campo existente se rota y el cálculo continúa, de modo que la respuesta es inmediata; conviene dejar pasar un tiempo antes de leer coeficientes.

**Velocidad U∞** (solo incompresible). Reescala el campo actual. Como Cl y Cd son coeficientes adimensionales, apenas cambian con la velocidad a viscosidad fija: lo que cambia es el número de Reynolds, tal como se explica en el apartado siguiente. Para ver el efecto dimensional, la línea de texto muestra también la sustentación y el arrastre con dimensiones.

**Viscosidad ν** (solo incompresible), en escala logarítmica. Junto con la velocidad fija el número de Reynolds.

**Mach M∞** (solo compresible), entre 0,3 y 3.

**Resolución de malla**, cinco niveles. Al cambiarla, la solución se interpola a la malla nueva.

### Cilindro giratorio

Con el cilindro aparece el control **Giro del cilindro ΩR/U∞**, entre −3 y 3 y a cero por defecto: la velocidad de la superficie dividida por la de la corriente. Positivo es giro horario, que con la corriente hacia la derecha empuja hacia arriba; negativo, antihorario. Una flecha sobre el cilindro indica el sentido. Lo que hace depende del modelo:

- **Navier-Stokes con no deslizamiento**: la pared arrastra el fluido, la viscosidad crea la circulación y aparece la sustentación por **efecto Magnus**. La línea de valores añade el **par sobre el eje**, C_M = M/(½ρU²D²), negativo cuando el fluido frena el giro, y la **potencia de giro**, C_P = −2α·C_M, adimensionalizada como el arrastre. Por encima de α ≈ 1,8–1,9 el giro apaga la calle de Kármán.
- **Flujo potencial**: el giro no puede crear circulación por sí mismo, así que se impone la de los libros, Γ = 2πR·ΩR, como si el fluido se arrastrara sin pérdidas. Da Cl = 2πα y los remansos en sen θ = −α/2, que se juntan a α = 2 y por encima se despegan del cilindro. Un aviso bajo el control lo recuerda.
- **Euler, o Navier-Stokes con deslizamiento**: sin viscosidad la pared no arrastra nada y la circulación sigue nula (teorema de Kelvin). El control se desactiva y lo explica.

Con el cilindro girando cambian algunas lecturas: la fricción de la gráfica de capa límite se mide respecto a la pared, pero Cf = 0 ya no marca la separación y la herramienta no la indica; y los puntos de remanso se despegan de la superficie, de modo que se detectan en el fluido, como sillas.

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
| Tiempo | `t_real = t* · c/U`, con `t*` el valor «t U/c» que muestra la pantalla (en el cilindro, `c` es el diámetro D) |
| Frecuencia de desprendimiento | `f = St · U/L`, con el St que calcula la sonda |
| Vorticidad | `ω_real = (ω_sim / U_sim) · U_real / c_real` |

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

La casilla **Escala de color fija** mantiene los límites de la barra constantes al cambiar la velocidad, de modo que el cambio de colores sea comparable entre casos.

Las demás casillas activan los elementos superpuestos:

- **Líneas de corriente** y **partículas**, que muestran la topología y el movimiento del flujo. Las partículas hacen visible que el fluido del extradós y el del intradós no llegan a la vez al borde de salida.
- **Presiones sobre el perfil**: flechas normales a la superficie, de longitud proporcional al valor absoluto de Cp. Las blancas, hacia fuera, son succión; las rojas, hacia dentro, sobrepresión.
- **Fuerza resultante (L, D, R)**: la suma de todas esas fuerzas de presión y rozamiento, dibujada como una flecha **R** con origen en el centro de presiones sobre la cuerda y descompuesta en la sustentación **L**, perpendicular a la corriente, y el arrastre **D**, paralelo a ella. Las tres se escalan con Cl y Cd, de modo que la inclinación de R muestra a simple vista la eficiencia L/D. Una línea discontinua marca la recta de acción de R, y un pequeño recuadro en la esquina inferior derecha da la eficiencia L/D. En el cilindro la flecha nace en el centro.
- **Gráfica Cp(x/c)** en la esquina superior derecha, con el extradós en rojo y el intradós en azul, según la convención aerodinámica de Cp negativo hacia arriba. En modo compresible se añade la línea discontinua de Cp\*, el valor sónico: los puntos por encima tienen flujo local supersónico.
- **Malla**, para ver el refinamiento real cerca de la pared.

El resto de casillas (capa límite, circulación, arranque impulsivo, puntos de remanso, sonda, volumen de control y Bernoulli) abren herramientas de medida, descritas en [Herramientas de análisis](#herramientas-de-análisis).

## Exportar figuras y datos

El botón **Guardar PNG**, en la esquina superior izquierda de la animación, descarga la imagen tal como se ve en ese momento, incluidas las superposiciones activas, y le añade debajo la barra de color con sus límites y una línea con las condiciones de la simulación. El resultado es autosuficiente para una transparencia o una memoria.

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

**Las últimas capas del modelo incompresible.** En el sector de salida, donde la estela viscosa atraviesa el contorno exterior, las tres últimas capas de celdas muestran valores anómalos: en un NACA 2412 a Re = 1000 el módulo de velocidad llega a 2,5 frente al valor unidad de la corriente libre. Son unas diez celdas de casi seis mil, todas a más de cinco cuerdas del perfil, y no es un fallo de la exportación ni del cálculo interior.

El motivo es la condición de salida, que impone presión nula y extrapola la velocidad desde el interior. No es una condición no reflexiva, de modo que cuando la estela la atraviesa aparece un ajuste local brusco. El modelo de Euler no lo sufre porque su contorno usa invariantes de Riemann: su última capa se mantiene entre 0,799 y 0,803 para una corriente de 0,8.

Eso no afecta a nada que se mida: los coeficientes se integran sobre la pared, el caudal neto a través de cualquier circunferencia se conserva dentro del 0,2 %, y la zona afectada queda muy fuera de lo que muestra la pantalla. En ParaView, un `Threshold` sobre `capa_radial` menor que el número de capas menos tres deja el 93,5 % del dominio y devuelve el módulo de velocidad a su rango físico. Conviene hacerlo antes de ajustar las escalas de color, porque si no esas pocas celdas se llevan todo el rango.

Bajo la animación, siete enlaces discretos descargan los datos en CSV:

| Enlace | Contenido |
|---|---|
| superficie (Cp, Cf) | `x_c`, `y_c`, `Cp`, `Cf` y la cara (extradós o intradós) |
| polar | `alpha_deg`, `Cl`, `Cd`, `Cm_c4` para cada punto calculado |
| capa límite | `y_c`, `ut_U` y la variable de semejanza `eta` del perfil seleccionado |
| series temporales | `t_U_c` (o `iteracion`), `Cl`, `Cd` y la señal de la sonda si está colocada |
| arranque | `t_U_c`, `s_2Ut_c`, `Cl`, `Cd`, las circulaciones cercana, lejana y de la estela, el `Cl` de Wagner ajustado y la distancia del vórtice de arranque |
| volumen de control | las integrales de cada lado y su suma, la fuerza del balance frente a la de la pared y todos los términos del balance de energía (ver [Volumen de control](#volumen-de-control)) |
| Bernoulli | el perfil a lo largo de cada línea de corriente: distancia, posición, velocidad, Cp, presión dinámica, presión total, vorticidad y, en Euler, Mach y presión total isentrópica |

Los puntos de remanso y el trazador no se exportan como datos, pero el botón **Guardar PNG** los incluye tal como se ven, con la leyenda y la barra de color.

La polar, la capa límite, las series y el arranque se activan cuando hay, respectivamente, una polar calculada, un punto de capa límite seleccionado, series acumuladas o un arranque en marcha. Los del volumen de control y Bernoulli avisan si la herramienta no está definida. Todos los ficheros empiezan con líneas de comentario precedidas de `#` que registran la geometría, el solver, el Reynolds o el Mach, el ángulo, la condición de pared, la malla y los coeficientes, de modo que un fichero suelto sigue siendo interpretable meses después.

El formato usa coma como separador y punto decimal, así que `pandas.read_csv("archivo.csv", comment="#")` lo lee directamente. En Excel conviene importarlo con el asistente de datos si la configuración regional usa la coma como separador decimal.

### Compartir un caso

El último enlace, **copiar enlace del caso**, no descarga nada: guarda toda la configuración actual en la dirección de la página y la copia al portapapeles. Quien abra ese enlace encuentra la geometría y sus parámetros, incluido el giro del cilindro, el solver, el ángulo, el Reynolds o el Mach, la malla, la pared, el campo de color, las casillas, el rectángulo del volumen de control con su pestaña y las líneas de Bernoulli tal como estaban, lo que permite repartir en clase un caso ya montado o volver a uno concreto más adelante.

El enlace funciona en la versión publicada en un servidor web y en el archivo abierto en local; dentro del visor de artefactos de Claude la dirección no conserva estos parámetros. El botón **Reiniciar configuración** vuelve siempre a los valores de fábrica del programa, no a los del enlace con el que se abrió la página: para recuperar ese caso basta con recargar.

## Herramientas de análisis

### Polar

El botón **Calcular polar** barre el ángulo de ataque de −4° a 20° en pasos de 2°, promediando cada punto. El desplegable permite ver Cl frente a α, Cd frente a α o Cl frente a Cd. En Cl-α se superpone la recta de la teoría de perfiles delgados.

El barrido se interrumpe si se cambia el perfil, el solver, el Reynolds, el Mach, la pared o la malla, y el botón **Reiniciar flujo** lo borra. En modo compresible cada punto necesita varios miles de iteraciones, de modo que el barrido completo puede llevar varios minutos; para una demostración en clase conviene usar la malla más gruesa o calcularla de antemano.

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

Es la herramienta más directa para discutir **topología del flujo**. En el cilindro a Re = 40 aparecen exactamente los seis puntos del caso de libro: remanso delantero, dos separaciones simétricas, los dos vórtices de la burbuja, la silla donde se cierra y el remanso trasero. En un perfil, pasar de deslizamiento a no deslizamiento hace surgir la separación del extradós y los vórtices de la estela, que antes no existían.

### Volumen de control

La casilla **Volumen de control** abre el análisis integral. Dos clics sobre la animación fijan dos esquinas opuestas de un rectángulo; mientras se mueve el ratón entre el primer clic y el segundo se ve el rectángulo provisional. Un tercer clic empieza uno nuevo. Los vértices quedan etiquetados **A** (abajo-izquierda), **B** (abajo-derecha), **C** (arriba-derecha) y **D** (arriba-izquierda), de modo que el contorno se recorre en sentido antihorario y la normal de cada lado apunta hacia fuera.

Sobre cada lado se dibujan los vectores de velocidad, en naranja donde el flujo sale del volumen y en amarillo donde entra, unidos por una línea blanca que es el perfil de velocidad de ese lado. Todos llevan contorno oscuro para que se lean sobre cualquier mapa de color, también sobre el schlieren en blanco y negro. En el lado de salida se aprecia de un vistazo el déficit de la estela.

![Análisis de volumen de control sobre un NACA 2412](img/volumen_control.png)

*Volumen de 2,3 × 1,3 cuerdas alejado del perfil. La sustentación deducida del balance coincide con la de pared en un 0,1 %.*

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

**Dónde colocar el rectángulo.** El tamaño importa, y no de forma monótona. Si los lados pasan pegados al perfil atraviesan la zona de gradientes fuertes y el balance se degrada mucho: con un volumen de 1,04 × 0,66 cuerdas el error llega al 27 % en el arrastre y al 30 % en la sustentación. A partir de 1,4 cuerdas de anchura la sustentación converge y el resultado deja de depender del tamaño. La herramienta muestra el **margen**, la distancia mínima entre el perfil y los lados, y avisa cuando baja de un cuarto de cuerda.

Con el volumen bien colocado, la sustentación coincide con el valor de pared dentro del 0,2 %. El arrastre conserva una diferencia del orden del 10 %, que baja a la mitad al refinar la malla. La razón es de cancelación: el arrastre es la diferencia entre el flujo de cantidad de movimiento y la fuerza de presión, dos términos de magnitud parecida y signo contrario, de modo que un error del 1 % en cada uno se convierte en un 10 % en la diferencia. La sustentación no sufre ese problema porque sus términos se suman en vez de cancelarse. Repitiendo el análisis sobre un cilindro a Re = 40, cuyo arrastre es diez veces mayor, esa cancelación desaparece y el balance acierta el Cd con un 1,8 % de diferencia.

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

∮ρe(V·n)ds = −∫p∇·v dV + ∫φᵥ dV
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

El rectángulo viaja en el enlace del caso dentro del parámetro `vcr`, con las dos esquinas en coordenadas del lienzo, así que un enunciado puede fijar también el volumen de control y todos los alumnos parten del mismo: [abrir un caso con el volumen ya definido](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.fx.vc&vcr=33.6,24.3,432.0,251.1). Las coordenadas son internas del lienzo y no de la pantalla, de modo que el rectángulo se restaura idéntico aunque la ventana tenga otro tamaño. El botón **volumen de control** de la fila de descargas guarda toda la tabla en CSV, con las filas de energía interna y entropía en Euler y, al final, todos los términos del balance de energía: compresión, expansión, disipación (con su reparto entre choques y esquema en Euler), flujo de entropía, corrección de masa y los dos residuos.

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

*Arriba, el NACA 0012 a 5° en t U/c = 0,66: el vórtice de arranque se separa del borde de salida y la circulación del cuerpo ya vale 0,112, exactamente la de la estela con signo contrario. Abajo, el panel en t U/c = 12: la sustentación sigue la curva de Wagner y la circulación total permanece nula.*

### Bernoulli a lo largo de una línea de corriente

La casilla **Bernoulli (clic en el flujo)** traza la línea de corriente que pasa por el punto pulsado, aguas arriba y aguas abajo, y analiza sobre ella la ecuación de Bernoulli. Un segundo clic añade otra línea para comparar; un tercero empieza de nuevo. Si el volumen de control también está activo, los clics van primero a él hasta que el rectángulo queda cerrado.

Sobre el flujo se dibujan las líneas, en blanco la primera y en magenta la segunda, con su extremo de aguas arriba (A), el de aguas abajo (B) y un círculo en el punto pulsado. Bajo la figura aparece un panel con:

- **Una gráfica a lo largo de la línea**, con la distancia recorrida desde A en el eje horizontal y tres curvas en coeficientes respecto a q∞ = ½ρ∞U∞²: la presión estática Cp, la dinámica ½ρV²/q∞ y su suma, la presión total Cp₀. Si Bernoulli se cumple, la presión total es horizontal y las otras dos se intercambian: es el equivalente en presiones de las líneas de energía y piezométrica de hidráulica. La segunda línea añade sus tres curvas en punteado, con los mismos colores.
- **Una tabla** con los valores en A, en el punto pulsado y en B, y la diferencia B − A.
- **Comprobaciones**: cómo termina cada extremo (borde de la vista, pared o punto de remanso), la pérdida de presión total entre A y B, la vorticidad máxima que encuentra la línea y, con dos líneas, la diferencia de presión total entre ellas.

Según el modelo:

- **Flujo potencial.** La presión total es la misma en todo el dominio. Lo que se aparte de ella es error numérico.
- **Navier-Stokes.** La presión total se conserva fuera de la capa límite y de la estela y cae al entrar en ellas. El campo «Presión total» muestra lo mismo en todo el dominio; esta herramienta lo cuantifica sobre una partícula.
- **Euler.** Se dibujan dos presiones totales. La incompresible, Cp + ½ρV²/q∞, deja de ser constante al crecer el Mach: en un punto de remanso el error es del orden de M²/4. La isentrópica, p₀ = p(1 + (γ−1)/2·M²)^(γ/(γ−1)), se da como p₀/p₀∞: se conserva salvo en los choques, donde cae en escalón. La tabla añade el Mach local.

Si la línea muere en un punto de remanso, el panel lo dice: allí la presión estática iguala a la total, que es el principio del tubo de Pitot. Entre líneas distintas Bernoulli solo vale si el flujo es irrotacional; la vorticidad máxima de cada línea y el teorema de Crocco (∇p₀ = ρV × ω) ayudan a discutirlo.

Bernoulli estacionario no vale si el campo cambia con el tiempo, porque falta el término ∂φ/∂t. La herramienta vigila la presión total media de la línea y avisa en rojo si varía: en la calle de Kármán, en el arranque impulsivo o mientras la solución no ha convergido.

Las semillas de las líneas viajan en el enlace del caso, en el parámetro `brs` (coordenadas de pantalla, como `vcr`). El botón **Bernoulli** de la fila de descargas guarda el perfil a lo largo de cada línea en CSV: distancia, posición en el sistema del cuerpo, velocidad, Cp, presión dinámica, presión total, vorticidad y, en Euler, Mach y presión total isentrópica.

![Herramienta de Bernoulli sobre el NACA 2412 a Re = 1000](img/bernoulli_ns_lineas.png)

![Panel de Bernoulli del mismo caso](img/bernoulli_ns.png)

*NACA 2412 a 8°, Re = 1000. La línea blanca pasa junto al intradós y entra en la estela: pierde un 56 % de la presión total. La magenta, por encima, la conserva ([abrir el caso](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=T&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.br&brs=20,145,20,95)).*

![Panel de Bernoulli en el diamante a M = 2](img/bernoulli_diamante.png)

*Diamante del 6 % a M = 2 y α = 4°, línea por debajo del perfil. La presión total isentrópica cae un 0,7 % en el choque del borde de ataque, como predice la teoría del choque oblicuo; la incompresible sube un 30 % sin que haya pérdida alguna ([abrir el caso](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=2&al=4&U=1&nu=-2.8&res=2&wall=slip&fld=k&tp=2&td=6&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.br&brs=20,150,20,120)).*

## Lectura de los valores

La línea bajo la animación muestra, en incompresible, el número de Reynolds, Cl, Cd, el arrastre y la sustentación con dimensiones y el tiempo adimensional transcurrido; en compresible, el Mach, Cl, Cd y el número de iteración; en flujo potencial, Cl, Cd, la circulación Γ (horaria) y el Cl que da Kutta-Joukowski con ella. En los tres, salvo en el cilindro, añade el coeficiente de momento respecto al cuarto de cuerda, Cm c/4, y la posición del centro de presiones, x_cp/c. Con el cilindro girando muestra ΩR/U∞ y, en Navier-Stokes, el par sobre el eje C_M y la potencia de giro C_P.

Los botones del final del panel gobiernan la sesión: **Reiniciar flujo** vuelve a empezar el cálculo con la configuración actual, **Reiniciar configuración** devuelve además todos los controles a sus valores iniciales y borra la polar, el punto de capa límite, la sonda y las series acumuladas, y **Pausar** detiene el avance sin perder nada.

Conviene esperar: en flujos estacionarios, a que los valores dejen de cambiar; en flujos con desprendimiento, a que las oscilaciones sean regulares, y leer entonces el valor medio y la amplitud. En modo compresible, el contador de iteraciones ayuda a juzgar si la solución ha convergido.

## Actividades sugeridas

Algunas secuencias que funcionan bien en docencia:

**Dónde vale Bernoulli.** Con el campo de presión total y pared sin deslizamiento, pedir al alumnado que señale dónde puede aplicarse Bernoulli entre dos puntos. El contraste entre el fondo blanco y la estela azul lo resuelve de un vistazo. En Euler subsónico, la estela azul que aparece pese a no haber viscosidad es error numérico, y sirve para hablar de ello.

**Bernoulli sobre una línea de corriente.** El mismo perfil a 8° y Re = 1000, con la casilla «Bernoulli» y dos clics a la izquierda del perfil: uno algo por debajo de él y otro bastante por encima. La línea alta rodea el perfil sin tocar la capa límite: en la gráfica, Cp y la presión dinámica se intercambian y su suma, la presión total, se mantiene. La baja roza el intradós y entra en la estela, y allí la presión total cae, 0,56 q∞, y no se recupera. Es la actividad anterior con números, sobre una partícula concreta. Para cerrar, dos variantes: cambiar a «Flujo potencial», donde las dos líneas conservan la presión total, y preguntar si se puede aplicar Bernoulli entre un punto de la línea alta y otro de la baja ([abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=T&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.br&brs=20,145,20,95)).

**Efecto de la viscosidad.** Con el mismo perfil y ángulo, alternar entre no deslizamiento y deslizamiento. Cl sube y Cd baja drásticamente; la diferencia es la contribución de la capa límite.

**Separación y pérdida.** Con no deslizamiento, activar la capa límite y subir el ángulo poco a poco, siguiendo cómo el punto de separación del extradós avanza hacia el borde de ataque. La casilla de puntos de remanso lo marca directamente sobre el perfil.

**Topología del flujo.** Con el cilindro a Re = 40 y los puntos de remanso activados, identificar los seis puntos críticos y razonar por qué el número de vórtices menos el de sillas vale lo que vale. Repetirlo a Re = 100 para ver cómo la topología deja de ser estacionaria.

**Reynolds y pendiente de sustentación.** Calcular la polar a Reynolds bajo y compararla con la recta 2πα. La distancia entre ambas mide cuánto pesa la viscosidad: a Re ≈ 10³ la pendiente es muy inferior a la teórica, y se acerca al aumentar Re.

**La polar sin fricción de pared.** Repetir la polar del NACA 2412 a Re = 1000, pero con pared de deslizamiento y con los puntos de remanso activados al mismo tiempo. Ocurren dos cosas a la vez. La curva se pega a la recta de perfil delgado en el tramo lineal: la pendiente sube a 5,62 por radián, el 89 % de 2π, frente a 2,93 (el 47 %) del caso con no deslizamiento. Y aun así aparece pérdida, y muy nítida: el Cl llega a 1,215 a 14° y cae hasta 0,876 a 20°. Los puntos naranjas marcan sobre el perfil dónde se separa el flujo, de modo que en la misma pantalla se ve la rotura de la curva y su causa.

![Polar con pared de deslizamiento y puntos de separación simultáneos](img/polar_deslizamiento.png)

*El perfil a 16°, ya pasada la pérdida: la curva rompe y los puntos naranjas marcan la separación.*

El resultado es contraintuitivo y merece discutirse en clase: sin fricción en la pared el perfil se comporta más como uno real a Reynolds alto que el propio caso viscoso a Re = 1000, donde la capa límite es tan gruesa que degrada la curva desde el primer grado y nunca llega a formarse un pico claro. Y la pregunta de fondo: si no hay fricción en la pared, ¿qué despega el flujo a 14°? El gradiente de presión adverso del extradós, que acaba invirtiendo el flujo aunque la pared no lo frene.

**Kutta-Joukowski a prueba.** Con pared de deslizamiento, un NACA 2412 a 8° y la casilla de circulación activada, medir Γ y comprobar el teorema. Como ρ = U∞ = c = 1, el enunciado L = ρ·U∞·Γ se lee directamente: la sustentación que indica la herramienta debe coincidir con Γ, y el coeficiente con Cl = 2Γ. En este caso salen Cl = 0,97 y L = 0,485, de modo que Γ debe valer 0,485. Después, mover el control de distancia del contorno: Γ no cambia mientras el contorno encierre el perfil, que es justamente lo que afirma el teorema de Kelvin. Repetirlo con no deslizamiento para ver cuánto se desvía la igualdad cuando la estela viscosa atraviesa el contorno.

**De dónde sale la circulación.** Partiendo de α = 0° y subiendo el ángulo poco a poco con la circulación activada, seguir cómo crece Γ y cómo el punto de remanso posterior se mantiene pegado al borde de fuga. Es la condición de Kutta en acción: el alumnado ve que la circulación no es un artificio de cálculo, sino lo que impone que el flujo abandone el perfil por el borde afilado.

**El vórtice de arranque.** NACA 0012 a 5° con pared de deslizamiento, campo de vorticidad y la casilla de arranque impulsivo. Al arrancar, el flujo rodea el borde de salida, se despega de él y deja atrás un remolino: el vórtice de arranque. El panel inferior cuenta el resto. La circulación del perfil crece desde cero y la de la estela crece igual con signo contrario, de modo que la total se mantiene en cero, que es el teorema de Kelvin a la vista. Y la sustentación no aparece de golpe: cuando el perfil ha recorrido una cuerda (s = 2) vale dos tercios de la final, y necesita unas seis cuerdas y media (s ≈ 13) para llegar al 90 %. Sigue la función de Wagner con diferencias del 1 al 2 % a partir de s = 2. La pregunta para el alumnado: si el aire empezó en reposo y sin rotación, ¿de dónde sale la circulación que sustenta? Para cerrar, repetirlo con no deslizamiento a Re = 1000: la sustentación sube por encima de la final y después cae, porque la capa límite que se va engrosando le resta curvatura efectiva al perfil, y Wagner deja de servir.

**Mach crítico.** En modo compresible, subir el Mach observando la gráfica de Cp hasta que la curva del extradós toque la línea Cp\*: ese es el Mach crítico del perfil a ese ángulo.

**Ondas de choque.** A M = 0,8 con NACA 0012 y α = 1,25° aparece el choque del extradós; por encima de M = 1 se forma la onda de proa, muy visible con el campo de schlieren numérico.

**Onda de proa del proyectil.** Con la geometría de proyectil, modo Euler y el campo de schlieren numérico, subir el Mach desde 1,2 hasta 3. La punta es redondeada, así que la onda de proa está siempre separada; conviene fijarse en cómo la distancia de separación se reduce y la onda se cierra sobre el cuerpo al aumentar M. Lejos del proyectil, las ondas débiles tienden al ángulo de Mach: midiendo su inclinación sobre la pantalla y comparándola con μ = arcsin(1/M∞) —30° a M = 2, 19,5° a M = 3— se obtiene una verificación cuantitativa inmediata.

**Arrastre de onda.** Con el mismo proyectil a α = 0°, anotar Cd a M = 0,6 y a M = 2: pasa de 0,062 a 0,233. No hay viscosidad en el modelo, de manera que ese aumento es arrastre de onda puro, la energía que se lleva el sistema de choques. Es un buen punto de partida para discutir por qué un proyectil o un avión supersónico necesitan mucha más potencia que su equivalente subsónico. Conviene advertir que el valor subsónico no es cero porque el culote es romo: el flujo no se cierra detrás y aparece arrastre de base, otra discusión interesante en sí misma.

**Choque oblicuo y teoría de Ackeret.** Perfil en diamante del 6 % a M = 2 y α = 4°, con el campo de Mach local. En el borde de ataque nacen dos choques oblicuos, más fuerte el del intradós, que desvía la corriente 7,4°, y en los hombros dos abanicos de expansión de Prandtl-Meyer; la gráfica de Cp muestra las cuatro caras como cuatro mesetas. El alumnado puede medir el ángulo del choque sobre la pantalla y compararlo con el diagrama θ-β-M: 36,6° según la teoría. Después, barrer α de 0° a 10°: el Cl crece linealmente como predice Ackeret, Cl = 4α/√(M² − 1), y el Cd, que es arrastre de onda puro, crece con α², con un mínimo en α = 0 que no es nulo porque el espesor ya cuesta 4(t/c)²/√(M² − 1). A α = 10° y M = 3 la teoría lineal ya se queda un 4 % corta en sustentación y un 6 % en arrastre, mientras la de choque-expansión sigue a la simulación al 0,3 %. La pregunta para el alumnado: ¿por qué el arrastre de onda de un perfil supersónico depende del cuadrado del espesor? Para cerrar, el caso límite: con el diamante del 12 % a M = 1,5 y α = 8°, el intradós desvía la corriente 14,8°, más que los 12,1° que admite un choque oblicuo a ese Mach, y el choque se desprende del borde de ataque ([abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=1.5&al=8&U=1&nu=-2.8&res=2&wall=slip&fld=s&tp=2&td=12&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=pt.gp)).

![Perfil en diamante a M = 2 y α = 4°](img/diamante_mach.png)

*Mach local alrededor del diamante del 6 % a M = 2 y α = 4°. Los choques del borde de ataque, más intenso el del intradós, y los abanicos de expansión de los hombros separan regiones de flujo uniforme, como en la teoría de choque-expansión.*

**El balance de fuerzas, comprobado.** Con un NACA 2412 a 8° y Re = 1000, activar el volumen de control y dibujar un rectángulo amplio que encierre el perfil con holgura, de unas dos cuerdas de ancho. La herramienta ofrece entonces tres caminos independientes hacia la sustentación: integrar la presión y la fricción sobre la pared, aplicar el balance integral sobre el contorno, y Kutta-Joukowski a partir de la circulación. Los tres coinciden dentro del 2 %. La tabla es la primera pestaña del panel, «Flujos, fuerzas y potencias»; sus filas de energía y potencia, marcadas con color, alimentan las dos actividades siguientes. Conviene recorrerla término a término y preguntar de dónde sale cada número: qué lado aporta el flujo de masa que entra, cuál lo devuelve, por qué la suma de la fila de masa debe anularse y qué significaría que no lo hiciera. Es una de las pocas ocasiones en que el alumnado ve que el principio de conservación de la cantidad de movimiento que ha estudiado en pizarra da el mismo número que la fuerza sobre el cuerpo.

**Adónde va la energía.** Con el mismo caso y el mismo volumen, abrir la pestaña «Balance de energía». Entra energía cinética por el flujo neto, 0,011, y sobre todo por la potencia de presión, 0,057: el aire se frena contra el perfil y la presión trabaja sobre él. Como el fluido es incompresible, p∇·v vale cero, y la única vía de la energía cinética hacia la interna es la disipación viscosa, la flecha rosa, que siempre baja. La herramienta la calcula con los gradientes de la malla: 0,050, frente a 0,069 que según el balance pierde la energía cinética. La diferencia es la disipación numérica del esquema, y el alumnado puede comprobarlo moviendo el deslizador de malla: pasa del 45 % al 27 % y al 15 % de la pérdida. Dos preguntas para cerrar: por qué la disipación solo puede ir de cinética a interna, y adónde va el tercio de D·U∞ que no se disipa dentro del rectángulo. La respuesta a la segunda está en el lado derecho: sale como déficit de energía cinética de la estela, que se disiparía más abajo ([abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.fx.vc&vcr=33.6,24.3,432.0,251.1&vcv=a)).

**Compresión y expansión.** Diamante del 6 % en Euler a M = 2 y α = 4°, con el campo «Compresión y expansión p∇·v» y el mismo volumen. El campo pinta de azul donde el gas se comprime y cede energía cinética a la interna, en los choques de los bordes de ataque y de salida, y de rojo donde se expande y la devuelve, en los abanicos de los hombros. En la pestaña «Balance de energía» esas dos zonas son las dos flechas ámbar de sentido opuesto: compresión 0,469 y expansión 0,510, veinte veces la disipación, que vale 0,025 y sale en un 74 % de los choques. El diagrama de flujos lo deja aún más claro: la banda de expansión es la única que vuelve de la energía interna a la cinética. La idea que conviene fijar es que p∇·v es un intercambio **reversible**, en los dos sentidos y casi compensado, mientras que la disipación solo va en uno. Para el alumnado: si compresión y expansión casi se cancelan, ¿qué término obliga al perfil a gastar potencia? Un matiz que sale solo: dentro del volumen se disipa un tercio de D·U∞; el resto sale con las ondas por arriba y por abajo, y se disiparía lejos ([abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=2&al=4&U=1&nu=-2.8&res=2&wall=slip&fld=k&tp=2&td=6&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=pt.vc&vcr=33.6,24.3,432.0,251.1&vcv=a)).

**Influencia de la forma del volumen de control.** Con el mismo caso, el balance en el eje vertical da la sustentación como suma de dos términos: el flujo neto de cantidad de movimiento vertical a través de los lados y la integral de presión sobre ellos. Con un volumen de 2,3 × 1,3 cuerdas el reparto es 37 % y 63 %. Con uno ancho y bajo, de 2,6 × 0,6 cuerdas, cuyos lados superior e inferior pasan más cerca del perfil, la sustentación total no cambia —0,383 frente a 0,383— pero el reparto pasa a 14 % y 86 %. El reparto depende solo de dónde se colocan las fronteras; no dice nada sobre el origen físico de la sustentación. Para el alumnado: ¿cómo cambiará con un volumen alto y estrecho? Basta con dibujarlo y comprobarlo.

![El mismo caso con un volumen ancho y bajo](img/volumen_control_ancho.png)

*El mismo caso con un volumen de 2,6 × 0,6 cuerdas: la sustentación total no cambia, pero el flujo de cantidad de movimiento pasa de aportar el 37 % al 14 %.*

**Dónde falla el balance.** Partiendo del caso anterior, encoger el rectángulo hasta que los lados pasen casi rozando el perfil. Con 1,04 × 0,66 cuerdas el balance da Cl = 0,27 frente a 0,38, un error del 30 %. Los lados cruzan entonces la región de gradientes fuertes, donde la malla y el muestreo pierden precisión. Agrandándolo poco a poco se ve recuperar el valor correcto y estabilizarse. La lección es que un balance integral vale lo que valga la resolución de la frontera por donde se integra.

**Un volumen sin cuerpo dentro.** Dibujar el rectángulo en una zona limpia del flujo, fuera del perfil. Todas las sumas deben anularse: no hay fuerza porque no hay nada que la ejerza. Lo que quede es el error numérico, y sirve de calibración antes de creerse los números del caso anterior.

**Calle de vórtices.** Con el cilindro, no deslizamiento y Re = UD/ν por encima de unos 50, se desarrolla la calle de Kármán. Con el campo de trazador pasivo y dos o tres focos aguas arriba se ve cómo se enrolla, igual que con humo en un túnel. Con la sonda colocada en la estela, la gráfica de Cl da directamente el número de Strouhal; a Re = 100 sale St ≈ 0,16, frente al valor publicado de 0,164.

**Semejanza dinámica.** Plantear un caso real (un cable, un álabe, un modelo de túnel), calcular su Reynolds y montarlo en el simulador con el apartado de variables adimensionales. Si el Reynolds real supera unos pocos miles, la conclusión interesante es precisamente que este simulador no puede reproducirlo, y por qué.

**Verificación numérica.** Repetir cualquiera de los casos anteriores en varias resoluciones. Si los coeficientes siguen cambiando al refinar, la solución aún no está convergida en malla, lo que es una lección en sí misma.

### Con el modelo potencial

**La sustentación ideal.** NACA 2412 a 8°. Abrir el caso en «Flujo potencial», anotar Cl, y cambiar el solver a Navier-Stokes incompresible con Re = 1000 sin deslizamiento, sin tocar nada más. El flujo potencial da la sustentación que la teoría llama ideal: el aire rodea el perfil sin desprenderse y el Cl es el máximo que esa geometría puede dar. Al pasar a Navier-Stokes aparece la capa límite, el flujo se despega cerca del borde de fuga y la sustentación cae a menos de un tercio. La diferencia entre ambos números es, literalmente, el precio de la viscosidad.

**La paradoja de d'Alembert.** Cilindro en flujo potencial, campo de presión y gráfica Cp(x/c). Mover después el deslizador de malla por sus cinco posiciones. El campo de presión es perfectamente simétrico entre proa y popa: lo que empuja por delante lo devuelve por detrás, y el arrastre sale cero. No es una aproximación numérica afortunada, es el resultado exacto, y por eso al refinar la malla el Cd residual baja en vez de estabilizarse. Esta es la paradoja que desconcertó a la hidrodinámica durante siglo y medio.

**Kutta, de cerca.** NACA 0012 a 10° en potencial, con puntos de remanso y el contorno de circulación activados. El punto de remanso posterior está clavado exactamente en el borde de fuga, no en el intradós. Eso no sale de las ecuaciones: Laplace admite infinitas soluciones, una por cada valor de la circulación, y todas salvo una ponen una velocidad infinita en la esquina. La condición de Kutta elige la única que no lo hace, y al elegirla fija Γ y con él toda la sustentación.

**Una polar sin pérdida.** NACA 2412 en potencial. Pulsar «Calcular polar» y esperar unos ocho segundos: el barrido completo de −4° a 20°. La polar sale perfectamente recta hasta los 20°, paralela a la teoría de perfil delgado y un poco por encima de ella por el espesor del perfil. No hay pérdida, ni la habrá por mucho que se suba el ángulo: el modelo no tiene ningún mecanismo con el que producirla, porque la pérdida nace de la separación y la separación nace de la viscosidad.

### Fuerza resultante y eficiencia

**Cuánto cuesta sustentar.** NACA 2412 a 4°, Re ≈ 2500, el máximo de la herramienta, sin deslizamiento, con «Presiones sobre el perfil» y «Fuerza resultante» activadas. Anotar L/D cuando se estabilice, pasar después la pared a deslizamiento y, por último, el solver a flujo potencial. La flecha amarilla R es la suma de todas las flechas de presión y rozamiento. Nace en el centro de presiones y se descompone en L, perpendicular a la corriente, y D, paralela a ella. Sin deslizamiento, a un Reynolds tan bajo, la capa límite es gruesa: el arrastre llega a casi la mitad de la sustentación y R se inclina 23° hacia atrás (L/D = 2,3; Cl 0,200, Cd 0,086). Con deslizamiento la sustentación se triplica, el arrastre se divide por cinco y R queda casi vertical, a 1,4° (L/D = 40; Cl 0,636, Cd 0,016): así es un perfil eficiente. En potencial el arrastre desaparece y R es perpendicular a la corriente (Cl 0,742, Cd < 0,001). El centro de presiones pasa de 0,28 c a 0,34 c y 0,33 c. Un perfil real a Reynolds de vuelo alcanza eficiencias del orden de 100, más cerca del caso con deslizamiento que del viscoso de la herramienta. Pregunta para el alumnado: L/D es también el planeo, los metros que avanza un velero por cada metro que desciende; ¿cuánto avanzaría desde 1000 m con cada uno de los tres perfiles?

### Con el cilindro giratorio

**El efecto Magnus.** Cilindro a Re = 100 sin deslizamiento, giro ΩR/U∞ = 1, puntos de remanso activados. Por arriba la pared se mueve con la corriente y el fluido se acelera; por abajo va en contra y se frena. La estela se desvía hacia abajo y aparece una sustentación hacia arriba, Cl = 2,47 (2,49 en Kang et al., 1999). Pasar después el solver a flujo potencial: con la circulación de los libros, Γ = 2πR·ΩR, los remansos bajan por la superficie hasta sen θ = −1/2 y Cl = 2π = 6,28. La viscosidad aprovecha menos de la mitad de la circulación ideal, y además es la que la crea: el modelo potencial no sabe cuánta circulación produce el giro, se la imponemos. En Euler o con pared de deslizamiento el control de giro se desactiva, porque la pared no puede arrastrar el fluido. Pregunta para el alumnado: ¿hacia qué lado se curva un balón golpeado con efecto, y qué pasaría en un fluido sin viscosidad?

**El giro apaga la calle de Kármán.** Mismo cilindro, campo de vorticidad y sonda en la estela. Subir el giro de 0 a 2 en pasos de 0,5 y dejar que se asiente cada vez. Con poco giro la calle sigue, con casi la misma frecuencia (St 0,157–0,159), pero torcida y asimétrica. Hacia α ≈ 1,8 la oscilación de la sonda se va apagando, cada vez más despacio, y a α = 2 la estela es estacionaria. Kang et al. dan α = 1,8 para este Reynolds. De paso el arrastre baja de 1,32 a 0,51. Conviene avisar de que cerca del umbral la oscilación decae muy despacio: hay que esperar decenas de periodos.

**Remansos que se despegan.** Cilindro en flujo potencial, campo de presión y puntos de remanso. Subir el giro de 0 a 3. Los dos remansos bajan por la superficie siguiendo sen θ = −α/2 (medido −30,0° a α = 1, −48,6° a α = 1,5), se juntan en el punto más bajo a α = 2 y por encima se despegan del cilindro: queda una silla en el fluido, en r/R = (α + √(α² − 4))/2 (1,93 medido frente a 2,00 a α = 2,5), y un anillo de fluido que gira con el cilindro sin llegar nunca aguas abajo.

**Cuánto cuesta girar.** Cilindro a Re = 200 con giro 2,5 y la línea de valores a la vista: muestra el par que el fluido opone al giro, C_M, y la potencia para mantenerlo, C_P = −2α·C_M, adimensionalizada como el arrastre. Anotar Cl, Cd y C_P a α = 1, 2,5 y 3. Cl/Cd sube de 2,3 a 91, pero la eficiencia que cuenta, Cl/(Cd + C_P), solo de 2,0 a 5,4: la potencia de giro crece más deprisa que la sustentación. Pregunta para el alumnado: un barco con rotores Flettner aprovecha el viento para avanzar; ¿por qué le compensa gastar energía en hacer girar los cilindros?

### Todos los casos, con su enlace

Las treinta y dos actividades tienen enlace que abre el simulador ya configurado. Sirven para repartir en clase un caso montado, para pegarlos en un guion de prácticas o para volver a uno concreto más adelante. Los de la 16 a la 20 llevan además el rectángulo del volumen de control ya colocado, y los de la 17 y la 18 abren directamente la pestaña del balance de energía.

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

Las actividades 22 y 23 no se apoyan en una configuración única: el enlace abre un punto de partida razonable, el cilindro al Reynolds más alto que alcanza la herramienta en un caso y el transónico en la malla más gruesa en el otro.

## Limitaciones que conviene advertir al alumnado

- El flujo es **bidimensional y laminar**, sin modelo de turbulencia. Los coeficientes no son comparables con datos de túnel a Reynolds altos.
- La **viscosidad numérica** no es despreciable con mallas gruesas, de modo que el Reynolds efectivo puede ser menor que el indicado.
- En modo compresible el **transitorio no es físico**, por el uso de paso de tiempo local.
- El **proyectil es 2D**, no un cuerpo de revolución.
- El **flujo potencial** no tiene viscosidad: no da arrastre ni pérdida, y la presión total es la misma en todo el dominio.
- Los valores que ofrece la herramienta son orientativos y de uso didáctico. En la [sección de validación](03-validacion.md) se detalla en qué casos concuerdan con la bibliografía y en cuáles no.

[← Modelos](01-modelo.md) · [Índice](../README.md) · [Siguiente: validación →](03-validacion.md)

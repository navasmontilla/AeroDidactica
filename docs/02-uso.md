<a href="../README.md"><img src="img/aerodidactica-logo-compacto.svg" width="200"
     alt="AeroDidáctica"></a>

# Guía de uso

[← Modelos](01-modelo.md) · [Índice](../README.md) · [Siguiente: validación →](03-validacion.md)

## Puesta en marcha

La aplicación es una única página HTML sin dependencias: basta abrirla en un navegador moderno de escritorio. No necesita servidor, instalación ni conexión a internet, salvo para la tipografía, que se sustituye automáticamente si no está disponible.

Todo el cálculo ocurre en el equipo del usuario y en un solo hilo. En un portátil reciente, la malla más gruesa avanza con fluidez; las más finas reducen la velocidad de la animación. Conviene mantener la pestaña visible, porque los navegadores ralentizan las animaciones en segundo plano.

## Disposición de la pantalla

A la izquierda está la animación, con la barra de color y sus límites debajo, y una línea de texto con los valores instantáneos. A la derecha, el panel de controles. Debajo de la animación aparece, cuando se activa, el panel de capa límite. En pantallas estrechas el panel de controles se coloca debajo.

![Disposición de la aplicación](img/captura-completa.png)

## Elegir el modelo

**Solver** selecciona entre Navier-Stokes incompresible y Euler compresible. Al cambiar de solver se regenera la malla y se reinicia el flujo, porque cambian tanto las ecuaciones como el tamaño del dominio.

- *Navier-Stokes incompresible*: flujo viscoso, para capa límite, separación, estelas y desprendimiento de vórtices. Se controla con la velocidad y la viscosidad, cuya relación da el número de Reynolds mostrado en pantalla.
- *Euler compresible*: flujo no viscoso, para régimen transónico y supersónico. Se controla con un único deslizador de número de Mach, entre 0,3 y 2,5.

**Condición en la pared** (solo en Navier-Stokes) permite comparar no deslizamiento con deslizamiento, lo que equivale a activar o desactivar la capa límite sin cambiar nada más. Es una comparación muy directa para ver cuánto de lo que ocurre se debe a la viscosidad en la pared.

## Elegir la geometría

El desplegable **Geometría** ofrece cuatro cuerpos, y debajo aparecen solo los controles del que esté seleccionado.

| Geometría | Controles propios | Notas |
|---|---|---|
| Perfil NACA | cuatro dígitos | admite cualquier combinación; el espesor mínimo efectivo es del 4 % |
| Placa plana | espesor, del 1 % al 10 % | bordes redondeados |
| Cilindro | diámetro D | Re, Cl y Cd se definen con D; el ángulo de ataque y la polar se desactivan |
| Proyectil | diámetro/longitud, longitud de la ojiva | sección 2D, no cuerpo de revolución |

Al cambiar de geometría se reinicia el flujo y se borra la polar.

## Controles del flujo

**Ángulo de ataque**, entre −10° y 25°, en pasos de 0,25°. Al moverlo, el campo existente se rota y el cálculo continúa, de modo que la respuesta es inmediata; conviene dejar pasar un tiempo antes de leer coeficientes.

**Velocidad U∞** (solo incompresible). Reescala el campo actual. Como Cl y Cd son coeficientes adimensionales, apenas cambian con la velocidad a viscosidad fija: lo que cambia es el número de Reynolds, tal como se explica en el apartado siguiente. Para ver el efecto dimensional, la línea de texto muestra también la sustentación y el arrastre con dimensiones.

**Viscosidad ν** (solo incompresible), en escala logarítmica. Junto con la velocidad fija el número de Reynolds.

**Mach M∞** (solo compresible), entre 0,3 y 3.

**Resolución de malla**, cinco niveles. Al cambiarla, la solución se interpola a la malla nueva.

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
| Tiempo | `t_real = t* · c/U`, con `t*` el valor «t U/c» que muestra la pantalla |
| Frecuencia de desprendimiento | `f = St · U/L`, con el St que calcula la sonda |
| Vorticidad | `ω_real = (ω_sim / U_sim) · U_real / c_real` |

La opción **Presión** del campo de color muestra p/ρ, en unidades de velocidad al cuadrado; para pasarla a pascales hay que multiplicarla por `ρ_real·(U_real/U_sim)²`. En modo compresible esa misma opción muestra la presión relativa a p∞ en unidades donde p∞ = 1/γ, de modo que `p_real = p∞ · (1 + 1,4·p_sim)`.

### Dos detalles prácticos

Subir U∞ a viscosidad fija no es «ir más rápido» en sentido físico: es subir el Reynolds. El efecto visible es que la animación corre más deprisa, porque el paso de tiempo es fijo.

En el cilindro, cambiar D no cambia el tamaño del dominio, que siempre está a 10 unidades de radio. Con D = 0,2 el contorno exterior queda a 50 diámetros y con D = 0,6 a unos 17, de modo que un diámetro pequeño sufre menos efecto de bloqueo. Los casos de validación usaron D = 0,4.

## Visualización

**Campo de color** elige qué magnitud se pinta: módulo de la velocidad, coeficiente de presión, presión, presión total, vorticidad, componentes de la velocidad y, en modo compresible, Mach local y schlieren numérico.

Cuatro de esos campos merecen comentario aparte:

- **Trazador pasivo**: un escalar advectado por el flujo que se inyecta en los puntos que marques con el ratón, descrito en su propio [apartado](#trazador-pasivo). Es el único campo que añade cálculo, y solo mientras está seleccionado.

- **Presión total**: la pérdida de presión de remanso respecto a la corriente incidente, con el **blanco en cero**. En Navier-Stokes es (p + ½·ρ·V² − p₀∞) / (½·ρ·U∞²), con V el módulo de la velocidad, de modo que el blanco marca exactamente la región donde se conserva Bernoulli y el azul la capa límite y la estela, donde deja de valer. En Euler es el cociente de presiones de remanso isentrópicas, así que el azul aparece solo detrás de las ondas de choque. Es la forma más directa de mostrar en qué parte del flujo es lícito aplicar Bernoulli.

- **Mach local**: paleta divergente con el **blanco exactamente en M = 1**, lograda con una normalización de dos tramos que mantiene el punto sónico en el centro de la paleta aunque los extremos no sean simétricos. Lo subsónico sale en azules y lo supersónico en naranjas y rojos. Además se traza en negro la **línea sónica**, es decir la isolínea M = 1, de modo que la frontera de la zona supersónica se ve sin ambigüedad. La barra de color lleva una marca en esa posición.
- **Schlieren numérico**: escala de grises con el fondo en blanco y los gradientes fuertes en negro, como en las fotografías schlieren publicadas. La respuesta es no lineal, para que las ondas débiles se distingan sin que los choques saturen la imagen. Sobre este fondo claro, las líneas de corriente, las partículas y las flechas de succión pasan automáticamente a tonos oscuros.

La casilla **Escala de color fija** mantiene los límites de la barra constantes al cambiar la velocidad, de modo que el cambio de colores sea comparable entre casos.

Las demás casillas activan los elementos superpuestos:

- **Líneas de corriente** y **partículas**, que muestran la topología y el movimiento del flujo. Las partículas hacen visible que el fluido del extradós y el del intradós no llegan a la vez al borde de salida.
- **Presiones sobre el perfil**: flechas normales a la superficie, de longitud proporcional al valor absoluto de Cp. Las blancas, hacia fuera, son succión; las rojas, hacia dentro, sobrepresión.
- **Gráfica Cp(x/c)** en la esquina superior derecha, con el extradós en rojo y el intradós en azul, según la convención aerodinámica de Cp negativo hacia arriba. En modo compresible se añade la línea discontinua de Cp\*, el valor sónico: los puntos por encima tienen flujo local supersónico.
- **Malla**, para ver el refinamiento real cerca de la pared.

## Exportar figuras y datos

El botón **Guardar PNG**, en la esquina superior izquierda de la animación, descarga la imagen tal como se ve en ese momento, incluidas las superposiciones activas, y le añade debajo la barra de color con sus límites y una línea con las condiciones de la simulación. El resultado es autosuficiente para una transparencia o una memoria.

Bajo la animación, cuatro enlaces discretos descargan los datos en CSV:

| Enlace | Contenido |
|---|---|
| superficie (Cp, Cf) | `x_c`, `y_c`, `Cp`, `Cf` y la cara (extradós o intradós) |
| polar | `alpha_deg`, `Cl`, `Cd` para cada punto calculado |
| capa límite | `y_c`, `ut_U` y la variable de semejanza `eta` del perfil seleccionado |
| series temporales | `t_U_c` (o `iteracion`), `Cl`, `Cd` y la señal de la sonda si está colocada |

Los puntos de remanso y el trazador no se exportan como datos, pero el botón **Guardar PNG** los incluye tal como se ven, con la leyenda y la barra de color.

Los tres últimos se activan cuando hay, respectivamente, una polar calculada, un punto de capa límite seleccionado o series acumuladas. Todos los ficheros empiezan con líneas de comentario precedidas de `#` que registran la geometría, el solver, el Reynolds o el Mach, el ángulo, la condición de pared, la malla y los coeficientes, de modo que un fichero suelto sigue siendo interpretable meses después.

El formato usa coma como separador y punto decimal, así que `pandas.read_csv("archivo.csv", comment="#")` lo lee directamente. En Excel conviene importarlo con el asistente de datos si la configuración regional usa la coma como separador decimal.

### Compartir un caso

Un quinto enlace, **copiar enlace del caso**, no descarga nada: guarda toda la configuración actual en la dirección de la página y la copia al portapapeles. Quien abra ese enlace encuentra la geometría, el solver, el ángulo, el Reynolds o el Mach, la malla, la pared, el campo de color y las casillas tal como estaban, lo que permite repartir en clase un caso ya montado o volver a uno concreto más adelante.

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

Los de pared se obtienen del cambio de signo de la velocidad tangencial en la primera capa de celdas, interpolando la posición, y se distinguen entre remanso y separación según el flujo diverja o converja. Los del interior del fluido se obtienen del **índice de Poincaré** de cada celda: se recorre el contorno sumando el giro del vector velocidad, y un giro total de ±360° indica que hay un punto crítico dentro, con el signo diciendo si es un vórtice o una silla.

**Paso a paso**

1. Marca la casilla **Puntos de remanso**. No hace falta hacer clic en ninguna parte: la búsqueda es automática y se repite en cada fotograma.
2. Espera a que el flujo se estabilice. Con el cálculo recién arrancado aparecen y desaparecen puntos que no significan nada.
3. Lee la leyenda del borde inferior, que dice cuántos hay de cada tipo, y localízalos por color sobre la animación.
4. Para interpretarlos, activa también las líneas de corriente: los vórtices quedan en el centro de las espirales y las sillas donde dos líneas de corriente se cruzan.

El método es robusto, pero conviene tenerlo presente: en flujos con desprendimiento los puntos se mueven y aparecen o desaparecen continuamente, porque la topología del flujo cambia con el tiempo; y los puntos muy débiles pueden no detectarse, ya que se exige que la velocidad sea pequeña en la celda.

Es la herramienta más directa para discutir **topología del flujo**. En el cilindro a Re = 40 aparecen exactamente los seis puntos del caso de libro: remanso delantero, dos separaciones simétricas, los dos vórtices de la burbuja, la silla donde se cierra y el remanso trasero. En un perfil, pasar de deslizamiento a no deslizamiento hace surgir la separación del extradós y los vórtices de la estela, que antes no existían.

### Circulación

Dibuja un contorno cerrado sobre una línea de malla, a distancia ajustable, y muestra la circulación Γ junto a dos valores de Cl: el que predice Kutta-Joukowski, Cl = 2Γ/(U∞c), y el que se obtiene integrando las fuerzas en la pared. Nótese que Γ es numéricamente la mitad del Cl cuando U∞ = 1 y c = 1, por el factor ½ de la presión dinámica.

La diferencia entre ambos Cl no es un error del programa: Kutta-Joukowski es un teorema de flujo potencial estacionario, y las discrepancias por viscosidad, por la estela que cruza el contorno, por falta de estacionariedad o por error numérico son precisamente el objeto de discusión.

## Lectura de los valores

La línea bajo la animación muestra, en incompresible, el número de Reynolds, Cl, Cd, el arrastre y la sustentación con dimensiones y el tiempo adimensional transcurrido; en compresible, el Mach, Cl, Cd y el número de iteración.

Los botones del final del panel gobiernan la sesión: **Reiniciar flujo** vuelve a empezar el cálculo con la configuración actual, **Reiniciar configuración** devuelve además todos los controles a sus valores iniciales y borra la polar, el punto de capa límite, la sonda y las series acumuladas, y **Pausar** detiene el avance sin perder nada.

Conviene esperar: en flujos estacionarios, a que los valores dejen de cambiar; en flujos con desprendimiento, a que las oscilaciones sean regulares, y leer entonces el valor medio y la amplitud. En modo compresible, el contador de iteraciones ayuda a juzgar si la solución ha convergido.

## Actividades sugeridas

Algunas secuencias que funcionan bien en docencia:

**Dónde vale Bernoulli.** Con el campo de presión total y pared sin deslizamiento, pedir al alumnado que señale dónde puede aplicarse Bernoulli entre dos puntos. El contraste entre el fondo blanco y la estela azul lo resuelve de un vistazo. En Euler subsónico, la estela azul que aparece pese a no haber viscosidad es error numérico, y sirve para hablar de ello.

**Efecto de la viscosidad.** Con el mismo perfil y ángulo, alternar entre no deslizamiento y deslizamiento. Cl sube y Cd baja drásticamente; la diferencia es la contribución de la capa límite.

**Separación y pérdida.** Con no deslizamiento, activar la capa límite y subir el ángulo poco a poco, siguiendo cómo el punto de separación del extradós avanza hacia el borde de ataque. La casilla de puntos de remanso lo marca directamente sobre el perfil.

**Topología del flujo.** Con el cilindro a Re = 40 y los puntos de remanso activados, identificar los seis puntos críticos y razonar por qué el número de vórtices menos el de sillas vale lo que vale. Repetirlo a Re = 100 para ver cómo la topología deja de ser estacionaria.

**Reynolds y pendiente de sustentación.** Calcular la polar a Reynolds bajo y compararla con la recta 2πα. La distancia entre ambas mide cuánto pesa la viscosidad: a Re ≈ 10³ la pendiente es muy inferior a la teórica, y se acerca al aumentar Re.

**Kutta-Joukowski a prueba.** Con pared de deslizamiento, un NACA 2412 a 8° y la casilla de circulación activada, medir Γ y comprobar el teorema. Como ρ = U∞ = c = 1, el enunciado L = ρ·U∞·Γ se lee directamente: la sustentación que indica la herramienta debe coincidir con Γ, y el coeficiente con Cl = 2Γ. En este caso salen Cl = 0,97 y L = 0,485, de modo que Γ debe valer 0,485. Después, mover el control de distancia del contorno: Γ no cambia mientras el contorno encierre el perfil, que es justamente lo que afirma el teorema de Kelvin. Repetirlo con no deslizamiento para ver cuánto se desvía la igualdad cuando la estela viscosa atraviesa el contorno.

**De dónde sale la circulación.** Partiendo de α = 0° y subiendo el ángulo poco a poco con la circulación activada, seguir cómo crece Γ y cómo el punto de remanso posterior se mantiene pegado al borde de fuga. Es la condición de Kutta en acción: el alumnado ve que la circulación no es un artificio de cálculo, sino lo que impone que el flujo abandone el perfil por el borde afilado.

**Mach crítico.** En modo compresible, subir el Mach observando la gráfica de Cp hasta que la curva del extradós toque la línea Cp\*: ese es el Mach crítico del perfil a ese ángulo.

**Ondas de choque.** A M = 0,8 con NACA 0012 y α = 1,25° aparece el choque del extradós; por encima de M = 1 se forma la onda de proa, muy visible con el campo de schlieren numérico.

**Onda de proa del proyectil.** Con la geometría de proyectil, modo Euler y el campo de schlieren numérico, subir el Mach desde 1,2 hasta 3. La punta es redondeada, así que la onda de proa está siempre separada; conviene fijarse en cómo la distancia de separación se reduce y la onda se cierra sobre el cuerpo al aumentar M. Lejos del proyectil, las ondas débiles tienden al ángulo de Mach: midiendo su inclinación sobre la pantalla y comparándola con μ = arcsin(1/M∞) —30° a M = 2, 19,5° a M = 3— se obtiene una verificación cuantitativa inmediata.

**Arrastre de onda.** Con el mismo proyectil a α = 0°, anotar Cd a M = 0,6 y a M = 2: pasa de 0,097 a 0,238. No hay viscosidad en el modelo, de manera que ese aumento es arrastre de onda puro, la energía que se lleva el sistema de choques. Es un buen punto de partida para discutir por qué un proyectil o un avión supersónico necesitan mucha más potencia que su equivalente subsónico. Conviene advertir que el valor subsónico no es cero porque el culote es romo: el flujo no se cierra detrás y aparece arrastre de base, otra discusión interesante en sí misma.

**Calle de vórtices.** Con el cilindro, no deslizamiento y Re = UD/ν por encima de unos 50, se desarrolla la calle de Kármán. Con el campo de trazador pasivo y dos o tres focos aguas arriba se ve cómo se enrolla, igual que con humo en un túnel. Con la sonda colocada en la estela, la gráfica de Cl da directamente el número de Strouhal; a Re = 100 sale St ≈ 0,16, frente al valor publicado de 0,164.

**Semejanza dinámica.** Plantear un caso real (un cable, un álabe, un modelo de túnel), calcular su Reynolds y montarlo en el simulador con el apartado de variables adimensionales. Si el Reynolds real supera unos pocos miles, la conclusión interesante es precisamente que este simulador no puede reproducirlo, y por qué.

**Verificación numérica.** Repetir cualquiera de los casos anteriores en varias resoluciones. Si los coeficientes siguen cambiando al refinar, la solución aún no está convergida en malla, lo que es una lección en sí misma.

## Limitaciones que conviene advertir al alumnado

- El flujo es **bidimensional y laminar**, sin modelo de turbulencia. Los coeficientes no son comparables con datos de túnel a Reynolds altos.
- La **viscosidad numérica** no es despreciable con mallas gruesas, de modo que el Reynolds efectivo puede ser menor que el indicado.
- En modo compresible el **transitorio no es físico**, por el uso de paso de tiempo local.
- El **proyectil es 2D**, no un cuerpo de revolución.
- Los valores que ofrece la herramienta son orientativos y de uso didáctico. En la [sección de validación](03-validacion.md) se detalla en qué casos concuerdan con la bibliografía y en cuáles no.

[← Modelos](01-modelo.md) · [Índice](../README.md) · [Siguiente: validación →](03-validacion.md)

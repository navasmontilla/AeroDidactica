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

**Ángulo de ataque**, entre −10° y 25°. Al moverlo, el campo existente se rota y el cálculo continúa, de modo que la respuesta es inmediata; conviene dejar pasar un tiempo antes de leer coeficientes.

**Velocidad U∞** (solo incompresible). Reescala el campo actual. Como Cl y Cd son coeficientes adimensionales, apenas cambian con la velocidad a viscosidad fija: lo que cambia es el número de Reynolds. Para ver el efecto dimensional, la línea de texto muestra también la sustentación y el arrastre con dimensiones.

**Viscosidad ν** (solo incompresible), en escala logarítmica. Junto con la velocidad fija el número de Reynolds.

**Mach M∞** (solo compresible).

**Resolución de malla**, cinco niveles. Al cambiarla, la solución se interpola a la malla nueva.

## Visualización

**Campo de color** elige qué magnitud se pinta: módulo de la velocidad, coeficiente de presión, presión con dimensiones, vorticidad, componentes de la velocidad y, en modo compresible, Mach local y schlieren numérico. La casilla **Escala de color fija** mantiene los límites de la barra constantes al cambiar la velocidad, de modo que el cambio de colores sea comparable.

Las demás casillas activan los elementos superpuestos:

- **Líneas de corriente** y **partículas**, que muestran la topología y el movimiento del flujo. Las partículas hacen visible que el fluido del extradós y el del intradós no llegan a la vez al borde de salida.
- **Presiones sobre el perfil**: flechas normales a la superficie, de longitud proporcional a |Cp|. Las blancas, hacia fuera, son succión; las rojas, hacia dentro, sobrepresión.
- **Gráfica Cp(x/c)** en la esquina superior derecha, con el extradós en rojo y el intradós en azul, según la convención aerodinámica de Cp negativo hacia arriba. En modo compresible se añade la línea discontinua de Cp\*, el valor sónico: los puntos por encima tienen flujo local supersónico.
- **Malla**, para ver el refinamiento real cerca de la pared.

## Herramientas de análisis

### Polar

El botón **Calcular polar** barre el ángulo de ataque de −4° a 20° en pasos de 2°, promediando cada punto. El desplegable permite ver Cl frente a α, Cd frente a α o Cl frente a Cd. En Cl-α se superpone la recta de la teoría de perfiles delgados.

El barrido se interrumpe si se cambia el perfil, el solver, el Reynolds, el Mach, la pared o la malla, y el botón **Reiniciar flujo** lo borra. En modo compresible cada punto necesita varios miles de iteraciones, de modo que el barrido completo puede llevar varios minutos; para una demostración en clase conviene usar la malla más gruesa o calcularla de antemano.

### Capa límite

Al activar la casilla y hacer clic sobre el perfil aparece, bajo la animación, el perfil de velocidad tangencial en la normal del punto elegido y, a su lado, el coeficiente de fricción a lo largo del extradós y el intradós, con los puntos de separación marcados. Requiere Navier-Stokes con no deslizamiento.

### Circulación

Dibuja un contorno cerrado sobre una línea de malla, a distancia ajustable, y muestra la circulación Γ junto a dos valores de Cl: el que predice Kutta-Joukowski, Cl = 2Γ/(U∞c), y el que se obtiene integrando las fuerzas en la pared. Nótese que Γ es numéricamente la mitad del Cl cuando U∞ = 1 y c = 1, por el factor ½ de la presión dinámica.

La diferencia entre ambos Cl no es un error del programa: Kutta-Joukowski es un teorema de flujo potencial estacionario, y las discrepancias por viscosidad, por la estela que cruza el contorno, por falta de estacionariedad o por error numérico son precisamente el objeto de discusión.

## Lectura de los valores

La línea bajo la animación muestra, en incompresible, el número de Reynolds, Cl, Cd, el arrastre y la sustentación con dimensiones y el tiempo adimensional transcurrido; en compresible, el Mach, Cl, Cd y el número de iteración.

Conviene esperar: en flujos estacionarios, a que los valores dejen de cambiar; en flujos con desprendimiento, a que las oscilaciones sean regulares, y leer entonces el valor medio y la amplitud. En modo compresible, el contador de iteraciones ayuda a juzgar si la solución ha convergido.

## Actividades sugeridas

Algunas secuencias que funcionan bien en docencia:

**Efecto de la viscosidad.** Con el mismo perfil y ángulo, alternar entre no deslizamiento y deslizamiento. Cl sube y Cd baja drásticamente; la diferencia es la contribución de la capa límite.

**Separación y pérdida.** Con no deslizamiento, activar la capa límite y subir el ángulo poco a poco, siguiendo cómo el punto de separación del extradós avanza hacia el borde de ataque.

**Reynolds y pendiente de sustentación.** Calcular la polar a Reynolds bajo y compararla con la recta 2πα. La distancia entre ambas mide cuánto pesa la viscosidad: a Re ≈ 10³ la pendiente es muy inferior a la teórica, y se acerca al aumentar Re.

**Mach crítico.** En modo compresible, subir el Mach observando la gráfica de Cp hasta que la curva del extradós toque la línea Cp\*: ese es el Mach crítico del perfil a ese ángulo.

**Ondas de choque.** A M = 0,8 con NACA 0012 y α = 1,25° aparece el choque del extradós; por encima de M = 1 se forma la onda de proa, muy visible con el campo de schlieren numérico.

**Calle de vórtices.** Con el cilindro, no deslizamiento y Re = UD/ν por encima de unos 50, se desarrolla la calle de Kármán; midiendo la frecuencia de oscilación de Cl se obtiene el número de Strouhal.

**Verificación numérica.** Repetir cualquiera de los casos anteriores en varias resoluciones. Si los coeficientes siguen cambiando al refinar, la solución aún no está convergida en malla, lo que es una lección en sí misma.

## Limitaciones que conviene advertir al alumnado

- El flujo es **bidimensional y laminar**, sin modelo de turbulencia. Los coeficientes no son comparables con datos de túnel a Reynolds altos.
- La **viscosidad numérica** no es despreciable con mallas gruesas, de modo que el Reynolds efectivo puede ser menor que el indicado.
- En modo compresible el **transitorio no es físico**, por el uso de paso de tiempo local.
- El **proyectil es 2D**, no un cuerpo de revolución.
- Los valores que ofrece la herramienta son orientativos y de uso didáctico. En la [sección de validación](03-validacion.md) se detalla en qué casos concuerdan con la bibliografía y en cuáles no.

[← Modelos](01-modelo.md) · [Índice](../README.md) · [Siguiente: validación →](03-validacion.md)

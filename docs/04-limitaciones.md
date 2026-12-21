<a href="../README.md"><img src="img/aerodidactica-logo-compacto.svg" width="200"
     alt="AeroDidáctica"></a>

# Limitaciones y trabajo futuro

[← Validación](03-validacion.md) · [Índice](../README.md)

Esta página reúne lo que la herramienta **no** modela, los errores conocidos y las mejoras pendientes. Su propósito es que quien la use en clase sepa dónde están los límites, y que quien quiera extenderla sepa por dónde empezar.

## 1. Limitaciones de los modelos de flujo

### Flujo potencial

Es el modelo más restrictivo de los tres y conviene que el alumnado sepa exactamente qué le falta:

- **No hay arrastre.** Ni de fricción ni de forma. El Cd que aparece en pantalla es error de discretización y tiende a cero al refinar la malla.
- **No hay capa límite ni separación**, y por tanto **no hay pérdida**: la polar es una recta sin límite. Las casillas de capa límite y de sonda se desactivan en este modo.
- **No hay estela ni desprendimiento de vórtices.** El flujo es simétrico detrás de un cuerpo romo.
- **No hay compresibilidad.** Para un caso subsónico puede corregirse a mano con el factor de Prandtl-Glauert; el simulador no lo aplica.
- **La circulación no la decide el flujo**, la impone la condición de Kutta. En las geometrías sin borde de fuga —cilindro y proyectil— se impone Γ = 0, de modo que no sustentan a ningún ángulo.
- **El borde de ataque de la placa plana a ángulo no nulo es singular**: el Cp tiene allí un pico que no converge al refinar, porque la solución exacta tiene velocidad infinita en una arista. No es un fallo del cálculo.
- **Las aristas de los hombros del perfil en diamante también son singulares** en flujo potencial: la velocidad exacta es infinita en una esquina convexa, y el arrastre residual es mayor que en los perfiles redondeados (Cd ≈ 0,026 a α = 4° con el diamante del 6 %). El diamante es un perfil para el modelo de Euler supersónico.


**Flujo bidimensional.** Todo el cálculo es 2D. Los perfiles se comportan como si tuvieran envergadura infinita, sin efectos de punta ni resistencia inducida. En el cilindro, las inestabilidades tridimensionales que aparecen en la realidad por encima de Re ≈ 190 no pueden reproducirse, de modo que los resultados a Reynolds mayores se desvían progresivamente de los experimentales.

**Sin modelo de turbulencia.** El solver incompresible resuelve flujo laminar. No hay transición ni turbulencia modelada, de modo que no puede reproducirse una capa límite turbulenta ni, por tanto, el comportamiento de un perfil a los Reynolds de vuelo (10⁶ y superiores). La consecuencia más visible es que la pendiente de la curva Cl-α queda muy por debajo del valor 2π de la teoría de perfiles delgados: a Re del orden de 10³ eso es física correcta, no un error, pero conviene explicarlo.

**Euler sin viscosidad.** El solver compresible no tiene capa límite, de modo que no reproduce la separación inducida por el choque ni el arrastre viscoso. El arrastre de onda sí es físico; el arrastre subsónico que aparece es espurio.

**Proyectil bidimensional.** La geometría de proyectil es una sección longitudinal, no un cuerpo de revolución. Los coeficientes y la forma de las ondas no son comparables con los de un proyectil real. La nariz roma genera además una capa de entropía numérica: a M = 2 la presión total a lo largo de la pared queda entre un 3 y un 6 % por debajo de la exacta según la malla (validación, sección 13), y donde el redondeo de la nariz alcanza el diámetro del cuerpo, hacia x/L ≈ 0,23, queda un codo geométrico que se ve como un pequeño salto en la presión.

**Fluido newtoniano, incompresible o gas ideal.** No hay efectos de gas real, cavitación, transferencia de calor ni fuerzas másicas.

## 2. Limitaciones numéricas

**Viscosidad numérica.** La convección usa un 10 % de upwind de primer orden como estabilización, lo que introduce una difusión artificial del orden de 0,1·u·h/2, con u el módulo de la velocidad y h el tamaño de celda. Con la malla más gruesa esto es comparable a la viscosidad física mínima que permite el deslizador, de modo que el número de Reynolds efectivo puede ser sensiblemente menor que el indicado. Pesa más en la estela, en las zonas de separación y donde el flujo atraviesa las celdas en oblicuo que en la capa límite, donde flujo y malla están alineados.

**Arrastre espurio en Euler subsónico.** Es la manifestación más clara del punto anterior. La paradoja de d'Alembert exige Cd = 0 y la simulación da valores apreciables, que disminuyen al refinar aproximadamente con el cuadrado del tamaño de celda. Los valores concretos están en la [página de validación](03-validacion.md). El balance de energía del volumen de control lo confirma: en el NACA 0012 a M = 0,5 la disipación numérica que mide dentro del volumen iguala la potencia de ese arrastre espurio (validación, sección 15).

**Convergencia parcial de la polar.** Cada punto del barrido usa un número fijo de pasos. En flujos con desprendimiento o a ángulos altos, ese tiempo puede no bastar para que la media sea representativa, y en modo compresible puede no alcanzarse el estado estacionario.

**Transitorio no físico en Euler.** El paso de tiempo local acelera la convergencia pero destruye la coherencia temporal. Solo el estado final tiene sentido; la animación intermedia no representa una evolución real.

**Dominio finito.** El contorno exterior está a 10 cuerdas en incompresible (30 con el arranque impulsivo activado) y a 40 en compresible, sin corrección de vórtice en el campo lejano; el modelo potencial, a 10 cuerdas, sí la incluye. La validación mostró que en Euler la influencia es grande: a M = 0,8 el Cl pasó de 0,288 a 0,344 al ampliar el dominio de 10 a 40 cuerdas. En incompresible el efecto no se ha cuantificado y podría ser una fuente de error apreciable.

**Resolución del choque.** La posición del choque detectada está cuantizada por el tamaño de celda, que en la zona del choque vale entre 0,022 y 0,015 cuerdas. Esa cuantización es del mismo orden que la dispersión observada entre mallas, de modo que la posición del choque del extradós no converge de forma monótona y solo puede darse con una incertidumbre de ese orden.

**Generador de malla.** El suavizado laplaciano puede producir celdas invertidas en mallas muy finas combinadas con primera celda muy pequeña. Se ha comprobado que **ninguna de las cinco resoluciones disponibles las genera** con los perfiles y geometrías probados, pero el margen no es infinito: una malla de 256 × 120 con δ₀ = 0,0025 sí las produce y diverge.

**Balance de energía del volumen de control.** Mezcla dos discretizaciones: los flujos se muestrean sobre los lados del rectángulo, a partir del campo interpolado en pantalla, y los términos de volumen se suman sobre las celdas de la malla cuyo centro cae dentro. Los bordes de los dos dominios no coinciden exactamente, y en Euler eso se nota porque compresión y expansión son dos términos grandes que casi se cancelan: los cierres quedan en torno al 2-3 % del mayor término, no en el cero de máquina. La disipación de Euler, deducida de la producción de entropía de cada celda, incluye la del esquema; el reparto entre choques y esquema depende de un sensor de compresión y es orientativo. El rectángulo tiene que quedar entero dentro del área dibujada: si algún lado sale del lienzo, las integrales de ese lado pierden sentido y el balance se rompe.

**Herramienta de Bernoulli.** La línea de corriente se integra sobre la imagen, con la resolución de la pantalla, de modo que hereda su error de interpolación: en un punto de remanso, donde la velocidad cae a cero, la presión total se queda a un 1 % del valor exacto. La línea se corta en el borde de la vista, así que A no está en el infinito aguas arriba; en Navier-Stokes la presión de referencia del dominio deja, además, una presión total de partida de 1,01 a 1,04 q∞ en lugar de 1. El aviso de flujo no estacionario es una comprobación sencilla entre fotogramas: con el caso en pausa no puede saltar.

**Precisión de la condición de deslizamiento.** El término de curvatura se anula en aristas vivas, como el borde de salida de un perfil, para evitar una curvatura infinita. En esa zona la condición es, por tanto, aproximada.

## 3. Errores corregidos durante el desarrollo

Se documentan porque explican diferencias con resultados obtenidos en versiones anteriores de la herramienta.

| Problema | Síntoma | Corrección |
|---|---|---|
| Paso de tiempo escalado como 1/U | el flujo se movía igual a cualquier velocidad | paso fijo |
| Escala de color dependiente de U | los colores apenas cambiaban | escala fija opcional |
| Contorno exterior a 10 c en Euler | Cl un 18 % bajo a M = 0,8 | ampliado a 40 c |
| Polar de Euler con 1200 iteraciones | puntos sin converger | 5000 iteraciones |
| Deslizamiento sin término de curvatura | Cd del cilindro aproximadamente la mitad del teórico | añadido el término `κ·u_t` |
| Fuerzas sin esfuerzo normal viscoso | mismo síntoma | añadido `2μ·∂u_n/∂n` |
| Punta del proyectil demasiado afilada | divergencia en Navier-Stokes | pequeño redondeo y límite en el deslizador |
| Balance de energía incompresible sin corregir el cierre de masa | residuo del 25 % en flujo potencial | se descuenta el término p₀·Σṁ |
| Puntas de flecha invertidas en el diagrama de flujos de energía | las salidas parecían entradas | puntas en el sentido del flujo |

Quien haya anotado polares o coeficientes con la condición de deslizamiento antes de la corrección del término de curvatura debe recalcularlos.

## 4. Verificaciones pendientes

- **Influencia del dominio en incompresible**, cuantificada solo en un caso: en el arranque impulsivo del NACA 0012 a 5° con deslizamiento, el Cl a t U/c = 25 sube un 9 % al pasar el contorno de 10 a 30 cuerdas (validación, sección 11). Falta un estudio sistemático en régimen estacionario.
- **Estudio sistemático de la viscosidad numérica**: comparar primer y segundo orden sobre el mismo caso permitiría medir su peso. El residuo del balance de energía del volumen de control ya da una medida directa (27 % de la pérdida de energía cinética en la malla media del NACA 2412 a Re = 1000), pero solo se ha estudiado en ese caso.
- **Posición del choque transónico frente a un dato publicado**: la convergencia interna está hecha, pero la comparación con la literatura es cualitativa porque las fuentes consultadas no tabulan la posición. Exigiría digitalizar una curva de Cp de referencia.
- **Validación de perfiles con curvatura en Navier-Stokes y Euler** frente a datos publicados; el NACA 2412 está validado en flujo potencial (ángulo de sustentación nula) y por autoconsistencia en el volumen de control.

## 5. Posibles extensiones

Ordenadas por relación entre valor didáctico y esfuerzo:

1. **Comparación con datos experimentales** o con XFOIL superpuestos a la gráfica de Cp y a la polar, lo que convierte la propia discrepancia en material de clase.
2. **Selector de esquema convectivo**, primer frente a segundo orden, para que la viscosidad numérica se vea en lugar de explicarse.
3. **Estudio de convergencia automático**: repetir un caso en tres o cuatro mallas y dibujar la tendencia.
4. **Control de capa límite** por succión o soplado en la pared, muy visual sobre la separación.
5. **Modelo de turbulencia** (por ejemplo Spalart-Allmaras), que permitiría acercarse a Reynolds realistas. Es con diferencia la extensión más costosa y exigiría una validación propia.

[← Validación](03-validacion.md) · [Índice](../README.md)

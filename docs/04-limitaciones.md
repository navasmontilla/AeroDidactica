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
- **El perfil de Joukowski sin espesor** (h = 0) solo es exacto en el panel: el solver usa un espesor mínimo, del 0,65 % de la cuerda en la placa y hasta el 4 % en el arco más curvado. En perfiles tan delgados el pico de succión del borde de ataque no cabe en la malla: el Cl sale bien, pero aparece un Cd espurio en flujo potencial (0,034 a 5° en la malla más fina, cuando debería ser 0).
- **Las aristas de los hombros del perfil en diamante también son singulares** en flujo potencial: la velocidad exacta es infinita en una esquina convexa, y el arrastre residual es mayor que en los perfiles redondeados (Cd ≈ 0,026 a α = 4° con el diamante del 6 %). El diamante es un perfil para el modelo de Euler supersónico.


**Flujo bidimensional.** Todo el cálculo es 2D. Los perfiles se comportan como si tuvieran envergadura infinita, sin efectos de punta ni resistencia inducida. La herramienta «Ala finita (3D)» añade esos efectos con la línea sustentadora de Prandtl, a partir de los datos 2D: vale para alas rectas, sin flecha y con AR por encima de 4, en flujo incompresible y sin pérdida, y no resuelve un flujo tridimensional. En el cilindro, las inestabilidades tridimensionales que aparecen en la realidad por encima de Re ≈ 190 no pueden reproducirse, de modo que los resultados a Reynolds mayores se desvían progresivamente de los experimentales.

**Sin modelo de turbulencia.** El solver incompresible resuelve flujo laminar. No hay transición ni turbulencia modelada, de modo que no puede reproducirse una capa límite turbulenta ni, por tanto, el comportamiento de un perfil a los Reynolds de vuelo (10⁶ y superiores). La consecuencia más visible es que la pendiente de la curva Cl-α queda muy por debajo del valor 2π de la teoría de perfiles delgados: a Re del orden de 10³ eso es física correcta, no un error, pero conviene explicarlo.

**Euler sin viscosidad.** El solver compresible no tiene capa límite, de modo que no reproduce la separación inducida por el choque ni el arrastre viscoso. El arrastre de onda sí es físico; el arrastre subsónico que aparece es espurio.

**Proyectil bidimensional.** La geometría de proyectil es una sección longitudinal, no un cuerpo de revolución. Los coeficientes y la forma de las ondas no son comparables con los de un proyectil real. La nariz roma genera además una capa de entropía numérica: a M = 2 la presión total a lo largo de la pared queda entre un 3 y un 6 % por debajo de la exacta según la malla (validación, sección 13), y donde el redondeo de la nariz alcanza el diámetro del cuerpo, hacia x/L ≈ 0,23, queda un codo geométrico que se ve como un pequeño salto en la presión.

**Fluido newtoniano, incompresible o gas ideal.** No hay efectos de gas real, cavitación, transferencia de calor ni fuerzas másicas.

## 2. Limitaciones numéricas

**Viscosidad numérica.** La convección usa un 10 % de upwind de primer orden como estabilización, lo que introduce una difusión artificial del orden de 0,1·u·h/2, con u el módulo de la velocidad y h el tamaño de celda. Con la malla más gruesa esto es comparable a la viscosidad física mínima que permite el deslizador, de modo que el número de Reynolds efectivo puede ser sensiblemente menor que el indicado. Pesa más en la estela, en las zonas de separación y donde el flujo atraviesa las celdas en oblicuo que en la capa límite, donde flujo y malla están alineados.

**Arrastre espurio en Euler subsónico.** Es la manifestación más clara del punto anterior. La paradoja de d'Alembert exige Cd = 0 y la simulación da valores apreciables, que disminuyen al refinar aproximadamente con el cuadrado del tamaño de celda (en el NACA 0012 a M = 0,5, de 0,003 en la malla 128 × 51 a 0,0003 en la 512 × 204). Los valores concretos están en la [página de validación](03-validacion.md). El balance de energía del volumen de control lo confirma: en el NACA 0012 a M = 0,5 la disipación numérica que mide dentro del volumen iguala la potencia de ese arrastre espurio (validación, sección 15).

**Convergencia parcial de la polar.** Cada punto del barrido usa un número fijo de pasos. En flujos con desprendimiento o a ángulos altos, ese tiempo puede no bastar para que la media sea representativa, y en modo compresible puede no alcanzarse el estado estacionario.

**Transitorio no físico en Euler.** El paso de tiempo local acelera la convergencia pero destruye la coherencia temporal. Solo el estado final tiene sentido; la animación intermedia no representa una evolución real.

**Dominio finito.** El contorno exterior está a 10 cuerdas en incompresible (30 con el arranque impulsivo activado) y a 40 en compresible, sin corrección de vórtice en el campo lejano salvo con el cilindro girando; el modelo potencial, a 10 cuerdas, sí la incluye. La validación mostró que en Euler la influencia es grande: a M = 0,8 el Cl pasa de 0,323 a 0,356 al ampliar el dominio de 10 a 40 cuerdas, y todavía subiría un 2,5 % con 150. Con las mallas finas, es el error que domina en la sustentación (validación, secciones 7 y 21). En Navier-Stokes, con la malla gruesa, pasar de 10 a 40 cuerdas sube el Cl del NACA 0012 a Re = 1000 y α = 10° un 0,9 % y baja el Cd del cilindro a Re = 40 un 1,9 % (validación, sección 21).

**Convergencia lenta en las mallas finas.** Aun empezando por las gruesas, los casos transónicos y subsónicos de Euler necesitan entre 10 000 y 25 000 iteraciones en la malla fina para fijar la cuarta cifra del Cl: varios minutos en la 384 × 136 y en la 512 × 204. En supersónico bastan unas 3000. El choque puede quedar oscilando entre dos celdas y mover el Cl unas milésimas.

**Resolución del choque.** La posición del choque detectada está cuantizada por el tamaño de celda, que en la zona del choque vale entre 0,022 y 0,015 cuerdas en las cinco primeras mallas y baja a 0,006 en la más fina. Esa cuantización es del mismo orden que la dispersión observada entre mallas, de modo que la posición del choque del extradós no converge de forma monótona y solo puede darse con una incertidumbre de ese orden.

**Generador de malla.** El suavizado laplaciano puede producir celdas invertidas en mallas muy finas combinadas con primera celda muy pequeña: por avance frontal, una malla de 256 × 100 con δ₀ = 0,0022 ya las genera. Por eso las mallas de 256, 384 y 512 celdas se obtienen dividiendo las validadas y no por avance ([modelo](01-modelo.md#resoluciones)). Se ha comprobado que **ninguna de las ocho resoluciones tiene celdas plegadas** con los perfiles y geometrías admitidos, incluidos los extremos de los deslizadores.

**Balance de energía del volumen de control.** Mezcla dos discretizaciones: los flujos se muestrean sobre los lados del rectángulo, a partir del campo interpolado en pantalla, y los términos de volumen se suman sobre las celdas de la malla cuyo centro cae dentro. Los bordes de los dos dominios no coinciden exactamente, y en Euler eso se nota porque compresión y expansión son dos términos grandes que casi se cancelan: los cierres quedan en torno al 2-3 % del mayor término, no en el cero de máquina. La disipación de Euler, deducida de la producción de entropía de cada celda, incluye la del esquema; el reparto entre choques y esquema depende de un sensor de compresión y es orientativo. El rectángulo tiene que quedar entero dentro del área dibujada: si algún lado sale del lienzo, las integrales de ese lado pierden sentido y el balance se rompe.

**Herramienta de Bernoulli.** La línea de corriente se integra sobre la imagen, con la resolución de la pantalla, de modo que hereda su error de interpolación: en un punto de remanso, donde la velocidad cae a cero, la presión total se queda a un 1 % del valor exacto. La línea se corta en el borde de la vista, así que A no está en el infinito aguas arriba; en Navier-Stokes la presión de referencia del dominio deja, además, una presión total de partida de 1,01 a 1,04 q∞ en lugar de 1. El aviso de flujo no estacionario de Navier-Stokes es una comprobación sencilla entre fotogramas: con el caso en pausa no puede saltar. El de Euler mide cuánto cambian los coeficientes por cada mil iteraciones, y no la presión total de la línea: es un indicador de convergencia, no una prueba.

**Corte lineal.** Muestrea la misma imagen que el volumen de control y Bernoulli, así que su resolución es la de la pantalla y la de la malla, la menor de las dos: junto a la pared del cilindro potencial el error es del 0,5 % de la velocidad, y un choque, que el esquema extiende en unas cuatro celdas, aparece como una rampa y no como un escalón. Solo llega hasta el borde de la vista: para cortes largos hay que encuadrar el caso o, con el disco, alejar la vista. Los puntos que caen dentro del cuerpo no tienen valor, y la curva se interrumpe allí en lugar de llegar a la pared, de modo que la tabla da el valor del último punto fuera del cuerpo, no el de la pared.

**Cilindro giratorio.** El giro está limitado a |ΩR/U∞| ≤ 3: más allá la capa límite que arrastra la pared se adelgaza y con giro 3 ya ocupa pocas celdas. El arrastre a giro alto es pequeño y sensible a la malla (a Re = 20 y α = 3 baja de 0,86 a 0,75 entre la malla gruesa y la fina), y no hay una referencia concluyente con la que contrastarlo. Cerca del giro que apaga la calle de Kármán la oscilación decae muy despacio, y una simulación corta puede dar por estacionario lo que todavía oscila. La circulación medida con un contorno cercano no da la sustentación por Kutta-Joukowski: incluye la vorticidad de la capa límite y de la estela (validación, sección 17). En potencial la circulación del giro es un dato impuesto, no un resultado.

**Disco actuador.** Es un disco 2D, es decir, una franja infinita: los números no son los de un rotor circular, aunque las relaciones de la teoría unidimensional se cumplan. No tiene rotación de la estela, ni palas: es la teoría de cantidad de movimiento, no la de elemento de pala. No hay estado de estela turbulenta (a > 0,5): C_T se limita a 0,95 en turbina, y el vuelo a punto fijo (U∞ = 0) no es posible. Cada solver tiene además sus propios límites:

- **Con Euler**, el Mach va de 0,3 a 0,6, de modo que la comparación incompresible arrastra un error del 1 al 5 % por compresibilidad (la línea de valores da también la teoría compresible). El salto se reparte gradualmente en el 4 % de cada extremo. En turbina muy cargada (C_T > 0,7) la simulación frena menos el fluido que la teoría, un 3,6 % cerca del óptimo de Betz y un 6 % en C_T = 0,93, porque la estela lejana se mezcla numéricamente en la malla en O, que se ensancha hacia fuera, y en 2D esa estela todavía influye en el disco; por eso C_P supera ligeramente el límite de Betz y no muestra el máximo. La convergencia al estado estacionario es lenta: hacen falta unas 5000 iteraciones. En hélice, por encima de M∞ = 0,45 el C_T se limita al 97 % del que bloquea el tubo de corriente. Cerca de ese límite y con las mallas más finas la simulación acelera el fluido en el disco algo más que la teoría (hasta un 9 % en C_T = 1,84 y M∞ = 0,5), porque el Mach en las puntas roza la unidad antes que la media.
- **Con el solver potencial**, la carga es uniforme hasta el borde, y junto a las puntas la velocidad tiene la singularidad débil del borde de una lámina. El modelo no tiene mezcla de ningún tipo: la estela no se difunde ni recupera velocidad, que es justo la idealización de la teoría y no la realidad. La estela calculada llega a 1000 D y se cierra con una cola recta; la velocidad de la estela lejana se lee a 500 D y queda un 0,4 % por encima de su valor asintótico cerca del óptimo de Betz. El error de discretización de las láminas es inferior al 0,03 % en u_disco, y entre las láminas se escapa un 0,05 % del caudal a 20 D. El campo de la malla solo sirve para dibujar: en las láminas, donde la velocidad salta, los colores de velocidad y vorticidad se reparten en el ancho de una celda, y lejos del disco las celdas son grandes. El tubo de corriente y el volumen de control usan el campo exacto; las líneas de Bernoulli, el exacto dentro de la ventana.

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
| «Reiniciar flujo» en potencial no recalculaba la solución | el campo quedaba uniforme hasta tocar otro control | el reinicio fuerza el recálculo |
| Corriente uniforme en el contorno con el cilindro girando | Cd a α = 3 de 1,92 a 1,03 según el tamaño del dominio | torbellino de la circulación en la entrada y presión de Bernoulli en la salida |
| *Revisión externa (diciembre de 2026)* | | |
| Contracción del dominio al refinar la malla | el radio exterior real era de 6,3 c en lugar de 10 (23,7 c en lugar de 40 en Euler) en la malla fina | cada capa suavizada recupera el radio medio de la capa sin suavizar |
| Convergencia del cilindro potencial mal medida | errores de exactamente 8/n_i y orden 0,998: se comparaba en los nodos y no en los centros de cara | evaluación en los centros de cara; el error real es entre 20 y 170 veces menor |
| Ejes del déficit de masa en el volumen de control | sesgo en Cl y Cd que crecía con α | corriente libre (U∞, 0) en ejes laboratorio |
| Tolerancia del gradiente conjugado | `‖r‖² < 10⁻⁴‖r₀‖²` son dos órdenes de reducción, no cuatro | documentado; apretarla no cambia Cl, Cd ni St en cuatro cifras |
| Dos convenios de signo para Γ | la barra del potencial y el volumen de control daban el signo contrario que la casilla de circulación | convenio horario único |
| Tiempo adimensional sin dividir por L | en el cilindro, St calculado desde el CSV salía 2,5 veces mayor | t·U/L en la barra, la gráfica y el CSV; coordenadas divididas por L |
| Flujo nulo en el contorno exterior para el trazador | el escalar no salía del dominio en potencial y Euler | flujos exteriores calculados y proyectados |
| Disipación viscosa del volumen de control | condición de entrada y salida invertida | corregida; vorticidad con la misma condición de pared en todas partes |
| Remanso trasero como separación en Euler | el cilindro subsónico mostraba una separación | en Euler los puntos de pared son remansos |
| Errores menores | pérdida de p₀ sin descontar el cierre de masa, VTK de potencial con viscosidad, giro de α sin rotar la cantidad de movimiento en Euler, códigos NACA truncados o con celdas invertidas | corregidos; los NACA fuera de rango se rechazan con un aviso |
| *Segunda revisión externa (diciembre de 2026)* | | |
| Disco en Euler con C_T y Mach altos | valores no numéricos sin reinicio, y teoría compresible sin mostrar en casos que sí tienen solución | presión trasladada acotada, guarda sobre el caudal y el campo, teoría robusta y C_T limitado antes del bloqueo |
| Divergencia en las celdas del disco | ∇·u de 50 frente a 0,5 en la capa vecina; compresión, expansión y energía interna del volumen de control sin sentido | el volumen y la entropía que cruzan el disco entran en el balance de sus celdas |
| Cf exportado con el cilindro girando | usaba la velocidad absoluta y no la relativa a la pared (error de hasta 2,3) | una sola función de Cf para la gráfica y la descarga |
| Aviso de Bernoulli en Euler | no saltaba nunca: comparaba con un tiempo que en Euler no avanza (la primera revisión lo dio por corregido y no lo estaba) | aviso de convergencia por cada mil iteraciones |
| Caudal en la salida de Navier-Stokes | velocidades de hasta 3 U∞ en las últimas capas y una fuente ficticia de cantidad de movimiento | caudal proyectado; todos los resultados de Navier-Stokes cambian del 0,1 al 4 % |
| Fragilidades | signo de la velocidad de pared en potencial, vorticidad calculada con condiciones distintas según la herramienta, título y medias de la polar | signo de la propia derivada, una sola función de vorticidad, título según el caso y media ponderada |

Quien haya anotado polares o coeficientes con la condición de deslizamiento antes de la corrección del término de curvatura debe recalcularlos.

## 4. Verificaciones pendientes

- **Influencia del dominio en Navier-Stokes**, medida en tres casos (NACA 0012 a 10°, cilindro a Re = 40 y arranque impulsivo), con errores del 1 al 2 % a 10 cuerdas (validación, secciones 11 y 21). Falta un estudio sistemático con otros ángulos y mallas.
- **Estudio sistemático de la viscosidad numérica**: comparar primer y segundo orden sobre el mismo caso permitiría medir su peso. El residuo del balance de energía del volumen de control ya da una medida directa (28 % de la pérdida de energía cinética en la malla media del NACA 2412 a Re = 1000), pero solo se ha estudiado en ese caso.
- **Posición del choque transónico frente a un dato publicado**: la convergencia interna está hecha, pero la comparación con la literatura es cualitativa porque las fuentes consultadas no tabulan la posición. Exigiría digitalizar una curva de Cp de referencia.
- **Validación de perfiles con curvatura en Navier-Stokes y Euler** frente a datos publicados; el NACA 2412 y los perfiles de Joukowski están validados en flujo potencial (ángulo de sustentación nula) y por autoconsistencia en el volumen de control.

## 5. Posibles extensiones

Ordenadas por relación entre valor didáctico y esfuerzo:

1. **Comparación con datos experimentales** o con XFOIL superpuestos a la gráfica de Cp y a la polar, lo que convierte la propia discrepancia en material de clase.
2. **Selector de esquema convectivo**, primer frente a segundo orden, para que la viscosidad numérica se vea en lugar de explicarse.
3. **Estudio de convergencia automático**: repetir un caso en tres o cuatro mallas y dibujar la tendencia.
4. **Control de capa límite** por succión o soplado en la pared, muy visual sobre la separación.
5. **Disco actuador en Navier-Stokes**, para ver la mezcla real de la estela y su recuperación (separación entre turbinas de un parque), y disco **axisimétrico**, para los números de un rotor circular; en los dos, distribuciones de carga no uniformes.
6. **Corrección de vórtice en el contorno lejano de Euler**, como la que ya tiene el potencial, que quitaría el error de dominio que hoy limita la sustentación en las mallas finas.
7. **Malla adaptada al choque**, como la del túnel supersónico de VirtualLab, que concentra las líneas radiales donde cambia la densidad.
8. **Modelo de turbulencia** (por ejemplo Spalart-Allmaras), que permitiría acercarse a Reynolds realistas. Es con diferencia la extensión más costosa y exigiría una validación propia.

[← Validación](03-validacion.md) · [Índice](../README.md)

---

*Documentación de AeroDidáctica, de A. Navas Montilla y P. Vallés Oliván, con licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). El código tiene licencia [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html). [Detalles](../README.md#licencia).*

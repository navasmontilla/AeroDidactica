# Casos de validación

[← Guía de uso](02-uso.md) · [Índice](../README.md) · [Siguiente: limitaciones →](04-limitaciones.md)

Todos los resultados de esta página se han obtenido ejecutando **el mismo código que corre en el navegador**, extraído de la página y lanzado fuera de ella para poder simular tiempos largos y varias mallas. No se ha modificado ninguna ecuación ni ningún parámetro del solver: solo se han sustituido las funciones de dibujo.

Las mallas que aparecen son las mismas que ofrece el deslizador de resolución. Los ficheros de resultados en bruto, con las historias temporales y las distribuciones de pared, se incluyen en la carpeta [`datos/`](../datos) de este repositorio.

## Resumen

La columna **fuente** remite a la lista de [referencias](#referencias) del final de la página.

| Caso | Magnitud | Simulación (malla fina) | Referencia | Desviación | Fuente |
|---|---|---|---|---|---|
| Cilindro NS, Re = 20 | Cd | 2,089 | 2,05 – 2,09 | dentro del rango | [1], [2], [7] |
| Cilindro NS, Re = 40 | Cd | 1,562 | 1,52 – 1,59 | dentro del rango | [1], [2], [7] |
| Cilindro NS, Re = 40 | L/D burbuja | 2,17 | 2,46 | −12 % | [7] |
| Cilindro NS, Re = 100 | Cd | 1,341 | 1,41 | −4,9 % | [7], [8] |
| Cilindro NS, Re = 100 | St | 0,160 | 0,164 – 0,166 | −2,8 % | [7], [8] |
| Placa plana NS, Re = 2000 | Cd de fricción | 0,0613 | 0,0594 | +3,1 % | [9] |
| Placa plana NS, Re = 2000 | perfil u(η) | — | Blasius | colapsa hasta η ≈ 3,5 | [9] |
| NACA 0012 NS, Re = 1000, α = 10° | Cl | 0,398 | 0,4188 | −4,9 % | [3], [4] |
| NACA 0012 NS, Re = 1000, α = 10° | Cd | 0,164 | 0,1651 | −0,6 % | [3], [4] |
| Cilindro Euler, M = 2 | Cp remanso | 1,663 | 1,657 | +0,4 % | [10] |
| Cilindro Euler, M = 2 | Δ/R | 1,24 | 1,24 | ≈ 0 % | [6] |
| Cilindro Euler, M = 3 | Δ/R | 0,640 | 0,649 | −1,4 % | [6] |
| NACA 0012 Euler, M = 0,8, α = 1,25° | Cl | 0,345 | 0,3520 | −1,9 % | [5] |
| NACA 0012 Euler, M = 0,8, α = 1,25° | Cd | 0,0231 | 0,02263 | +2,1 % | [5] |
| NACA 0012 Euler, M = 0,8, α = 1,25° | x/c del choque, extradós | 0,637 ± 0,008 | 0,6 – 0,65 (cualitativo) | compatible | [11], [12] |
| NACA 0012 Euler, M = 0,5, α = 2° | Cl | 0,274 | 0,2865 | −4,3 % | [5] |
| NACA 0012 Euler, M = 0,5, α = 2° | Cd | 0,0031 | 0 | arrastre espurio | [5] |

---

## 1. Cilindro, Navier-Stokes, pared sin deslizamiento

Es el caso de referencia por excelencia para un solver incompresible, por la cantidad de datos publicados. Se usa D = 0,4 y U∞ = 1, variando ν para fijar el Reynolds. Los valores de referencia proceden de Tritton (1959), Dennis y Chang (1970) y de varios estudios numéricos recientes de fronteras inmersas y Boltzmann en red, que coinciden entre sí dentro de las bandas indicadas.

### Coeficiente de arrastre

| Re | 64 × 30 | 128 × 46 | 192 × 62 | Referencia |
|---|---|---|---|---|
| 20 | 2,094 | 2,076 | 2,089 | 2,05 – 2,09 |
| 40 | 1,579 | 1,554 | 1,562 | 1,52 – 1,59 |
| 100 (medio) | 1,315 | 1,330 | 1,341 | ≈ 1,41 |

![Convergencia de malla del cilindro](img/cyl_ns_convergencia.png)

A Re = 20 y 40 el acuerdo es muy bueno ya con la malla más gruesa, y la variación entre mallas es inferior al 2 %, menor que la dispersión entre las propias referencias. A Re = 100 el arrastre queda un 5 % bajo, pero **aumenta monótonamente al refinar**, lo que apunta a que el déficit es de resolución y no un error del modelo.

### Estructura de la estela

| Re = 40 | 64 × 30 | 128 × 46 | 192 × 62 | Referencia |
|---|---|---|---|---|
| Ángulo de separación (desde el punto trasero) | 53,4° | 52,0° | 53,4° | ≈ 53° |
| Longitud de recirculación L/D | 1,73 | 2,03 | 2,17 | 2,46 |

El ángulo de separación acierta en todas las mallas. La longitud de la burbuja de recirculación, en cambio, **sigue creciendo al refinar** sin llegar al valor publicado: es la magnitud más sensible de este caso, y refleja que la estela está algo más difundida de lo que debería, consecuencia previsible de la viscosidad numérica del esquema convectivo.

### Distribución de presiones

![Cp en la pared del cilindro](img/cyl_cp.png)

La distribución de Cp es prácticamente insensible a la malla, con un valor de remanso de 1,33 a Re = 20 y 1,22 a Re = 40, y succión máxima en torno a los 90-100° desde el remanso.

### Desprendimiento de vórtices, Re = 100

![Historia temporal y deslizamiento](img/cyl_slip_hist.png)

El flujo se desestabiliza y desarrolla una calle de Kármán regular, como corresponde a Re = 100 (el umbral está en Re ≈ 47).

| | 64 × 30 | 128 × 46 | 192 × 62 | Referencia |
|---|---|---|---|---|
| Strouhal | 0,152 | 0,158 | 0,160 | 0,164 – 0,166 |
| Amplitud de Cl | 0,281 | 0,325 | 0,332 | ≈ 0,33 |

El Strouhal converge de forma monótona hacia el valor publicado y se queda a un 3 % en la malla más fina. La amplitud de la oscilación de Cl coincide con los valores de la bibliografía.

**Cómo reproducirlo en la aplicación:** geometría cilindro, D = 0,4, U∞ = 1, pared sin deslizamiento, ν = 0,004 para Re = 100. El desprendimiento tarda unas 20 unidades de tiempo adimensional en arrancar.

---

## 2. Cilindro, Navier-Stokes, pared con deslizamiento

Este caso no tiene datos experimentales directos, pero sí una referencia teórica: para un cilindro con deslizamiento libre a Reynolds alto, el arrastre tiende a Cd = 16π/Re, que proviene de la disipación viscosa en el flujo potencial.

| Re | Cd simulado (128 × 46) | 16π/Re |
|---|---|---|
| 40 | 0,863 | 1,257 |
| 100 | 0,447 | 0,503 |
| 200 | 0,266 | 0,251 |
| 500 | 0,144 | 0,101 |

Convergencia de malla a Re = 200: 0,315 (64 × 30), 0,266 (128 × 46) y 0,252 (192 × 62).

El acuerdo es razonable en la zona central. A Re = 40 la fórmula no es aplicable, porque es un límite asintótico de Reynolds alto. A Re = 500 el exceso es probablemente difusión numérica, aunque no se ha aislado.

**Esta validación hizo aflorar un error real del código.** La versión inicial daba Cd = 0,53, 0,26 y 0,16 a Re = 40, 100 y 200, aproximadamente la mitad del valor esperado. La causa eran dos omisiones:

1. La condición de deslizamiento imponía ∂u_t/∂n = 0 en vez de cortadura nula. En una pared curva la condición correcta es ∂u_t/∂n = κ·u_t, de modo que faltaba el término de curvatura y la vorticidad en la pared salía la mitad de la correcta. En una placa plana no hay diferencia; el error crece con la curvatura.
2. Las fuerzas integraban solo la presión. Con cortadura nula el esfuerzo **normal** viscoso 2μ ∂u_n/∂n no se anula, y en flujo potencial alrededor de un cilindro aporta justo la mitad del arrastre teórico.

Corregidos ambos, se obtienen los valores de la tabla. Los resultados con deslizamiento obtenidos con versiones anteriores deben recalcularse.

---

## 3. Placa plana frente a la solución de Blasius

La capa límite laminar sobre una placa plana sin gradiente de presión tiene solución de semejanza exacta (Blasius, 1908), lo que la convierte en la referencia más limpia para comprobar que el solver resuelve bien la pared. Se usa la geometría de placa con el **espesor mínimo del 1 %**, α = 0°, pared sin deslizamiento, U∞ = 1 y ν = 5·10⁻⁴, es decir Re = 2000 referido a la cuerda.

La solución de Blasius se ha calculado integrando f''' + ½ f f'' = 0 con f''(0) = 0,332057, y predice

$$C_f(x) = \frac{0{,}664}{\sqrt{Re_x}}, \qquad C_{D,\text{fricción}} = \frac{1{,}328}{\sqrt{Re_L}} \;\text{por cara}.$$

![Placa plana frente a Blasius](img/placa_blasius.png)

### Arrastre de fricción

| Malla | Cd total | Cd de fricción | Blasius (dos caras) | Desviación |
|---|---|---|---|---|
| 64 × 30 | 0,0726 | 0,0623 | 0,0594 | +4,8 % |
| 128 × 46 | 0,0709 | 0,0615 | 0,0594 | +3,6 % |
| 192 × 62 | 0,0704 | 0,0613 | 0,0594 | +3,1 % |

El arrastre de fricción, obtenido integrando Cf sobre ambas caras, converge monótonamente hacia el valor de Blasius y se queda a un 3 % en la malla más fina. La diferencia entre el arrastre total y el de fricción, unas 0,009 unidades, es el **arrastre de presión** debido al espesor finito y a los bordes redondeados, que la solución de Blasius no contempla.

### Fricción local

| x/c | Cf simulado (192 × 62) | Blasius | Cociente |
|---|---|---|---|
| 0,25 | 0,0296 | 0,0297 | 0,996 |
| 0,50 | 0,0223 | 0,0210 | 1,060 |
| 0,75 | 0,0198 | 0,0171 | 1,157 |

El panel (b) de la figura muestra Cf·√Re_x, que para Blasius vale 0,664 en todo el dominio. La simulación lo reproduce bien en el tramo central y se desvía en los dos extremos, por motivos distintos y ambos esperables:

- **Cerca del borde de ataque** la capa límite es más delgada que la primera celda y está infrarresuelta, de modo que Cf queda por debajo. La hipótesis de Blasius de placa semiinfinita tampoco vale sobre un borde redondeado.
- **Aguas abajo** el espesor finito del cuerpo acelera el flujo exterior: la velocidad en el borde de la capa límite alcanza U_e/U∞ = 1,034 en lugar de 1. Como Cf escala aproximadamente con U_e³ᐟ², ese 3,4 % de exceso de velocidad justifica buena parte de la desviación observada. El resto proviene del gradiente de presión favorable, que la solución de Blasius excluye por definición.

### Perfiles de velocidad

El panel (c) compara los perfiles medidos en x/c = 0,25, 0,50 y 0,75 con la solución de Blasius, en la variable de semejanza η = y·√(U∞/νx). Los tres perfiles **colapsan sobre una única curva**, que es la propiedad esencial de la solución de semejanza, y siguen a Blasius de forma muy ajustada hasta η ≈ 3,5. Por encima, la velocidad simulada supera a la teórica porque tiende a U_e y no a U∞, por la razón ya indicada.

Este caso es el que mejor se presta a usar en clase como comprobación: el colapso de los perfiles y el valor 0,664 son resultados que el alumnado puede verificar por sí mismo moviendo el punto de medida.

---

## 4. NACA 0012, Navier-Stokes, Re = 1000, α = 10°

Caso laminar bien documentado por Kurtulus, con malla fina de 248 000 elementos en Fluent: Cl = 0,4188 y Cd = 0,1651. La referencia independiente de Mittal y Tezduyar da 0,4192 y 0,1647.

| | 64 × 30 | 128 × 46 | 192 × 62 | Kurtulus |
|---|---|---|---|---|
| Cl | 0,396 | 0,391 | 0,398 | 0,4188 |
| Cd | 0,171 | 0,164 | 0,164 | 0,1651 |

![NACA 0012 a Re = 1000](img/naca_ns.png)

El arrastre coincide con la referencia dentro del 1 % en las dos mallas más finas. La sustentación queda un 5 % baja y no converge de forma monótona, lo que se explica porque a este Reynolds y ángulo el flujo empieza a ser oscilatorio: la amplitud de Cl pasa de 0,0004 en la malla gruesa a 0,025 en la fina, de modo que la malla fina capta una inestabilidad que la gruesa amortigua. La media se ha tomado sobre el último 30 % de una ventana de 30 a 40 tiempos convectivos, que puede no ser suficiente.

Obsérvese que este caso ilustra bien una advertencia de la guía de uso: a Re = 1000 el Cl es del orden de 0,4 para α = 10°, mientras que la teoría de perfiles delgados predice 2π·α ≈ 1,10. La diferencia no es un error numérico, sino el efecto de una capa límite muy gruesa y parcialmente separada.

---

## 5. Cilindro, Euler compresible, régimen supersónico

Dos referencias independientes: la presión de remanso detrás de una onda de choque normal, dada por la relación de Rayleigh-Pitot (teoría exacta), y la distancia de la onda de proa, dada por la correlación empírica de Billig (Ambrosio y Wortman),

$$\frac{\Delta}{R} = 0{,}386\,\exp\!\left(\frac{4{,}67}{M_\infty^2}\right).$$

| M = 2 | 64 × 33 | 128 × 51 | 192 × 68 | Teoría |
|---|---|---|---|---|
| Cp de remanso | 1,655 | 1,667 | 1,663 | 1,657 |
| Δ/R | 1,295 | 1,218 | 1,241 | 1,241 |
| Cd | 1,453 | 1,450 | 1,448 | — |

A M = 3 con la malla 128 × 51: Cp de remanso 1,749 frente a 1,756 teórico, y Δ/R = 0,640 frente a 0,649.

![Cilindro Euler supersónico](img/cyl_euler.png)

El acuerdo es excelente en todas las mallas: la presión de remanso cae a menos del 0,5 % del valor exacto y la posición de la onda de proa coincide con la correlación empírica. El arrastre es además prácticamente insensible a la malla, lo que indica que está dominado por el salto de presión a través del choque, que el esquema captura bien. Lo que sí mejora al refinar es la definición del choque: el Mach máximo en la zona de expansión pasa de 3,30 a 3,94.

**Cómo reproducirlo:** solver Euler, geometría cilindro, D = 0,4, M = 2. Conviene ver el campo de schlieren numérico o el de Mach local.

---

## 6. NACA 0012, Euler compresible

Casos del *High-Order CFD Workshop*, con soluciones de referencia calculadas con un método Galerkin discontinuo de alto orden y adaptación de malla: para M = 0,8 y α = 1,25°, Cl = 0,3520 y Cd = 0,02263; para M = 0,5 y α = 2°, Cl = 0,2865 y Cd ≈ 0 (2,1·10⁻⁶).

| | 64 × 33 | 128 × 51 | Referencia |
|---|---|---|---|
| M = 0,8: Cl | 0,3521 | 0,3507 | 0,3520 |
| M = 0,8: Cd | 0,0282 | 0,0240 | 0,0226 |
| M = 0,5: Cl | 0,2658 | 0,2743 | 0,2865 |
| M = 0,5: Cd | 0,0109 | 0,0031 | 0 |

![NACA 0012 Euler](img/naca_euler.png)

El caso transónico queda bien en ambas magnitudes, con la salvedad de que el acuerdo casi exacto de Cl en la malla gruesa es una compensación de errores: la [sección 7](#7-convergencia-del-caso-transónico-y-posición-del-choque) lo analiza en las cinco resoluciones. La gráfica de Cp muestra con claridad el choque fuerte del extradós, en torno a x/c = 0,64, y el más débil del intradós, cerca de x/c = 0,33, ambos en zonas donde Cp supera el valor sónico Cp\*.

El **caso subsónico es el punto débil del solver compresible**. La paradoja de d'Alembert exige arrastre nulo, y se obtiene 0,0109 y 0,0031 en las dos mallas. El valor cae por un factor 3,5 al duplicar la resolución, cercano a la convergencia de segundo orden esperada, pero sigue siendo apreciable: proviene de la disipación numérica del esquema HLL, que genera una estela artificial e impide recuperar la presión detrás del cuerpo. En el cilindro a M = 0,38 el mismo efecto da Cd = 0,141 y 0,037 en las mallas gruesa y media.

**Conclusión práctica:** el solver compresible es fiable para arrastre de onda y posición de choques, pero no debe usarse para cuantificar arrastre en régimen subsónico.

### Influencia del contorno exterior

Durante esta validación se descubrió que el dominio de 10 cuerdas, heredado del solver incompresible, era insuficiente en Euler:

| M = 0,8, malla 128 | Contorno a 10 c | Contorno a 40 c | Referencia |
|---|---|---|---|
| Cl | 0,288 | 0,344 | 0,352 |
| Cd | 0,0201 | 0,0235 | 0,0226 |

El error del 18 % en Cl se reducía a un 2 % simplemente alejando el contorno. Como consecuencia, **el radio exterior se amplió a 40 cuerdas en el solver compresible**, con un 10 % más de capas radiales, lo que supone un coste adicional de cálculo de aproximadamente el 10 %. Los resultados de las tablas anteriores corresponden ya a la versión corregida.

En el solver incompresible no se ha cuantificado esta influencia, y el contorno sigue a 10 cuerdas: es una verificación pendiente.

---

## 7. Convergencia del caso transónico y posición del choque

El caso NACA 0012 a M∞ = 0,8 y α = 1,25° se ha repetido en **las cinco resoluciones** que ofrece la aplicación, dejando converger cada una hasta que Cl y Cd se estabilizaron (entre 13 000 y 26 000 iteraciones). Además de los coeficientes se ha localizado la onda de choque, definida como la cara de pared donde Cp da el mayor salto a lo largo de la superficie.

| Malla | Celdas | Cl | Cd | x/c choque extradós | x/c choque intradós | ΔCp extradós | Mach máximo |
|---|---|---|---|---|---|---|---|
| 64 × 33 | 2 112 | 0,3521 | 0,02817 | 0,645 | 0,355 | 0,66 | 1,350 |
| 96 × 42 | 4 032 | 0,3525 | 0,02518 | 0,629 | 0,340 | 0,73 | 1,360 |
| 128 × 51 | 6 528 | 0,3509 | 0,02398 | 0,645 | 0,332 | 0,62 | 1,364 |
| 160 × 59 | 9 440 | 0,3488 | 0,02337 | 0,636 | 0,327 | 0,73 | 1,366 |
| 192 × 68 | 13 056 | 0,3452 | 0,02309 | 0,629 | 0,324 | 0,68 | 1,369 |
| **Referencia [5]** | adaptativa | **0,3520** | **0,02263** | — | — | — | — |

![Convergencia del caso transónico](img/transonico_convergencia.png)

### Coeficientes

El **arrastre de onda converge de forma monótona** hacia el valor de referencia, reduciendo su exceso del 24 % al 2,1 % entre la malla más gruesa y la más fina. Es el comportamiento esperado: el arrastre de onda depende de la intensidad del choque, que el esquema capta cada vez mejor.

La **sustentación** se comporta de manera menos limpia. La malla más gruesa acierta casi exactamente (0,3521 frente a 0,3520), pero no por precisión sino por **compensación de errores**: con esa resolución el choque está mal resuelto y el déficit de succión se compensa con el exceso de presión aguas abajo. Al refinar, Cl se aleja ligeramente y termina en 0,3452, un 1,9 % por debajo. Es un ejemplo útil de por qué un acuerdo aislado en una malla gruesa no demuestra precisión; solo la tendencia al refinar lo hace.

El Mach máximo alcanzado en la zona supersónica crece de 1,350 a 1,369 y se estabiliza, lo que indica que la expansión del extradós sí está convergiendo.

### Posición del choque

![Distribuciones de Cp en las cinco mallas](img/transonico_cp.png)

La figura muestra cómo el choque se vuelve más abrupto al refinar: en la malla gruesa el salto de Cp se reparte sobre varias celdas y en la fina ocupa prácticamente una.

El choque del **intradós** converge de forma monótona, de x/c = 0,355 a 0,324, y la extrapolación lineal de las tres mallas más finas da **x/c ≈ 0,305**.

El del **extradós no converge de forma monótona**: oscila entre 0,629 y 0,645 sin tendencia clara. La razón es que la posición detectada está cuantizada por el tamaño de celda, que en esa zona vale entre 0,022 y 0,015 cuerdas, del mismo orden que la dispersión observada. Por eso **no se ha aplicado extrapolación de Richardson** a esta magnitud, que sería engañosa sobre datos no monótonos; en su lugar se da el valor medio de las tres mallas más finas con su dispersión: **x/c = 0,637 ± 0,008**.

### Comparación con la literatura

Para los coeficientes, la referencia es la solución de alto orden con adaptación de malla del *High-Order CFD Workshop* [5], y el acuerdo es el indicado en la tabla.

Para la **posición del choque, la comparación solo puede ser cualitativa**. Este caso es un test clásico y aparece reproducido en numerosas publicaciones, pero las fuentes consultadas presentan la distribución de Cp en forma gráfica sin tabular la posición del choque: describen un choque fuerte en el extradós y otro débil en el intradós, situados respectivamente en torno a x/c ≈ 0,6 y x/c ≈ 0,35 [11], [12]. Los valores obtenidos, 0,637 y 0,324, son compatibles con ese rango, pero **esta parte debe entenderse como verificación de convergencia interna y no como validación frente a un dato publicado**. Una comparación cuantitativa exigiría digitalizar una curva de Cp de referencia, algo que queda pendiente.

---

## 8. Calidad de la malla

El generador se ha comprobado sistemáticamente en busca de celdas invertidas o de área negativa, para todas las resoluciones disponibles, ambos solvers y las cuatro geometrías, incluidos los perfiles 0012, 2412, 4412, 6409 y 0024, placas del 1 % al 10 % de espesor, cilindros de D entre 0,2 y 0,6 y proyectiles en todo el rango de los deslizadores.

**Ninguna de las configuraciones accesibles desde la interfaz produce celdas invertidas.** El margen, sin embargo, no es grande: una malla experimental de 256 × 120 con primera celda de 0,0025 cuerdas sí genera 660 celdas invertidas sobre 30 720, y la simulación diverge. Por eso las resoluciones disponibles están acotadas al conjunto validado.

Adicionalmente se ejecutaron simulaciones cortas de estabilidad sobre todas las combinaciones de geometría, resolución y viscosidad extrema (ν entre 0,0004 y 0,05) con pared de deslizamiento, sin ninguna divergencia.

---

## 9. Reproducibilidad

Los resultados se obtuvieron con el motor de cálculo extraído de la página y ejecutado en Node.js, promediando el último 30 % de cada ventana temporal en los casos incompresibles y las últimas iteraciones en los compresibles. Los tiempos de integración fueron de 45 a 150 tiempos convectivos en Navier-Stokes y entre 4 000 y 21 000 iteraciones en Euler, suficientes para que los coeficientes se estabilizaran salvo donde se indica expresamente lo contrario.

Cada caso se guardó en un fichero JSON con la configuración, los coeficientes, la historia temporal y las distribuciones de Cp y Cf en la pared, incluidos en [`datos/`](../datos). Las gráficas se generan con los scripts [`plot.py`](../plot.py) y [`plot2.py`](../plot2.py) a partir de esos ficheros; `blasius.npy` contiene la solución de semejanza reintegrada.

## Referencias

1. Tritton, D. J. (1959). *Experiments on the flow past a circular cylinder at low Reynolds numbers.* Journal of Fluid Mechanics 6, 547.
2. Dennis, S. C. R. y Chang, G. Z. (1970). *Numerical solutions for steady flow past a circular cylinder at Reynolds numbers up to 100.* Journal of Fluid Mechanics 42, 471.
3. Kurtulus, D. F. (2015). *On the unsteady behavior of the flow around NACA 0012 airfoil with steady external conditions at Re = 1000.* International Journal of Micro Air Vehicles 7(3), 301.
4. Mittal, S. y Tezduyar, T. (1994). Citado en la referencia anterior.
5. Yano, M. y Darmofal, D. L. *Case C1.3: Flow over the NACA 0012 airfoil.* 2012 High-Order CFD Workshop. Soluciones de referencia del grupo XFlow de la Universidad de Michigan.
6. Ambrosio, A. y Wortman, A. (1962). *Stagnation point shock detachment distance for flow around spheres and cylinders.* ARS Journal 32, 281. Correlación recogida también por Billig y por Anderson, *Hypersonic and High Temperature Gas Dynamics*.
7. Chen, S. y colaboradores. *A distribution function correction-based immersed boundary lattice Boltzmann method with truly second-order accuracy for fluid-solid flows.* Recopila Cd, longitud de recirculación, ángulo de separación y Strouhal del cilindro a Re = 20, 40, 100 y 200, junto con los valores de las referencias clásicas. [arXiv:1803.09380](https://arxiv.org/pdf/1803.09380)
8. Zhang, Y. y colaboradores. *A dimensionally split Cartesian cut cell method for the compressible Navier-Stokes equations.* Tabla comparativa de Cd y St del cilindro a Re = 40 y 100 frente a estudios previos. [arXiv:1806.01721](https://arxiv.org/pdf/1806.01721)
9. Blasius, H. (1908). *Grenzschichten in Flüssigkeiten mit kleiner Reibung.* Z. Math. Phys. 56, 1. La solución de semejanza se ha reintegrado numéricamente para esta validación, con f''(0) = 0,332057.
10. Relación de Rayleigh-Pitot para la presión de remanso detrás de una onda de choque normal, solución exacta de las ecuaciones de Rankine-Hugoniot con γ = 1,4.
11. Fernández, L. y colaboradores. *Finite volume simulation of a flow over a NACA 0012.* Compara las distribuciones de Cp del caso M = 0,8 y α = 1,25° entre varios esquemas y con las soluciones de Pulliam (1986) y Jameson-Mavriplis. [CIMEC](https://cimec.org.ar/ojs/index.php/mc/article/download/1260/1203)
12. Li, L. y colaboradores. *High-order Discontinuous Galerkin solver based on Jacobi polynomial expansion for compressible flows on unstructured meshes.* Describe cualitativamente el choque fuerte del extradós y el débil del intradós para este mismo caso. [arXiv:2411.15699](https://arxiv.org/pdf/2411.15699)

[← Guía de uso](02-uso.md) · [Índice](../README.md) · [Siguiente: limitaciones →](04-limitaciones.md)

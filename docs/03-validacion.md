<a href="../README.md"><img src="img/aerodidactica-logo-compacto.svg" width="200"
     alt="AeroDidáctica"></a>

# Casos de validación

[← Guía de uso](02-uso.md) · [Índice](../README.md) · [Siguiente: limitaciones →](04-limitaciones.md)

Todos los resultados de esta página se han obtenido ejecutando **el mismo código que corre en el navegador**, extraído de la página y lanzado fuera de ella para poder simular tiempos largos y varias mallas. No se ha modificado ninguna ecuación ni ningún parámetro del solver: solo se han sustituido las funciones de dibujo.

Las mallas que aparecen son las mismas que ofrece el deslizador de resolución. Los ficheros de resultados en bruto, con las historias temporales y las distribuciones de pared, se incluyen en la carpeta [`datos/`](../datos) de este repositorio.

## Resumen

La columna **fuente** remite a la lista de [referencias](#referencias) del final de la página. Los casos de los tres primeros modelos se contrastan con datos publicados; los de **flujo potencial**, con la solución analítica exacta, lo que además permite medir el orden de convergencia del método y no solo suponerlo: ver la [sección 10](#10-flujo-potencial).

| Caso | Magnitud | Simulación (malla fina) | Referencia | Desviación | Fuente |
|---|---|---|---|---|---|
| Cilindro NS, Re = 20 | Cd | 2,089 | 2,05 – 2,09 | dentro del rango | [1], [2], [7] |
| Cilindro potencial | Cl y Cd | < 10⁻⁹ | 0 exacto | cero numérico | teoría |
| Cilindro potencial | orden de convergencia | 0,998 | 1 (derivada de pared) | +0,2 % | teoría |
| NACA 0012 potencial | dCl/dα | 6,915 | 6,864 | +0,74 % | teoría |
| Placa 1 % potencial | dCl/dα | 6,394 | 2π = 6,283 | +1,8 % | teoría |
| NACA 2412 potencial | α de Cl nulo | −2,15° | −2,08° | 0,07° | teoría |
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
| Puntos críticos, cilindro Re = 40 | ángulo de separación | 53,8° | 53,4 – 54,1° | dentro del rango | [13], [14] |
| Volumen de control, NACA 2412 Re = 1000 | Cl del balance | 0,3811 | 0,3807 (pared) | +0,1 % | autoconsistencia |
| Volumen de control, NACA 2412 Re = 1000 | Cl de Kutta-Joukowski | 0,377 | 0,381 (pared) | −1,3 % | autoconsistencia |
| Volumen de control, NACA 2412 Re = 1000 | Cd del balance | 0,167 | 0,149 (pared) | +11,9 % | autoconsistencia |
| Volumen de control, cilindro Re = 40 | Cd del balance | 1,581 | 1,552 (pared) | +1,8 % | autoconsistencia |
| Volumen de control, NACA 2412 Re = 1000 | conservación de masa | −2,8·10⁻⁴ | 0 | 0,03 % del caudal | autoconsistencia |
| Puntos críticos, cilindro Re = 40 | centro del vórtice a/D | 0,74 | 0,70 – 0,75 | dentro del rango | [13], [14] |
| Puntos críticos, cilindro Re = 20 | ángulo de separación | 44,1° | 43,7 – 44,9° | dentro del rango | [15] |

---

## Reproducir los casos

Cada enlace abre el simulador con la configuración exacta del caso, de modo que cualquiera puede repetir la comprobación sin reconstruirla a mano. Todos usan la **malla intermedia** (128 × 46 celdas en Navier-Stokes, 128 × 51 en Euler), que es la columna central de las tablas de convergencia; para las demás resoluciones basta mover el deslizador de malla una vez abierto el caso.

| Caso | Condiciones | Enlace | Sección |
|---|---|---|---|
| Cilindro, Navier-Stokes | Re = 20 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-1.70&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.dp.gp.fx) | §1 |
| Cilindro, Navier-Stokes | Re = 40 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-2.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.dp.gp.fx) | §1 |
| Cilindro, Navier-Stokes | Re ≈ 100 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-2.40&res=2&wall=no&fld=w&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.gp.fx.sd) | §1 |
| Cilindro, pared con deslizamiento | Re ≈ 100 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-2.40&res=2&wall=slip&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.dp.gp.fx) | §2 |
| Placa plana frente a Blasius | Re ≈ 2000 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=plate&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-3.30&res=2&wall=no&fld=v&tp=1&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.gp.fx.bc) | §3 |
| NACA 0012, Navier-Stokes | Re = 1000, α = 10° | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=i&mach=0.8&al=10&U=1&nu=-3.00&res=2&wall=no&fld=v&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.dp.gp.fx) | §4 |
| Cilindro, Euler | M = 2 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=e&mach=2&al=0&U=1&nu=-2.8&res=2&wall=slip&fld=M&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.dp.gp.fx) | §5 |
| Cilindro, Euler | M = 3 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=e&mach=3&al=0&U=1&nu=-2.8&res=2&wall=slip&fld=M&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.dp.gp.fx) | §5 |
| NACA 0012, Euler transónico | M = 0,8, α = 1,25° | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=e&mach=0.8&al=1.25&U=1&nu=-2.8&res=2&wall=slip&fld=M&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.dp.gp.fx) | §6 y §7 |
| NACA 0012, Euler subsónico | M = 0,5, α = 2° | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=e&mach=0.5&al=2&U=1&nu=-2.8&res=2&wall=slip&fld=p&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.pt.dp.gp.fx) | §6 |
| Volumen de control | NACA 2412, Re = 1000, α = 8° | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.vc&vcr=33.6,24.3,432.0,251.1) |
| Volumen de control, cuerpo romo | Cilindro, Re = 40 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-2.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.vc&vcr=43.2,29.7,436.8,243.0) | [9](#9-balance-en-volumen-de-control) |
| Cilindro potencial | Γ = 0, solución exacta | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=p&mach=0.8&al=0&U=1&nu=-3.00&res=2&wall=slip&fld=q&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.cp2.gp) | [10](#10-flujo-potencial) |
| NACA 0012 potencial | α = 4°, pendiente de sustentación | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=p&mach=0.8&al=4&U=1&nu=-3.00&res=2&wall=slip&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.gc) | [10](#10-flujo-potencial) |
| Placa 1 % potencial | α = 4°, el límite de 2π | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=plate&naca=2412&solver=p&mach=0.8&al=4&U=1&nu=-3.00&res=2&wall=slip&fld=v&tp=1&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.gc) | [10](#10-flujo-potencial) |
| NACA 2412 potencial | α = −2°, sustentación nula | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=p&mach=0.8&al=-2&U=1&nu=-3.00&res=2&wall=slip&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.gc) | [10](#10-flujo-potencial) |
| d'Alembert | NACA 0012, α = 6°, arrastre nulo | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=p&mach=0.8&al=6&U=1&nu=-3.00&res=2&wall=slip&fld=q&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.gp) | [10](#10-flujo-potencial) |

Los enlaces apuntan a la versión publicada en GitHub Pages y funcionan igual sobre una copia local del archivo, sustituyendo la parte anterior al `#`. Dentro del visor de artefactos de Claude la dirección no conserva estos parámetros.

Dos salvedades sobre los valores: el deslizador de viscosidad avanza en pasos de 0,05 en el exponente, de modo que los casos nominales de Re = 100 y Re = 2000 quedan en Re = 100,5 y Re = 1995, una diferencia sin efecto apreciable sobre los resultados. Y conviene dejar correr cada caso: los de Navier-Stokes necesitan varias decenas de tiempos convectivos y los de Euler varios miles de iteraciones antes de que los coeficientes se estabilicen, tal como se indica en cada sección.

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

1. La condición de deslizamiento imponía `∂u_t/∂n = 0` en vez de cortadura nula. En una pared curva la condición correcta es `∂u_t/∂n = κ·u_t`, de modo que faltaba el término de curvatura y la vorticidad en la pared salía la mitad de la correcta. En una placa plana no hay diferencia; el error crece con la curvatura.
2. Las fuerzas integraban solo la presión. Con cortadura nula el esfuerzo **normal** viscoso `2μ·∂u_n/∂n` no se anula, y en flujo potencial alrededor de un cilindro aporta justo la mitad del arrastre teórico.

Corregidos ambos, se obtienen los valores de la tabla. Los resultados con deslizamiento obtenidos con versiones anteriores deben recalcularse.

---

## 3. Placa plana frente a la solución de Blasius

La capa límite laminar sobre una placa plana sin gradiente de presión tiene solución de semejanza exacta (Blasius, 1908), lo que la convierte en la referencia más limpia para comprobar que el solver resuelve bien la pared. Se usa la geometría de placa con el **espesor mínimo del 1 %**, α = 0°, pared sin deslizamiento, U∞ = 1 y ν = 5·10⁻⁴, es decir Re = 2000 referido a la cuerda.

La solución de Blasius se ha calculado integrando f''' + ½ f f'' = 0 con f''(0) = 0,332057, y predice

```
Cf(x) = 0,664 / √Re_x                 C_D,fricción = 1,328 / √Re_L   (por cara)
```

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

El panel (b) de la figura muestra `Cf·√Re_x`, que para Blasius vale 0,664 en todo el dominio. La simulación lo reproduce bien en el tramo central y se desvía en los dos extremos, por motivos distintos y ambos esperables:

- **Cerca del borde de ataque** la capa límite es más delgada que la primera celda y está infrarresuelta, de modo que Cf queda por debajo. La hipótesis de Blasius de placa semiinfinita tampoco vale sobre un borde redondeado.
- **Aguas abajo** el espesor finito del cuerpo acelera el flujo exterior: la velocidad en el borde de la capa límite alcanza `U_e/U∞ = 1,034` en lugar de 1. Como Cf escala aproximadamente con `U_e` elevado a 3/2, ese 3,4 % de exceso de velocidad justifica buena parte de la desviación observada. El resto proviene del gradiente de presión favorable, que la solución de Blasius excluye por definición.

### Perfiles de velocidad

El panel (c) compara los perfiles medidos en x/c = 0,25, 0,50 y 0,75 con la solución de Blasius, en la variable de semejanza `η = y·√(U∞/νx)`. Los tres perfiles **colapsan sobre una única curva**, que es la propiedad esencial de la solución de semejanza, y siguen a Blasius de forma muy ajustada hasta η ≈ 3,5. Por encima, la velocidad simulada supera a la teórica porque tiende a `U_e` y no a U∞, por la razón ya indicada.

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

```
Δ/R = 0,386 · exp( 4,67 / M∞² )
```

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

## 8. Topología del flujo: puntos de remanso

La detección automática de puntos críticos se ha contrastado con la geometría de la burbuja de recirculación del cilindro, que está medida experimentalmente y tabulada en numerosos trabajos. Las cuatro magnitudes clásicas son el ángulo de separación θs medido desde el punto trasero, la longitud de la burbuja `L` desde la superficie trasera hasta donde se cierra, la distancia a desde esa superficie al centro de los vórtices y la separación b entre los dos centros.

En el simulador, L se obtiene de la posición de la **silla** y a y b de la de los **vórtices**, de modo que comparar estas cifras valida a la vez el campo de velocidad y el algoritmo de detección.

### Re = 20

| | 64 × 30 | 128 × 46 | 192 × 62 | Referencias |
|---|---|---|---|---|
| θs (°) | 43,7 | 44,0 | 44,1 | 43,7 – 44,9 |
| L/D | 0,99 | 0,98 | 0,97 | 0,92 – 0,95 |
| a/D | 0,40 | 0,36 | 0,38 | 0,33 – 0,36 |
| b/D | 0,45 | 0,39 | 0,44 | 0,425 |

### Re = 40

| | 64 × 30 | 128 × 46 | 192 × 62 | Referencias |
|---|---|---|---|---|
| θs (°) | 53,7 | 53,8 | 53,8 | 53,4 – 54,1 |
| L/D | 2,07 | 2,02 | 2,17 | 2,24 – 2,35 |
| a/D | 0,77 | 0,73 | 0,74 | 0,70 – 0,75 |
| b/D | 0,64 | 0,55 | 0,58 | 0,58 – 0,60 |

Las referencias son las medidas experimentales de Coutanceau y Bouard [13], la solución numérica de referencia de Gautier y colaboradores para Re = 40 [14] y la recopilación de datos para Re = 20 de [15].

### Qué se concluye

El **ángulo de separación acierta en todas las mallas y a los dos Reynolds**, con desviaciones de pocas décimas de grado, y es además la magnitud que antes converge. La posición de los vórtices también cae dentro del rango publicado: a/D y b/D coinciden a Re = 40 y quedan a un 5-10 por ciento a Re = 20, donde la burbuja es pequeña y la discretización pesa más.

La **longitud de la burbuja es la magnitud peor reproducida**, igual que ya ocurría al medirla por el cambio de signo de la velocidad en el eje: sale corta a Re = 40, en torno a un 8 por ciento, y algo larga a Re = 20. Hay además una ligera falta de monotonía entre mallas, porque los puntos críticos se sitúan en el centro de la celda que los contiene, sin interpolar, de modo que su posición está cuantizada por el tamaño local de malla.

El resultado más sólido no es numérico sino cualitativo: **la topología detectada es idéntica en las seis simulaciones**, siempre siete puntos críticos, dos remansos, dos separaciones, dos vórtices y una silla, que es exactamente la estructura de libro de la burbuja laminar. El algoritmo no produjo falsos positivos ni perdió ningún punto en ninguna de las mallas ni de las geometrías probadas.

**Reproducir este caso:** [abrir el cilindro a Re = 40 con los puntos de remanso activados](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-2.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.gp.fx.cp2)

---

## 9. Balance en volumen de control

El análisis integral se contrasta consigo mismo: la fuerza sobre el cuerpo se obtiene por dos caminos independientes, integrando sobre la pared y aplicando la ecuación integral de cantidad de movimiento sobre un contorno que encierra el cuerpo. Caso base NACA 2412, Re = 1000, α = 8°.

### Dependencia del tamaño del volumen

Malla 128 × 46, rectángulos concéntricos con el perfil:

| Volumen (cuerdas) | Cl balance | Cl pared | Desv. | Cd balance | Cd pared | Desv. |
|---|---|---|---|---|---|---|
| 1,04 × 0,66 | 0,268 | 0,381 | −29,7 % | 0,109 | 0,149 | −26,8 % |
| 1,40 × 0,81 | 0,3803 | 0,3809 | −0,2 % | 0,171 | 0,149 | +14,9 % |
| 1,85 × 1,06 | 0,3807 | 0,3809 | −0,1 % | 0,169 | 0,149 | +13,2 % |
| 2,32 × 1,32 | 0,3811 | 0,3808 | +0,1 % | 0,166 | 0,149 | +11,5 % |
| 2,62 × 1,40 | 0,3812 | 0,3809 | +0,1 % | 0,165 | 0,149 | +10,8 % |

La sustentación converge ya a 1,40 cuerdas de anchura y se mantiene dentro del 0,2 % para cualquier volumen mayor. Con el rectángulo muy ajustado al perfil los lados atraviesan la región de gradientes fuertes y el balance se degrada hasta el 46 %: es el peor error de toda la validación, y conviene mostrarlo como tal.

El arrastre se estabiliza en torno a 0,166, con una diferencia sistemática del 11 % respecto al valor de pared. No es ruido: es cancelación. El arrastre resulta de restar la fuerza de presión al flujo de cantidad de movimiento, dos términos de magnitud comparable, de manera que un error relativo del 1 % en cada uno deja un 10 % en la diferencia. La sustentación no sufre ese problema porque sus dos aportaciones se suman.

### Convergencia de malla

Volumen de 2,32 × 1,32 cuerdas:

| Malla | Cl balance | Cl pared | Cd balance | Cd pared | Desv. Cd |
|---|---|---|---|---|---|
| 128 × 46 | 0,3811 | 0,3808 | 0,166 | 0,149 | +11,5 % |
| 192 × 62 | 0,3734 | 0,3726 | 0,156 | 0,147 | +6,1 % |

Al refinar, la diferencia en el arrastre cae casi a la mitad, lo que confirma que se trata de error de discretización y no de un defecto del planteamiento.

### Reparto de la sustentación según la forma del volumen

El balance en el eje vertical separa la sustentación en flujo de cantidad de movimiento, es decir el aire desviado hacia abajo, y fuerza de presión sobre las fronteras:

| Volumen (cuerdas) | Deflexión | Presión | Cl total | Cl pared |
|---|---|---|---|---|
| 2,32 × 1,32 | 0,146 (38 %) | 0,235 (62 %) | 0,381 | 0,381 |
| 2,63 × 0,63 | 0,059 (16 %) | 0,322 (84 %) | 0,381 | 0,381 |

El total es el mismo y el reparto no. Las dos lecturas habituales de la sustentación, desviar aire hacia abajo o acumular una diferencia de presión, son la misma física contabilizada sobre fronteras distintas.

### Otras comprobaciones

Conservación de masa sobre el contorno: `Σṁ` = −2,95·10⁻⁴ frente a un caudal de 1,28, esto es, un 0,02 %.

Kutta-Joukowski a partir de la circulación sobre el mismo contorno: Cl = 0,376 frente a 0,381 de pared, un −1,2 %. Es un tercer camino independiente de los otros dos.

El balance de energía mecánica da una disipación interior de 0,0689 frente a `D·U∞` = 0,0747, es decir el 92 %. La diferencia no es error: la igualdad entre disipación y potencia de arrastre solo vale para un volumen que contenga toda la estela hasta relajarse, y este rectángulo deja salir por su lado derecho el déficit de energía cinética que aún no se ha degradado. Sobre el cilindro a Re = 40, cuya estela es más energética, la fracción baja al 72 % (0,2238 frente a 0,3101). La potencia de los esfuerzos viscosos en el contorno, que es el término que cierra ese balance, vale −1,4·10⁻⁴ en el perfil y +8,7·10⁻³ en el cilindro.

### Cuerpo romo frente a cuerpo fuselado

Cilindro a Re = 40 con un volumen de 2,30 × 1,24 cuerdas, flujo estacionario:

| Magnitud | Volumen de control | Integración en pared | Diferencia |
|---|---|---|---|
| Cd | 1,581 | 1,552 | +1,8 % |
| Cl | 0,002 | 0,000 | ambos nulos por simetría |
| Cierre de masa `Σṁ` | −1,2·10⁻⁴ | 0 | 0,01 % del caudal |
| Término transitorio | −3,2·10⁻⁴ | 0 | nulo, como corresponde a flujo estacionario |

El contraste con el perfil es la mejor prueba de que la discrepancia del arrastre es cancelación y no un defecto del planteamiento: mismo código y mismo método, pero con un arrastre diez veces mayor el error pasa del 12 % al 1,8 %. En el cilindro la contribución viscosa en las fronteras tampoco es despreciable, 0,015 frente a 0,279 de presión, porque la estela es ancha y el volumen la corta de lleno.

**Volumen sin el cuerpo dentro.** Con el rectángulo en una zona limpia del flujo, el balance da Cl = −0,0002 y Cd = 0,009, frente a los 0,381 y 0,149 del cuerpo: sin cuerpo encerrado no hay fuerza, como debe ser, y lo que queda mide el error numérico de las integrales.

**Modelo de Euler.** NACA 0012 a M∞ = 0,8 y α = 1,25°, con el mismo volumen de 2,32 × 1,32 cuerdas: Cl del balance 0,316 frente a 0,312 en la pared (+1,3 %); los esfuerzos viscosos salen exactamente nulos, como corresponde a un modelo no viscoso; el cierre de masa queda en el 0,2 % del caudal. El arrastre, en cambio, no se recupera: 0,021 frente a 0,028 de pared, porque el arrastre de onda es tan pequeño que la cancelación entre flujo de cantidad de movimiento y presión lo deja por debajo del ruido de muestreo.

La irreversibilidad en Euler no se mide con el balance de energía mecánica, que es el de un fluido incompresible, sino con la caída de presión de remanso: sale un **0,56 % de `p₀∞`**, promediada ponderando por caudal. Conviene recordar que ese promedio se reparte sobre todo el gas que atraviesa el volumen, también el que no pasa por el choque, de modo que el mismo caso sobre un rectángulo de 1,51 × 0,91 cuerdas da un 1,08 %: el número mide la pérdida media del caudal que cruza, no la intensidad del choque.

**Reproducir este caso:** [abrir el balance con el rectángulo ya definido](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.vc&vcr=33.6,24.3,432.0,251.1)

## 10. Flujo potencial

El solver potencial se contrasta con soluciones analíticas, que es lo que distingue a este modelo: para los otros dos hay que recurrir a correlaciones experimentales o a cálculos de referencia, mientras que aquí la respuesta exacta se conoce.

### Cilindro sin circulación: la solución clásica

Reproducir: [cilindro potencial, campo de presión y Cp(x/c)](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=p&mach=0.8&al=0&U=1&nu=-3.00&res=2&wall=slip&fld=q&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.cp2.gp)

Cilindro con Γ = 0, cuya solución exacta es `psi = U y (1 - a^2/r^2)`, con `Cp = 1 - 4 sin^2(theta)` sobre la superficie y fuerza nula.

| Malla | ‖Cp − Cp_exacto‖₁ | ‖·‖₂ | ‖·‖∞ | \|Cl\| | \|Cd\| |
|---|---|---|---|---|---|
| 64 × 30 | 0,12500 | 0,13877 | 0,20153 | 2,8·10⁻¹¹ | 1,5·10⁻¹⁰ |
| 96 × 38 | 0,08333 | 0,09254 | 0,13312 | 9,4·10⁻¹⁰ | 1,3·10⁻¹⁰ |
| 128 × 46 | 0,06250 | 0,06941 | 0,09848 | 9,8·10⁻¹¹ | 1,0·10⁻⁹ |
| 160 × 54 | 0,05002 | 0,05557 | 0,07971 | 1,2·10⁻⁹ | 4,3·10⁻⁹ |
| 192 × 62 | 0,04174 | 0,04640 | 0,06790 | 2,3·10⁻¹⁰ | 3,9·10⁻¹⁰ |

La sustentación y el arrastre no son «aproximadamente» nulos: salen entre 10⁻¹¹ y 10⁻⁹ en las cinco mallas, es decir, **cero a precisión de máquina**. Lo que queda es el error de Cp sobre la pared, repartido sobre un rango que va de 1 a −3: en la malla intermedia supone un 1,6 % de ese rango.

### Orden de convergencia observado

Con solución exacta y cinco mallas se puede medir el orden de convergencia en lugar de suponerlo. Tomando como paso el inverso del número de celdas circunferenciales:

| Refinamiento | Orden en L₁ | en L₂ | en L∞ |
|---|---|---|---|
| 64 → 96 | 1,00 | 1,00 | 1,02 |
| 96 → 128 | 1,00 | 1,00 | 1,05 |
| 128 → 160 | 1,00 | 1,00 | 0,95 |
| 160 → 192 | 0,99 | 0,99 | 0,88 |

El ajuste por mínimos cuadrados sobre las cinco mallas da un **orden global de 0,998 en norma L₂**: primer orden limpio, sin dispersión entre normas ni entre refinamientos.

Ese orden es el esperado y señala exactamente dónde está el cuello de botella. El laplaciano discreto es de segundo orden y la solución ψ lo refleja —su error relativo en el campo es del orden de 10⁻⁴—, pero la velocidad en la pared se recupera de la derivada normal `(ψ_c − ψ_pared)/d_n`, que es una diferencia de **primer orden**. Es esa recuperación, y no la resolución del laplaciano, la que marca el ritmo. Se intentó sustituirla por una fórmula de tres puntos con paso desigual y el resultado empeoró: al dividir por un espesor de primera capa muy pequeño, la extrapolación amplifica el error de ψ más de lo que gana en orden formal.

Conviene subrayar lo que este análisis **no** dice. El orden uno afecta al Cp sobre la superficie; las magnitudes integradas —sustentación, arrastre, circulación— no lo heredan, porque el error de Cp es antisimétrico y se cancela al integrar. Por eso el Cl del NACA 0012 a 6° es idéntico hasta el cuarto decimal en las cinco mallas mientras el Cp de pared aún converge.

### Pendiente de sustentación frente al espesor

Reproducir: [NACA 0012 a 4°, con la circulación medida](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=p&mach=0.8&al=4&U=1&nu=-3.00&res=2&wall=slip&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.gc)

Para un perfil de espesor finito, la teoría da `dCl/dalpha = 2 pi (1 + 0,77 t/c)`, que recupera el 2π de la teoría de perfil delgado cuando el espesor tiende a cero. Barrido de la familia NACA 00xx a α = 4°, malla 128 × 46:

| Perfil | dCl/dα medido | 2π(1 + 0,77 t/c) | Desviación |
|---|---|---|---|
| NACA 0006 | 6,599 | 6,573 | +0,39 % |
| NACA 0009 | 6,757 | 6,719 | +0,56 % |
| NACA 0012 | 6,915 | 6,864 | +0,74 % |
| NACA 0018 | 7,234 | 7,154 | +1,12 % |
| NACA 0024 | 7,558 | 7,444 | +1,53 % |

El acuerdo es excelente y la desviación crece con el espesor, como corresponde a una fórmula que es ella misma una aproximación de perfil delgado. Con la placa plana al 1 % de espesor, que es el caso más próximo al límite teórico, se obtiene **6,394 frente a 2π = 6,283**, un +1,8 % ([abrir ese caso](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=plate&naca=2412&solver=p&mach=0.8&al=4&U=1&nu=-3.00&res=2&wall=slip&fld=v&tp=1&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.gc)).

### Ángulo de sustentación nula

Reproducir: [NACA 2412 a −2°](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=p&mach=0.8&al=-2&U=1&nu=-3.00&res=2&wall=slip&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.gc)

NACA 2412, cuya curvatura del 2 % en x/c = 0,4 da un ángulo de sustentación nula teórico de −2,08°:

| α | Cl |
|---|---|
| −3° | −0,1028 |
| −2° | +0,0180 |
| −1° | +0,1389 |
| 0° | +0,2597 |

Interpolando entre los dos primeros, **α₀ = −2,15°**, a 0,07° del valor teórico. La relación es rigurosamente lineal: los incrementos de Cl entre ángulos consecutivos son 0,1208, 0,1209 y 0,1208.

### Paradoja de d'Alembert

Reproducir: [NACA 0012 a 6°, campo de presión](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=p&mach=0.8&al=6&U=1&nu=-3.00&res=2&wall=slip&fld=q&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.gp)

NACA 0012 a α = 6°, barriendo las cinco mallas:

| Malla | Cd | Cl | Tiempo de cálculo |
|---|---|---|---|
| 64 × 30 | 3,17·10⁻³ | 0,7234 | 0,14 s |
| 96 × 38 | 1,95·10⁻³ | 0,7234 | 0,34 s |
| 128 × 46 | 1,18·10⁻³ | 0,7233 | 0,72 s |
| 160 × 54 | 8,25·10⁻⁴ | 0,7233 | 1,25 s |
| 192 × 62 | 5,41·10⁻⁴ | 0,7233 | 2,29 s |

El arrastre **converge a cero de forma monótona**, dividiéndose por seis entre la malla más gruesa y la más fina: es la paradoja de d'Alembert medida, y lo que queda es puramente error de discretización. La sustentación, en cambio, es idéntica en las cinco mallas hasta el cuarto decimal, un comportamiento que ninguno de los otros dos solvers alcanza.

### Coherencia interna: tres caminos hacia la sustentación

NACA 2412 a 8°, malla 128 × 46, con el volumen de control de 2,32 × 1,32 cuerdas:

| Camino | Cl |
|---|---|
| Integración de la presión en la pared | 1,2204 |
| Balance de cantidad de movimiento sobre el volumen de control | 1,2304 |
| Kutta-Joukowski a partir de la circulación | 1,2210 |

Los tres coinciden dentro del 0,8 %. La coincidencia entre el primero y el tercero es notable: en el barrido de ángulos del NACA 0012 ambos concuerdan **hasta el cuarto decimal** en todos los casos (0,2415 frente a 0,2416 a 2°, 0,4827 frente a 0,4828 a 4°, 0,7233 frente a 0,7235 a 6°), pese a calcularse por vías completamente distintas, una integrando presiones sobre la pared y otra integrando la velocidad a lo largo de un contorno lejano.

En el volumen de control, además, la potencia de los esfuerzos viscosos sale **idénticamente nula**, como corresponde a un modelo sin viscosidad, y el término transitorio aparece como *no aplica*, porque no hay evolución.

### El balance del volumen de control como prueba del método

El flujo potencial es el único de los tres modelos en el que el arrastre del balance tiene un valor exacto conocido de antemano, cero, y eso lo convierte en el mejor banco de pruebas del propio balance integral. Medirlo sacó a la luz un sesgo que en los casos viscosos quedaba oculto: el **cierre de masa imperfecto** del muestreo, de unas tres milésimas, se colaba en el balance de cantidad de movimiento multiplicado por la velocidad incidente y producía un arrastre espurio del mismo orden.

Midiendo el flujo de cantidad de movimiento como déficit respecto a la corriente incidente —resta exactamente cero en el continuo— el sesgo desaparece:

| Caso | Cd del balance antes | Cd del balance ahora | Cd de pared |
|---|---|---|---|
| NACA 2412 potencial, α = 8° | 0,0118 | **−0,0003** | 0,002 |
| NACA 2412 Navier-Stokes, Re = 1000 | 0,167 | 0,166 | 0,149 |
| Cilindro Navier-Stokes, Re = 40 | 1,579 | 1,581 | 1,553 |

En los casos viscosos apenas cambia nada, porque allí la masa ya cerraba al 0,02 %; en potencial, donde el campo es más tenso y el cierre baja al 0,3 %, es la diferencia entre un arrastre de 0,012 y uno nulo. La corrección también mejora los volúmenes pequeños de los casos viscosos, donde el cierre de masa es peor: el rectángulo de 1,04 cuerdas pasa de errar el 46 % en la sustentación a errar el 30 %.

## 11. Calidad de la malla

El generador se ha comprobado sistemáticamente en busca de celdas invertidas o de área negativa, para todas las resoluciones disponibles, ambos solvers y las cuatro geometrías, incluidos los perfiles 0012, 2412, 4412, 6409 y 0024, placas del 1 % al 10 % de espesor, cilindros de D entre 0,2 y 0,6 y proyectiles en todo el rango de los deslizadores.

**Ninguna de las configuraciones accesibles desde la interfaz produce celdas invertidas.** El margen, sin embargo, no es grande: una malla experimental de 256 × 120 con primera celda de 0,0025 cuerdas sí genera 660 celdas invertidas sobre 30 720, y la simulación diverge. Por eso las resoluciones disponibles están acotadas al conjunto validado.

Adicionalmente se ejecutaron simulaciones cortas de estabilidad sobre todas las combinaciones de geometría, resolución y viscosidad extrema (ν entre 0,0004 y 0,05) con pared de deslizamiento, sin ninguna divergencia.

---

## 12. Reproducibilidad

Los resultados se obtuvieron con el motor de cálculo extraído de la página y ejecutado en Node.js, promediando el último 30 % de cada ventana temporal en los casos incompresibles y las últimas iteraciones en los compresibles. Los tiempos de integración fueron de 45 a 150 tiempos convectivos en Navier-Stokes y entre 4 000 y 21 000 iteraciones en Euler, suficientes para que los coeficientes se estabilizaran salvo donde se indica expresamente lo contrario.

Los enlaces de la sección [Reproducir los casos](#reproducir-los-casos) abren el simulador con la configuración de cada caso. Cada uno se guardó además en un fichero JSON con la configuración, los coeficientes, la historia temporal y las distribuciones de Cp y Cf en la pared, incluidos en [`datos/`](../datos). Las gráficas se generan con los scripts [`plot.py`](../plot.py) y [`plot2.py`](../plot2.py) a partir de esos ficheros; `blasius.npy` contiene la solución de semejanza reintegrada.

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
13. Coutanceau, M. y Bouard, R. (1977). *Experimental determination of the main features of the viscous flow in the wake of a circular cylinder in uniform translation. Part 1. Steady flow.* Journal of Fluid Mechanics 79, 231. Medidas experimentales del ángulo de separación y de la posición de los vórtices de la burbuja.
14. Gautier, R., Biau, D. y Lamballais, E. (2013). *A reference solution of the flow over a circular cylinder at Re = 40.* Computers & Fluids. Da `L_w/D = 2,236` y θs = 53,7°. [arXiv:1310.6641](https://arxiv.org/pdf/1310.6641)
15. *Two-dimensional compressible viscous flow around a circular cylinder.* Recoge para Re = 20 los valores `l_a/d = 0,356`, `l_b/d = 0,425`, `l_r/d = 0,921` y θs = 43,7°. [arXiv:1705.09000](https://arxiv.org/pdf/1705.09000)

[← Guía de uso](02-uso.md) · [Índice](../README.md) · [Siguiente: limitaciones →](04-limitaciones.md)

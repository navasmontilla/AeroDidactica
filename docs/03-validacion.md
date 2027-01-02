<a href="../README.md"><img src="img/aerodidactica-logo-compacto.svg" width="200"
     alt="AeroDidáctica"></a>

# Casos de validación

[← Guía de uso](02-uso.md) · [Índice](../README.md) · [Siguiente: limitaciones →](04-limitaciones.md)

Todos los resultados de esta página se han obtenido ejecutando **la propia página**, la misma que se distribuye, en un navegador sin interfaz controlado por un script: el caso se abre con su enlace, se pone en pausa y se avanza paso a paso hasta el tiempo o el número de iteraciones indicado, sin límite de tiempo real. No se ha modificado ninguna ecuación, ningún parámetro del solver ni ninguna función de la página.

Las mallas que aparecen son las mismas que ofrece el deslizador de resolución. Los ficheros de resultados en bruto, con las historias temporales y las distribuciones de pared, se incluyen en la carpeta [`datos/`](../datos) de este repositorio.

## Resumen

La columna **fuente** remite a la lista de [referencias](#referencias) del final de la página. Los casos de Navier-Stokes y Euler se contrastan con datos publicados; los de **flujo potencial**, con la solución analítica exacta, lo que además permite medir el orden de convergencia del método y no solo suponerlo: ver la [sección 10](#10-flujo-potencial). Los balances de energía y la herramienta de Bernoulli se comprueban con la teoría (Oswatitsch, relaciones de choque) o por coherencia interna, y se dan en la malla intermedia.

| Caso | Magnitud | Simulación (malla fina) | Referencia | Desviación | Fuente |
|---|---|---|---|---|---|
| Cilindro NS, Re = 20 | Cd | 2,068 | 2,05 – 2,09 | dentro del rango | [1], [2], [7] |
| Cilindro potencial | Cl y Cd | < 10⁻⁹ | 0 exacto | cero numérico | teoría |
| Cilindro potencial | error L₁ de Cp en la pared, malla 128 × 46 | 0,0021 | 0 | 0,05 % del rango de Cp | teoría |
| NACA 2412 potencial | Cm respecto al centro aerodinámico | −0,0523 | −0,0531 | −1,5 % | perfiles delgados |
| NACA 0012 potencial | dCl/dα | 6,917 | 6,864 | +0,77 % | teoría |
| Placa 1 % potencial | dCl/dα | 6,381 | 2π = 6,283 | +1,6 % | teoría |
| NACA 2412 potencial | α de Cl nulo | −2,15° | −2,08° | 0,07° | teoría |
| Cilindro NS, Re = 40 | Cd | 1,549 | 1,52 – 1,59 | dentro del rango | [1], [2], [7] |
| Cilindro NS, Re = 40 | L/D burbuja (u = 0 en el eje) | 2,20 | 2,24 – 2,35 | −2 % | [13], [14] |
| Cilindro NS, Re = 100 | Cd | 1,329 | 1,41 | −5,8 % | [7], [8] |
| Cilindro NS, Re = 100 | St | 0,160 | 0,164 – 0,166 | −2,7 % | [7], [8] |
| Placa plana NS, Re = 2000 | Cd de fricción | 0,0614 | 0,0594 | +3,4 % | [9] |
| Placa plana NS, Re = 2000 | perfil u(η) | — | Blasius | colapsa hasta η ≈ 3,5 | [9] |
| NACA 0012 NS, Re = 1000, α = 10° | Cl | 0,413; 0,419 (256 × 92) | 0,4188 | −1,5 %; 0,0 % | [3], [4] |
| NACA 0012 NS, Re = 1000, α = 10° | Cd | 0,166 | 0,1651 | +0,5 % | [3], [4] |
| Cilindro Euler, M = 2 | Cp remanso | 1,655 | 1,657 | −0,1 % | [10] |
| Cilindro Euler, M = 2 | Δ/R | 1,32 (512 × 204) | 1,24 | +7 % (correlación empírica) | [6] |
| Cilindro Euler, M = 3 | Δ/R | 0,697 (512 × 204) | 0,649 | +7 % (correlación empírica) | [6] |
| Cilindro Euler, M = 3 | Cp remanso, 512 × 204 | 1,750 | 1,756 | −0,3 % | [10] |
| NACA 0012 Euler, M = 0,8, α = 1,25° | Cl | 0,354 | 0,3520 | +0,6 % | [5] |
| NACA 0012 Euler, M = 0,8, α = 1,25° | Cd | 0,0234 | 0,02263 | +3,3 % | [5] |
| NACA 0012 Euler, M = 0,8, α = 1,25°, 384 × 136 | Cl y Cd | 0,3493 y 0,0226 | 0,3520 y 0,02263 | −0,8 % y 0,0 % | [5] |
| NACA 0012 Euler, M = 0,8, α = 1,25° | x/c del choque, extradós | 0,638 ± 0,006 | 0,6 – 0,65 (cualitativo) | compatible | [11], [12] |
| NACA 0012 Euler, M = 0,5, α = 2° | Cl | 0,276; 0,282 (512 × 204) | 0,2865 | −3,8 %; −1,6 % | [5] |
| NACA 0012 Euler, M = 0,5, α = 2° | Cd | 0,0032; 0,0003 (512 × 204) | 0 | arrastre espurio | [5] |
| Corte lineal, cilindro potencial | máx \|Δu\|/U∞ junto a la pared, 160 × 59 | 0,006 | 0 | 0,5 % de la velocidad | teoría |
| Corte lineal, diamante Euler M = 2 | p/p∞ tras el choque oblicuo | 1,2057 | 1,2091 | −0,3 % | [18] |
| Joukowski, potencial, 128 × 46 o más fina | Cl | — | 8π(R/c)·sen(α + β) | ≤ 0,1 % | exacta |
| Ala elíptica, línea sustentadora | a, α_i y e | — | a₀/(1 + a₀/πAR), constante y 1 | redondeo | exacta |
| 100 alas trapezoidales y elípticas | C_L y C_D,i | — | torbellinos de herradura discretos | ≤ 0,02 % y ≤ 0,07 % | cálculo aparte |
| Puntos críticos, cilindro Re = 40 | ángulo de separación | 53,7° | 53,4 – 54,1° | dentro del rango | [13], [14] |
| Volumen de control, NACA 2412 Re = 1000 | Cl del balance | 0,3907 | 0,3896 (pared) | +0,3 % | autoconsistencia |
| Volumen de control, NACA 2412 Re = 1000 | Cl de Kutta-Joukowski | 0,387 | 0,390 (pared) | −0,6 % | autoconsistencia |
| Volumen de control, NACA 2412 Re = 1000 | Cd del balance | 0,166 | 0,149 (pared) | +11,2 % | autoconsistencia |
| Volumen de control, cilindro Re = 40 | Cd del balance | 1,579 | 1,556 (pared) | +1,5 % | autoconsistencia |
| Volumen de control, NACA 2412 Re = 1000 | conservación de masa | 3,6·10⁻⁴ | 0 | 0,03 % del caudal | autoconsistencia |
| Puntos críticos, cilindro Re = 40 | centro del vórtice a/D | 0,72 | 0,70 – 0,75 | dentro del rango | [13], [14] |
| Puntos críticos, cilindro Re = 20 | ángulo de separación | 43,8° | 43,7 – 44,9° | dentro del rango | [15] |
| Diamante 6 % y 12 %, M = 1,5 – 3 | ángulo del choque oblicuo | — | θ-β-M | ≤ 0,3° (0,6° junto a la deflexión máxima) | [18] |
| Diamante 6 %, M = 2 y 3, α = 0 – 10° | Cl y Cd | — | choque-expansión | ≤ 0,5 % | [18], [19] |
| Proyectil, M = 1,5 – 3 | Cp de remanso | 1,550 – 1,726 | Rayleigh-Pitot | ≤ 1,7 % | [10] |
| Proyectil, M = 1,5 – 3 | separación de la onda de proa | — | Billig | entre las dos cotas | [6] |
| Arranque impulsivo, NACA 0012, α = 5° | Cl(s)/Cl∞ entre s = 2 y 30 | — | Wagner | dentro del 1 – 2,4 % | [16], [17] |
| Arranque impulsivo, NACA 0012, α = 5° | circulación total hasta s = 15 | ≤ 0,3 % de Γ | 0 (Kelvin) | conservada | teoría |
| Energía en VC, NACA 2412 NS, Re = 1000 | residuo de energía cinética | 47 → 28 → 17 % | 0 | baja con la malla: disipación numérica | autoconsistencia |
| Energía en VC, NACA 0012 Euler, M = 0,5 | disipación interior | 1,9·10⁻⁴ | D·U∞ = 2,0·10⁻⁴ | −9 % | Oswatitsch |
| Energía en VC, NACA 0012 Euler, M = 0,8 | flujo de entropía T∞Ṡ | 0,0102 | D·U∞ = 0,0112 | −9 % | Oswatitsch |
| Energía en VC, NACA 2412 potencial | cierre de energía cinética | 1,0·10⁻⁴ | 0 | 1,2 % | Bernoulli |
| Bernoulli, cilindro Euler, M = 2 | p₀/p₀∞ tras el choque de proa | 0,7235 | 0,7209 (choque normal) | +0,4 % | teoría |
| Bernoulli, diamante Euler, M = 2 | p₀/p₀∞ tras el choque oblicuo | 0,9929 | 0,9934 | −0,05 % | teoría |
| Bernoulli, cilindro potencial | Cp₀ a lo largo de la línea | 0,993 – 1,000 | 1 | ≤ 0,8 % | teoría |
| Cilindro giratorio NS, Re = 100, α = 1 | Cl y Cd medios | 2,487 y 1,095 | 2,488 y 1,093 | −0,1 % y +0,2 % | [21] |
| Cilindro giratorio NS, Re = 100 y 200 | giro que apaga el desprendimiento | 1,8–1,9 y 1,9–2 | 1,8 y 1,91 | coincide | [21], [22] |
| Cilindro giratorio NS, Re = 200, α = 2,5 y 3 | Cl | 7,53 y 10,15 | 7,63 y 10,37 | −1,4 % y −2,1 % | [22] |
| Cilindro giratorio NS, Re = 20, α = 0,5 – 3 | Cl | 1,363 – 9,790 | 1,283 – 9,074 | +2 a +8 % | [24] |
| Cilindro giratorio NS, Re = 1000, α = 3 | par sobre el eje | 0,122 | 0,118 | +3,4 % | [23] |
| Cilindro giratorio, potencial | Cl = 2πα | — | 2πα | −0,05 % | teoría |
| Disco actuador, hélice, C_T = 0,5 – 2 | u_disco/U∞ | 1,124 – 1,435 | 1,124 – 1,432 | ≤ 0,2 % | [25] |
| Disco actuador, turbina, C_T ≤ 0,6 | u_disco/U∞ | 0,816 – 0,945 | 0,810 – 0,944 | ≤ 0,7 % | [25] |
| Disco actuador, turbina, C_T = 0,87 (óptimo de Betz) | u_disco/U∞ y C_P | 0,692 y 0,602 | 0,668 y 0,582 | +3,6 % | [25] |
| Disco actuador, volumen de control | empuje recuperado | 0,959 – 0,970 (hélice) | 0,980 | ≤ 2 % | balance |
| Disco actuador potencial, turbina y hélice, C_T ≤ 2 | u_disco/U∞ | 0,6116 – 1,3663 | 0,6118 – 1,3660 | ≤ 0,03 % | [25] |
| Disco actuador potencial, óptimo de Betz | C_P máximo | 0,5925 en C_T ≈ 0,89 | 16/27 = 0,5926 en 8/9 | −0,02 % | [25] |
| Disco actuador potencial, volumen de control | empuje y potencia | J·D y J·Q | J·D y J·Q | ≤ 0,1 % | balance |
| Disco actuador potencial, tubo de corriente a 100 D | ΔEc / J·Q y Δ(ρu²) / J·D | 99,0 – 99,8 % | 100 % con p = p∞ en las caras | ≤ 1,3 % | balance |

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
| Arranque impulsivo | NACA 0012, α = 5°, Re ≈ 2500, deslizamiento | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=i&mach=0.8&al=5&U=1&nu=-3.40&res=1&wall=slip&fld=w&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.25&sv=V&pk=l&k=ai) | [11](#11-arranque-impulsivo-función-de-wagner-y-teorema-de-kelvin) |
| Diamante, choque oblicuo y Ackeret | 6 %, M = 2, α = 4° | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=2&al=4&U=1&nu=-2.8&res=2&wall=slip&fld=M&tp=2&td=6&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=gp) | [12](#12-perfil-en-diamante-choque-oblicuo-prandtl-meyer-y-ackeret) |
| Diamante, M = 3 | 6 %, α = 4° | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=3&al=4&U=1&nu=-2.8&res=2&wall=slip&fld=M&tp=2&td=6&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=gp) | [12](#12-perfil-en-diamante-choque-oblicuo-prandtl-meyer-y-ackeret) |
| Diamante, choque desprendido | 12 %, M = 1,5, α = 8° | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=1.5&al=8&U=1&nu=-2.8&res=2&wall=slip&fld=s&tp=2&td=12&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=gp) | [12](#12-perfil-en-diamante-choque-oblicuo-prandtl-meyer-y-ackeret) |
| Proyectil supersónico | M = 2, α = 0° | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=proj&naca=2412&solver=e&mach=2&al=0&U=1&nu=-2.8&res=2&wall=slip&fld=s&tp=2&td=6&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=gp) | [13](#13-proyectil-presión-de-remanso-onda-de-proa-y-entropía-numérica) |
| Energía en VC, Navier-Stokes | NACA 2412, Re = 1000, α = 8° | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.vc&vcr=33.6,24.3,432.0,251.1&vcv=a) | [15](#15-balance-de-energía-en-el-volumen-de-control) |
| Energía en VC, Euler subsónico | NACA 0012, M = 0,5, α = 2° | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=e&mach=0.5&al=2&U=1&nu=-2.8&res=2&wall=slip&fld=p&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=vc&vcr=33.6,24.3,432.0,251.1&vcv=a) | [15](#15-balance-de-energía-en-el-volumen-de-control) |
| Energía en VC, Euler transónico | NACA 0012, M = 0,8, α = 2° | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=e&mach=0.8&al=2&U=1&nu=-2.8&res=2&wall=slip&fld=M&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=vc&vcr=33.6,24.3,432.0,251.1&vcv=a) | [15](#15-balance-de-energía-en-el-volumen-de-control) |
| Energía en VC, Euler supersónico | Diamante 6 %, M = 2, α = 4° | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=2&al=4&U=1&nu=-2.8&res=2&wall=slip&fld=M&tp=2&td=6&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=vc&vcr=33.6,24.3,432.0,251.1&vcv=s) | [15](#15-balance-de-energía-en-el-volumen-de-control) |
| Energía en VC, potencial | NACA 2412, α = 8° | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=p&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=slip&fld=q&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.vc&vcr=33.6,24.3,432.0,251.1&vcv=s) | [15](#15-balance-de-energía-en-el-volumen-de-control) |
| Bernoulli, potencial | cilindro, línea central y desviada | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=p&mach=0.8&al=0&U=1&nu=-3.00&res=2&wall=slip&fld=q&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.br&brs=20,135,20,100) | [16](#16-ecuación-de-bernoulli-a-lo-largo-de-líneas-de-corriente) |
| Bernoulli, Navier-Stokes | NACA 2412, Re = 1000, α = 8° | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=T&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.br&brs=20,145,20,95) | [16](#16-ecuación-de-bernoulli-a-lo-largo-de-líneas-de-corriente) |
| Bernoulli, Euler subsónico | cilindro, M = 0,5 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=e&mach=0.5&al=0&U=1&nu=-2.8&res=2&wall=slip&fld=p&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.br&brs=20,135) | [16](#16-ecuación-de-bernoulli-a-lo-largo-de-líneas-de-corriente) |
| Bernoulli, Euler supersónico | cilindro, M = 2 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=e&mach=2&al=0&U=1&nu=-2.8&res=2&wall=slip&fld=M&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.br&brs=20,135,20,95) | [16](#16-ecuación-de-bernoulli-a-lo-largo-de-líneas-de-corriente) |
| Bernoulli, Euler supersónico | diamante 6 %, M = 2, α = 4° | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=2&al=4&U=1&nu=-2.8&res=2&wall=slip&fld=k&tp=2&td=6&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.br&brs=20,150,20,120) | [16](#16-ecuación-de-bernoulli-a-lo-largo-de-líneas-de-corriente) |
| Cilindro giratorio, Navier-Stokes | Re = 100, α = 1 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-2.40&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=1&k=sl.pt.fx.sd) | [17](#17-cilindro-giratorio-efecto-magnus) |
| Cilindro giratorio, Navier-Stokes | Re = 200, α = 3 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-2.70&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=3&k=sl.pt.fx) | [17](#17-cilindro-giratorio-efecto-magnus) |
| Cilindro giratorio, Navier-Stokes | Re = 20, α = 3 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-1.70&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=3&k=sl.pt.fx) | [17](#17-cilindro-giratorio-efecto-magnus) |
| Cilindro giratorio, potencial | α = 2,5, puntos de remanso | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=p&mach=0.8&al=0&U=1&nu=-3.00&res=2&wall=slip&fld=p&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=2.5&k=sl.pt.fx.cp2) | [17](#17-cilindro-giratorio-efecto-magnus) |
| Disco actuador, hélice | C_T = 1 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=disk&naca=2412&solver=e&mach=0.3&al=0&U=1&nu=-3.00&res=1&wall=slip&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&dm=h&dct=1&k=sl.pt) | [18](#18-disco-actuador) |
| Disco actuador, turbina | C_T = 0,89 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=disk&naca=2412&solver=e&mach=0.3&al=0&U=1&nu=-3.00&res=1&wall=slip&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&dm=t&dct=0.89&k=sl.pt) | [18](#18-disco-actuador) |
| Disco actuador, volumen de control | hélice, C_T = 1 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=disk&naca=2412&solver=e&mach=0.3&al=0&U=1&nu=-3.00&res=1&wall=slip&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&dm=h&dct=1&k=sl.pt.vc&vcr=57.6,29.4,249.6,240.6) | [18](#18-disco-actuador) |
| Disco actuador potencial, turbina | C_T = 0,89 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=disk&naca=2412&solver=p&mach=0.3&al=0&U=1&nu=-3.00&res=2&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=v&dm=t&dct=0.89&k=sl.pt) |
| Disco actuador potencial, hélice | C_T = 2 | [abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=disk&naca=2412&solver=p&mach=0.3&al=0&U=1&nu=-3.00&res=2&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=u&dm=h&dct=2&k=sl.pt) |

Los enlaces apuntan a la versión publicada en GitHub Pages y funcionan igual sobre una copia local del archivo, sustituyendo la parte anterior al `#`. Dentro del visor de artefactos de Claude la dirección no conserva estos parámetros.

Dos salvedades sobre los valores: el deslizador de viscosidad avanza en pasos de 0,05 en el exponente, de modo que los casos nominales de Re = 100 y Re = 2000 quedan en Re = 100,5 y Re = 1995, una diferencia sin efecto apreciable sobre los resultados. Y conviene dejar correr cada caso: los de Navier-Stokes necesitan varias decenas de tiempos convectivos y los de Euler varios miles de iteraciones antes de que los coeficientes se estabilicen, tal como se indica en cada sección.

---

## 1. Cilindro, Navier-Stokes, pared sin deslizamiento

Es el caso de referencia por excelencia para un solver incompresible, por la cantidad de datos publicados. Se usa D = 0,4 y U∞ = 1, variando ν para fijar el Reynolds. Los valores de referencia proceden de Tritton (1959), Dennis y Chang (1970) y de varios estudios numéricos recientes de fronteras inmersas y Boltzmann en red, que coinciden entre sí dentro de las bandas indicadas.

### Coeficiente de arrastre

| Re | 64 × 30 | 128 × 46 | 192 × 62 | Referencia |
|---|---|---|---|---|
| 20 | 2,098 | 2,074 | 2,068 | 2,05 – 2,09 |
| 40 | 1,586 | 1,557 | 1,549 | 1,52 – 1,59 |
| 100 (medio) | 1,317 | 1,326 | 1,329 | ≈ 1,41 |

![Convergencia de malla del cilindro](img/cyl_ns_convergencia.png)

A Re = 20 y 40 el acuerdo es muy bueno ya con la malla más gruesa: el arrastre baja de forma monótona al refinar, en torno a un 2 % entre la malla gruesa y la fina, y queda dentro de la dispersión entre las propias referencias con las tres mallas a Re = 40 y con las dos más finas a Re = 20 (la gruesa se pasa un 0,4 %). El contorno a 25 diámetros sube el Cd un 2 %, por bloqueo ([sección 21](#la-condición-de-salida-de-navier-stokes)). A Re = 100 el arrastre queda un 6 % bajo y apenas aumenta al refinar (1,328 en la 256 × 92): el déficit no es de resolución.

### Estructura de la estela

| Re = 40 | 64 × 30 | 128 × 46 | 192 × 62 | Referencia |
|---|---|---|---|---|
| Ángulo de separación (desde el punto trasero) | 53,4° | 52,0° | 53,4° | ≈ 53° |
| Longitud de recirculación L/D, última celda con u < 0 | 1,85 | 2,02 | 2,04 | — |
| Longitud de recirculación L/D, interpolando u = 0 en el eje | 1,96 | 2,16 | 2,20 | 2,24 – 2,35 |

El ángulo de separación acierta en todas las mallas. La longitud de la burbuja de recirculación es la magnitud más sensible de este caso. La primera fila es la distancia hasta el centro de la última celda del eje con u < 0, y por construcción se queda corta hasta en una celda, que en esa zona mide 0,38 D en la malla gruesa y 0,21 D en la fina. La segunda interpola el punto en que u cambia de signo y es la buena: converge a 2,21 en la malla 256 × 92, un 1 % por debajo del rango publicado. En la [sección 8](#8-topología-del-flujo-puntos-de-remanso) se mide de una tercera forma, con la posición de la silla que detecta la herramienta. A Re = 20 la interpolación da 0,89, 0,92 y 0,92, dentro de las referencias (0,92 – 0,95) en las dos mallas finas.

### Distribución de presiones

![Cp en la pared del cilindro](img/cyl_cp.png)

La distribución de Cp es prácticamente insensible a la malla, con un valor de remanso de 1,31 a Re = 20 y 1,18 a Re = 40, y succión máxima en torno a los 90-100° desde el remanso.

### Desprendimiento de vórtices, Re = 100

![Historia temporal y deslizamiento](img/cyl_slip_hist.png)

El flujo se desestabiliza y desarrolla una calle de Kármán regular, como corresponde a Re = 100 (el umbral está en Re ≈ 47).

| | 64 × 30 | 128 × 46 | 192 × 62 | Referencia |
|---|---|---|---|---|
| Strouhal | 0,153 | 0,158 | 0,160 | 0,164 – 0,166 |
| Amplitud de Cl | 0,278 | 0,319 | 0,322 | ≈ 0,33 |

El Strouhal converge de forma monótona hacia el valor publicado y se queda a un 3 % en la malla más fina. La amplitud de la oscilación de Cl coincide con los valores de la bibliografía.

**Cómo reproducirlo en la aplicación:** geometría cilindro, D = 0,4, U∞ = 1, pared sin deslizamiento, ν = 0,004 para Re = 100. El desprendimiento tarda unas 20 unidades de tiempo adimensional en arrancar.

---

## 2. Cilindro, Navier-Stokes, pared con deslizamiento

Este caso no tiene datos experimentales directos, pero sí una referencia teórica: para un cilindro con deslizamiento libre a Reynolds alto, el arrastre tiende a Cd = 16π/Re, que proviene de la disipación viscosa en el flujo potencial.

| Re | Cd simulado (128 × 46) | 16π/Re |
|---|---|---|
| 40 | 0,863 | 1,257 |
| 100 | 0,446 | 0,503 |
| 200 | 0,266 | 0,251 |
| 500 | 0,144 | 0,101 |

Convergencia de malla a Re = 200: 0,317 (64 × 30), 0,266 (128 × 46) y 0,251 (192 × 62).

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
| 64 × 30 | 0,0717 | 0,0651 | 0,0594 | +9,6 % |
| 128 × 46 | 0,0707 | 0,0624 | 0,0594 | +5,0 % |
| 192 × 62 | 0,0703 | 0,0614 | 0,0594 | +3,4 % |

El arrastre de fricción, obtenido integrando Cf sobre ambas caras, converge monótonamente hacia el valor de Blasius y se queda a un 3,4 % en la malla más fina. La malla gruesa, con la primera celda a 0,01 cuerdas, apenas resuelve la capa límite de un Reynolds de 2000 y se desvía casi un 10 %: es la malla que conviene evitar cuando lo que se mide es la fricción. La diferencia entre el arrastre total y el de fricción, unas 0,009 unidades, es el **arrastre de presión** debido al espesor finito y a los bordes redondeados, que la solución de Blasius no contempla.

### Fricción local

| x/c | Cf simulado (192 × 62) | Blasius | Cociente |
|---|---|---|---|
| 0,25 | 0,0296 | 0,0297 | 0,997 |
| 0,50 | 0,0223 | 0,0210 | 1,061 |
| 0,75 | 0,0199 | 0,0171 | 1,158 |

El panel (b) de la figura muestra `Cf·√Re_x`, que para Blasius vale 0,664 en todo el dominio. La simulación lo reproduce bien en el tramo central y se desvía en los dos extremos, por motivos distintos y ambos esperables:

- **Cerca del borde de ataque** la capa límite es más delgada que la primera celda y está infrarresuelta, de modo que Cf queda por debajo. La hipótesis de Blasius de placa semiinfinita tampoco vale sobre un borde redondeado.
- **Aguas abajo** el espesor finito del cuerpo acelera el flujo exterior: la velocidad en el borde de la capa límite alcanza `U_e/U∞ = 1,033` en lugar de 1. Como Cf escala aproximadamente con `U_e` elevado a 3/2, ese 3,3 % de exceso de velocidad justifica buena parte de la desviación observada. El resto proviene del gradiente de presión favorable, que la solución de Blasius excluye por definición.

### Perfiles de velocidad

El panel (c) compara los perfiles medidos en x/c = 0,25, 0,50 y 0,75 con la solución de Blasius, en la variable de semejanza `η = y·√(U∞/νx)`. Los tres perfiles **colapsan sobre una única curva**, que es la propiedad esencial de la solución de semejanza, y siguen a Blasius de forma muy ajustada hasta η ≈ 3,5. Por encima, la velocidad simulada supera a la teórica porque tiende a `U_e` y no a U∞, por la razón ya indicada.

Este caso es el que mejor se presta a usar en clase como comprobación: el colapso de los perfiles y el valor 0,664 son resultados que el alumnado puede verificar por sí mismo moviendo el punto de medida.

---

## 4. NACA 0012, Navier-Stokes, Re = 1000, α = 10°

Caso laminar bien documentado por Kurtulus, con malla fina de 248 000 elementos en Fluent: Cl = 0,4188 y Cd = 0,1651. La referencia independiente de Mittal y Tezduyar da 0,4192 y 0,1647.

| | 64 × 30 | 128 × 46 | 192 × 62 | Kurtulus |
|---|---|---|---|---|
| Cl | 0,397 | 0,401 | 0,413 | 0,4188 |
| Cd | 0,172 | 0,166 | 0,166 | 0,1651 |

![NACA 0012 a Re = 1000](img/naca_ns.png)

El arrastre coincide con la referencia dentro del 1 % en las dos mallas más finas. La sustentación queda un 1,5 % baja en la malla fina, y con la 256 × 92 coincide con la referencia: 0,419. A este Reynolds y ángulo el flujo empieza a ser oscilatorio: la amplitud de Cl pasa de 0,0001 en la malla gruesa a 0,028 en la fina, de modo que la malla fina capta una inestabilidad que la gruesa amortigua. La media se ha tomado sobre el último 30 % de una ventana de 40 tiempos convectivos.

Obsérvese que este caso ilustra bien una advertencia de la guía de uso: a Re = 1000 el Cl es del orden de 0,4 para α = 10°, mientras que la teoría de perfiles delgados predice 2π·α ≈ 1,10. La diferencia no es un error numérico, sino el efecto de una capa límite muy gruesa y parcialmente separada.

---

## 5. Cilindro, Euler compresible, régimen supersónico

Dos referencias independientes: la presión de remanso detrás de una onda de choque normal, dada por la relación de Rayleigh-Pitot (teoría exacta), y la distancia de la onda de proa, dada por la correlación empírica de Billig (Ambrosio y Wortman),

```
Δ/R = 0,386 · exp( 4,67 / M∞² )
```

| M = 2 | 64 × 33 | 128 × 51 | 192 × 68 | Teoría |
|---|---|---|---|---|
| Cp de remanso | 1,651 | 1,665 | 1,655 | 1,657 |
| Δ/R | 1,284 | 1,319 | 1,304 | 1,241 |
| Cd | 1,449 | 1,454 | 1,448 | — |

A M = 3 con la malla 128 × 51: Cp de remanso 1,764 frente a 1,756 teórico, y Δ/R = 0,702 frente a 0,649.

![Cilindro Euler supersónico](img/cyl_euler.png)

La presión de remanso cae a menos del 0,5 % del valor exacto en todas las mallas. La onda de proa queda entre un 3 y un 6 % por delante de la correlación empírica a M = 2, y un 8 % a M = 3. En estas mallas esa diferencia es menor que una celda, que mide allí 0,2 R en la malla media, pero **no es un error de malla**: con las mallas finas ([sección 21](#21-núcleo-en-c-y-mallas-finas)) la distancia converge a 1,32 a M = 2 y a 0,697 a M = 3, un 7 % por encima en los dos casos, con celdas de 0,05 R. Es la diferencia entre la solución de Euler bidimensional calculada y una correlación ajustada a experimentos. La posición se toma donde la presión cruza la mitad del salto teórico, interpolando entre los centros de celda. En la versión anterior de esta tabla se tomaba el centro de la primera celda por encima de ese umbral, y el acuerdo casi exacto de entonces, 1,241 en la malla fina, era en parte suerte de esa cuantización: con el mismo criterio, las mallas actuales dan 1,05, 1,28 y 1,21. El arrastre es además prácticamente insensible a la malla, lo que indica que está dominado por el salto de presión a través del choque, que el esquema captura bien. Lo que sí mejora al refinar es la definición del choque: el Mach máximo en la zona de expansión pasa de 3,27 a 3,90.

**Cómo reproducirlo:** solver Euler, geometría cilindro, D = 0,4, M = 2. Conviene ver el campo de schlieren numérico o el de Mach local.

---

## 6. NACA 0012, Euler compresible

Casos del *High-Order CFD Workshop*, con soluciones de referencia calculadas con un método Galerkin discontinuo de alto orden y adaptación de malla: para M = 0,8 y α = 1,25°, Cl = 0,3520 y Cd = 0,02263; para M = 0,5 y α = 2°, Cl = 0,2865 y Cd ≈ 0 (2,1·10⁻⁶).

| | 64 × 33 | 128 × 51 | Referencia |
|---|---|---|---|
| M = 0,8: Cl | 0,3549 | 0,3561 | 0,3520 |
| M = 0,8: Cd | 0,0285 | 0,0244 | 0,0226 |
| M = 0,5: Cl | 0,2663 | 0,2756 | 0,2865 |
| M = 0,5: Cd | 0,0109 | 0,0032 | 0 |

![NACA 0012 Euler](img/naca_euler.png)

El caso transónico queda bien en ambas magnitudes, con Cl un 1 % por encima de la referencia en las dos mallas: la [sección 7](#7-convergencia-del-caso-transónico-y-posición-del-choque) lo analiza en las ocho resoluciones. La gráfica de Cp muestra con claridad el choque fuerte del extradós, en torno a x/c = 0,64, y el más débil del intradós, cerca de x/c = 0,33, ambos en zonas donde Cp supera el valor sónico Cp\*.

El **caso subsónico es el punto débil del solver compresible**. La paradoja de d'Alembert exige arrastre nulo, y se obtiene 0,0109 y 0,0032 en las dos mallas. El valor cae por un factor 3,4 al duplicar la resolución, cercano a la convergencia de segundo orden esperada, y sigue bajando en las mallas finas, hasta 0,0009 en la 256 × 102 y 0,0003 en la 512 × 204 ([sección 21](#21-núcleo-en-c-y-mallas-finas)), pero en las mallas de uso habitual es apreciable: proviene de la disipación numérica del esquema HLL, que genera una estela artificial e impide recuperar la presión detrás del cuerpo. En el cilindro a M = 0,38 el mismo efecto da Cd = 0,148 y 0,038 en las mallas gruesa y media.

**Conclusión práctica:** el solver compresible es fiable para arrastre de onda y posición de choques, pero no debe usarse para cuantificar arrastre en régimen subsónico, salvo en las mallas finas y sabiendo que lo que queda, menos de 0,001, es error.

### Influencia del contorno exterior

Durante esta validación se descubrió que el dominio de 10 cuerdas, heredado del solver incompresible, era insuficiente en Euler:

| M = 0,8, malla 128 | Contorno a 10 c | a 25 c | a 40 c | Referencia |
|---|---|---|---|---|
| Cl | 0,3228 | 0,3490 | 0,3561 | 0,3520 |
| Cd | 0,0223 | 0,0239 | 0,0244 | 0,0226 |

Con el contorno a 10 cuerdas el Cl queda un 8 % por debajo de la referencia; a 25 y a 40 cuerdas, dentro del 1,2 %, y el cambio de 25 a 40, un 2 %, ya es del orden del error de malla. Como consecuencia, **el radio exterior del solver compresible es de 40 cuerdas**, con un 10 % más de capas radiales, lo que supone un coste adicional de cálculo de aproximadamente el 10 %. Los resultados de las tablas anteriores corresponden ya a esa versión.

> **Corrección de esta tabla.** En su primera versión los radios efectivos eran de 6,3 y 23,7 cuerdas, no de 10 y 40: el suavizado laplaciano de la malla encogía el contorno exterior, y eso hacía parecer que el error a «10 cuerdas» era del 18 %. La malla se reescala ahora tras el suavizado y la tabla se ha rehecho con los radios reales.

En los modelos incompresibles el contorno sigue a 10 cuerdas. En el potencial se ha medido que llevarlo a 25 cuerdas cambia el Cl en menos de un 0,05 %, gracias a la condición de vórtice lejano ([modelo](01-modelo.md)). En Navier-Stokes estacionario, pasar de 10 a 40 cuerdas cambia el Cl del NACA 0012 a 10° un 0,9 % y el Cd del cilindro a Re = 40 un 1,9 % ([sección 21](#la-condición-de-salida-de-navier-stokes)); en el arranque impulsivo, pasar de 10 a 30 cambia el Cl en t U/c = 25 un 2 % ([sección 11](#11-arranque-impulsivo-función-de-wagner-y-teorema-de-kelvin)).

---

## 7. Convergencia del caso transónico y posición del choque

El caso NACA 0012 a M∞ = 0,8 y α = 1,25° se ha repetido en **las ocho resoluciones** que ofrece la aplicación en Euler: con 40 000 iteraciones en las cinco primeras, más que suficientes para que Cl y Cd se estabilicen, y con el arranque de gruesa a fina y entre 14 000 y 30 000 iteraciones más en las tres finas. Además de los coeficientes se ha localizado la onda de choque, definida como la cara de pared donde Cp da el mayor salto a lo largo de la superficie.

| Malla | Celdas | Cl | Cd | x/c choque extradós | x/c choque intradós | ΔCp extradós | Mach máximo |
|---|---|---|---|---|---|---|---|
| 64 × 33 | 2 112 | 0,3549 | 0,02845 | 0,645 | 0,355 | 0,67 | 1,351 |
| 96 × 42 | 4 032 | 0,3563 | 0,02554 | 0,629 | 0,340 | 0,73 | 1,360 |
| 128 × 51 | 6 528 | 0,3561 | 0,02436 | 0,645 | 0,332 | 0,66 | 1,365 |
| 160 × 59 | 9 440 | 0,3551 | 0,02379 | 0,636 | 0,346 | 0,74 | 1,368 |
| 192 × 68 | 13 056 | 0,3542 | 0,02337 | 0,645 | 0,339 | 0,61 | 1,371 |
| 256 × 102 | 26 112 | 0,3515 | 0,02297 | 0,633 | 0,343 | 0,60 | 1,373 |
| 384 × 136 | 52 224 | 0,3493 | 0,02262 | 0,637 | 0,339 | 0,76 | 1,375 |
| 512 × 204 | 104 448 | 0,3466 | 0,0224 | 0,639 | 0,343 | 0,66 | 1,376 |
| **Referencia [5]** | adaptativa | **0,3520** | **0,02263** | — | — | — | — |

![Convergencia del caso transónico](img/transonico_convergencia.png)

### Coeficientes

El **arrastre de onda baja de forma monótona**: su exceso pasa del 26 % en la malla más gruesa al 3,3 % en la 192 × 68, coincide con la referencia en la 384 × 136 y queda un 1 % por debajo en la más fina. Es el comportamiento esperado: depende de la intensidad del choque, que el esquema capta cada vez mejor.

La **sustentación** no tiene una tendencia tan limpia: sube de la malla gruesa a la segunda y desde ahí baja al refinar. En las cinco primeras mallas queda entre un 0,6 y un 1,2 % por encima de la referencia, la cruza en la 256 × 102 y en la 512 × 204 está un 1,5 % por debajo. Ese déficit es del **dominio**, no de la malla: el contorno está a 40 cuerdas y no lleva corrección de vórtice. Alejándolo, en la 256 × 102, el Cl pasa de 0,3515 a 0,3575 con 80 cuerdas y a 0,3604 con 150, y el Cd de 0,0230 a 0,0233 y 0,0235; en la 128 × 51 los aumentos son los mismos (0,3561, 0,3621 y 0,3647). El buen acuerdo de las mallas medias se debe, por tanto, a que los dos errores, el de la malla (que sube el Cl) y el del dominio (que lo baja), se compensan en parte: un acuerdo aislado no demuestra precisión; solo la tendencia al refinar lo hace. En conjunto, la incertidumbre del Cl transónico es del orden del 2 %.

El Mach máximo alcanzado en la zona supersónica crece de 1,351 a 1,376 y se estabiliza, lo que indica que la expansión del extradós sí está convergiendo.

### Posición del choque

![Distribuciones de Cp en las ocho mallas](img/transonico_cp.png)

La figura muestra cómo el choque se vuelve más abrupto al refinar: en la malla gruesa el salto de Cp se reparte sobre varias celdas y en la fina ocupa prácticamente una.

**Ninguno de los dos choques converge de forma monótona**: el del extradós oscila entre 0,629 y 0,645 y el del intradós entre 0,332 y 0,355. La razón es que la posición detectada está cuantizada por el tamaño de celda, que en esa zona baja de 0,022 a 0,015 cuerdas en las cinco primeras mallas y a 0,006 en la más fina. Por eso **no se ha aplicado extrapolación de Richardson**, que sería engañosa sobre datos no monótonos; en su lugar se da el valor medio de las cinco mallas más finas con su dispersión, que se estrecha al refinar: **x/c = 0,638 ± 0,006** en el extradós y **x/c = 0,342 ± 0,003** en el intradós.

### Comparación con la literatura

Para los coeficientes, la referencia es la solución de alto orden con adaptación de malla del *High-Order CFD Workshop* [5], y el acuerdo es el indicado en la tabla.

Para la **posición del choque, la comparación solo puede ser cualitativa**. Este caso es un test clásico y aparece reproducido en numerosas publicaciones, pero las fuentes consultadas presentan la distribución de Cp en forma gráfica sin tabular la posición del choque: describen un choque fuerte en el extradós y otro débil en el intradós, situados respectivamente en torno a x/c ≈ 0,6 y x/c ≈ 0,35 [11], [12]. Los valores obtenidos, 0,638 y 0,342, son compatibles con ese rango, pero **esta parte debe entenderse como verificación de convergencia interna y no como validación frente a un dato publicado**. Una comparación cuantitativa exigiría digitalizar una curva de Cp de referencia, algo que queda pendiente.

---

## 8. Topología del flujo: puntos de remanso

La detección automática de puntos críticos se ha contrastado con la geometría de la burbuja de recirculación del cilindro, que está medida experimentalmente y tabulada en numerosos trabajos. Las cuatro magnitudes clásicas son el ángulo de separación θs medido desde el punto trasero, la longitud de la burbuja `L` desde la superficie trasera hasta donde se cierra, la distancia a desde esa superficie al centro de los vórtices y la separación b entre los dos centros.

En el simulador, L se obtiene de la posición de la **silla** y a y b de la de los **vórtices**, de modo que comparar estas cifras valida a la vez el campo de velocidad y el algoritmo de detección.

### Re = 20

| | 64 × 30 | 128 × 46 | 192 × 62 | Referencias |
|---|---|---|---|---|
| θs (°) | 43,6 | 43,8 | 43,8 | 43,7 – 44,9 |
| L/D | 0,85 | 0,93 | 0,92 | 0,92 – 0,95 |
| a/D | 0,33 | 0,38 | 0,37 | 0,33 – 0,36 |
| b/D | 0,42 | 0,39 | 0,44 | 0,425 |

### Re = 40

| | 64 × 30 | 128 × 46 | 192 × 62 | Referencias |
|---|---|---|---|---|
| θs (°) | 53,6 | 53,6 | 53,7 | 53,4 – 54,1 |
| L/D | 1,85 | 2,02 | 2,24 | 2,24 – 2,35 |
| a/D | 0,66 | 0,73 | 0,72 | 0,70 – 0,75 |
| b/D | 0,58 | 0,55 | 0,61 | 0,58 – 0,60 |

Las referencias son las medidas experimentales de Coutanceau y Bouard [13], la solución numérica de referencia de Gautier y colaboradores para Re = 40 [14] y la recopilación de datos para Re = 20 de [15].

### Qué se concluye

El **ángulo de separación acierta en todas las mallas y a los dos Reynolds**, con desviaciones de pocas décimas de grado, y es además la magnitud que antes converge. La posición de los vórtices también cae dentro del rango publicado o muy cerca: a/D y b/D coinciden a Re = 40 en las dos mallas más finas y quedan a menos de un 5 % a Re = 20, donde la burbuja es pequeña y la discretización pesa más.

La **longitud de la burbuja es la magnitud que más depende de la malla**: en la gruesa sale corta a los dos Reynolds, un 8 % a Re = 20 y un 17 % a Re = 40, y en la fina entra en el rango publicado, 0,92 a Re = 20 y 2,24 a Re = 40. Hay además una ligera falta de monotonía entre mallas, porque los puntos críticos se sitúan en el centro de la celda que los contiene, sin interpolar, de modo que su posición está cuantizada por el tamaño local de malla: en la fina, 0,2 D donde se cierra la burbuja a Re = 40. Por eso el 2,24 de la tabla hay que leerlo como 2,24 ± 0,1. Interpolando la velocidad en el eje salen 1,96, 2,16 y 2,20 en las tres mallas y 2,21 en la 256 × 92 ([sección 1](#estructura-de-la-estela)): la burbuja converge a un valor un 1 o 2 % por debajo del extremo inferior de las referencias.

El resultado más sólido no es numérico sino cualitativo: **la topología detectada es idéntica en las seis simulaciones**, siempre siete puntos críticos, dos remansos, dos separaciones, dos vórtices y una silla, que es exactamente la estructura de libro de la burbuja laminar. El recuento cumple además la regla topológica de Hunt y colaboradores [29], que en un plano con un solo cuerpo obliga a que (vórtices + nodos) − (sillas + ½ · puntos de pared) = −1, contando cada remanso o separación de la pared como media silla: aquí, 2 − (1 + ½ · 4) = −1. El algoritmo no produjo falsos positivos ni perdió ningún punto en ninguna de las mallas ni de las geometrías probadas.

**Reproducir este caso:** [abrir el cilindro a Re = 40 con los puntos de remanso activados](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=i&mach=0.8&al=0&U=1&nu=-2.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.gp.fx.cp2)

---

## 9. Balance en volumen de control

El análisis integral se contrasta consigo mismo: la fuerza sobre el cuerpo se obtiene por dos caminos independientes, integrando sobre la pared y aplicando la ecuación integral de cantidad de movimiento sobre un contorno que encierra el cuerpo. Caso base NACA 2412, Re = 1000, α = 8°.

### Dependencia del tamaño del volumen

Malla 128 × 46, rectángulos centrados en el perfil, salvo el de 2,32 × 1,32 cuerdas, que es el del enlace y queda desplazado hacia la estela:

| Volumen (cuerdas) | Cl balance | Cl pared | Desv. | Cd balance | Cd pared | Desv. |
|---|---|---|---|---|---|---|
| 1,04 × 0,66 | 0,3886 | 0,3894 | −0,2 % | 0,156 | 0,149 | +4,7 % |
| 1,40 × 0,81 | 0,3886 | 0,3895 | −0,2 % | 0,172 | 0,149 | +15,5 % |
| 1,85 × 1,06 | 0,3895 | 0,3896 | 0,0 % | 0,170 | 0,149 | +14,0 % |
| 2,32 × 1,32 | 0,3907 | 0,3896 | +0,3 % | 0,166 | 0,149 | +11,2 % |
| 2,62 × 1,40 | 0,3905 | 0,3894 | +0,3 % | 0,165 | 0,149 | +10,4 % |

La sustentación del balance queda dentro del 0,3 % de la de pared en todos los volúmenes, también en el más ajustado, de 1,04 cuerdas, siempre que encierre el perfil entero.

> **Corrección de esta tabla.** En su primera versión el rectángulo de 1,04 cuerdas se había centrado en el mismo punto que el del enlace, desplazado hacia la estela, de modo que cortaba el borde de ataque: daba un error del 30 % que se presentó como el peor de la validación. No era un defecto del balance, sino de la colocación del volumen.

El arrastre se estabiliza en torno a 0,165 en los volúmenes grandes, con una diferencia sistemática del 10–11 % respecto al valor de pared. No es ruido: es cancelación. El arrastre resulta de restar la fuerza de presión al flujo de cantidad de movimiento, dos términos de magnitud comparable, de manera que un error relativo del 1 % en cada uno deja un 10 % en la diferencia. La sustentación no sufre ese problema porque sus dos aportaciones se suman. Que el volumen más ajustado dé el arrastre más próximo, un 4,7 %, se debe a que su lado posterior corta la estela muy cerca del borde de salida, antes de que la difusión numérica la ensanche.

### Convergencia de malla

Volumen de 2,32 × 1,32 cuerdas:

| Malla | Cl balance | Cl pared | Cd balance | Cd pared | Desv. Cd |
|---|---|---|---|---|---|
| 64 × 30 | 0,4309 | 0,4299 | 0,184 | 0,159 | +16,2 % |
| 128 × 46 | 0,3907 | 0,3896 | 0,166 | 0,149 | +11,2 % |
| 192 × 62 | 0,4099 | 0,4080 | 0,158 | 0,151 | +4,7 % |

Al refinar, la diferencia en el arrastre cae a un tercio, lo que confirma que se trata de error de discretización y no de un defecto del planteamiento. En la malla fina el flujo ya no es del todo estacionario y desprende vórtices débiles; el balance se lee entonces con dos pasos entre lecturas, para que el término transitorio corresponda al instante y no a una media.

### Reparto de la sustentación según la forma del volumen

El balance en el eje vertical separa la sustentación en flujo de cantidad de movimiento y fuerza de presión sobre las fronteras del volumen:

| Volumen (cuerdas) | Flujo de momento | Presión | Cl total | Cl pared |
|---|---|---|---|---|
| 2,32 × 1,32 | 0,142 (36 %) | 0,249 (64 %) | 0,391 | 0,390 |
| 2,63 × 0,63 | 0,049 (13 %) | 0,341 (87 %) | 0,390 | 0,390 |

El total es el mismo y el reparto no: depende de dónde se colocan las fronteras del volumen, y por sí solo no dice nada sobre el origen físico de la sustentación.

### Otras comprobaciones

Conservación de masa sobre el contorno: `Σṁ` = 3,6·10⁻⁴ frente a un caudal de 1,27, esto es, un 0,03 %.

Kutta-Joukowski a partir de la circulación sobre el mismo contorno: Cl = 0,387 frente a 0,390 de pared, un −0,6 %. Es un tercer camino independiente de los otros dos.

El balance de energía mecánica da una disipación interior de 0,0690 frente a `D·U∞` = 0,0746, es decir el 92 %. La diferencia no es error: la igualdad entre disipación y potencia de arrastre solo vale para un volumen que contenga toda la estela hasta relajarse, y este rectángulo deja salir por su lado derecho el déficit de energía cinética que aún no se ha degradado. Sobre el cilindro a Re = 40, cuya estela es más energética, la fracción baja al 72 % (0,2226 frente a 0,3112). La potencia de los esfuerzos viscosos en el contorno, que es el término que cierra ese balance, vale −1,3·10⁻⁴ en el perfil y +7,4·10⁻³ en el cilindro.

### Cuerpo romo frente a cuerpo fuselado

Cilindro a Re = 40 con un volumen de 5,74 × 3,11 diámetros, flujo estacionario:

| Magnitud | Volumen de control | Integración en pared | Diferencia |
|---|---|---|---|
| Cd | 1,579 | 1,556 | +1,5 % |
| Cl | 0,004 | 0,000 | ambos nulos por simetría |
| Cierre de masa `Σṁ` | 9,2·10⁻⁴ | 0 | 0,09 % del caudal |
| Término transitorio | 3·10⁻⁷ | 0 | nulo, como corresponde a flujo estacionario |

El contraste con el perfil es la mejor prueba de que la discrepancia del arrastre es cancelación y no un defecto del planteamiento: mismo código y mismo método, pero con un arrastre diez veces mayor el error pasa del 11 % al 1,5 %. En el cilindro la contribución viscosa en las fronteras tampoco es despreciable, 0,014 frente a 0,280 de presión, porque la estela es ancha y el volumen la corta de lleno.

**Volumen sin el cuerpo dentro.** Con el rectángulo en una zona limpia del flujo, el balance da Cl = 0,0005 y Cd = 0,0004, frente a los 0,390 y 0,149 del cuerpo: sin cuerpo encerrado no hay fuerza, como debe ser, y lo que queda mide el error numérico de las integrales.

**Modelo de Euler.** NACA 0012 a M∞ = 0,8 y α = 1,25°, con el mismo volumen de 2,32 × 1,32 cuerdas, tras 12 000 iteraciones:

- **Cl:** el del balance es 0,3559, frente a 0,3558 en la pared.
- **Cd:** el arrastre de onda también se recupera, 0,0250 frente a 0,0244 (+2,3 %).
- **Esfuerzos viscosos:** salen exactamente nulos, como corresponde a un modelo no viscoso.
- **Cierre de masa:** −0,005 % del caudal.

Con rectángulos centrados en el perfil y más ajustados, de 1,51 × 0,91 y 1,20 × 0,40 cuerdas, el balance sigue dando Cl = 0,3554 y 0,3558 y Cd = 0,0247 y 0,0241. En Euler basta con que el volumen encierre el perfil y los choques, porque fuera de ellos no hay gradientes que el muestreo pierda. Una versión anterior de esta comprobación usó un rectángulo de 1,51 cuerdas que dejaba fuera el borde de ataque, y de ahí la conclusión, errónea, de que el arrastre se perdía.

La irreversibilidad en Euler no se mide con el balance de energía mecánica, que es el de un fluido incompresible, sino con la caída de presión de remanso. Promediada ponderando por caudal, sale un **0,82 % de `p₀∞`** en el volumen grande, un 1,09 % en el de 1,51 cuerdas y un 1,41 % en el de 1,20. Ese promedio se reparte sobre todo el gas que atraviesa el volumen, también el que no pasa por el choque: el número mide la pérdida media del caudal que cruza, no la intensidad del choque, y por eso crece al ajustar el volumen: cruza menos caudal y una fracción mayor de él ha pasado por el choque. El cálculo descuenta el cierre de masa, `p₀∞·Σṁ`; aquí es inferior al 0,02 % y apenas cambia nada, pero con un volumen mal cerrado un error de masa del 0,4 % rebajaría la pérdida en un tercio.

**Reproducir este caso:** [abrir el balance con el rectángulo ya definido](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.vc&vcr=33.6,24.3,432.0,251.1)

## 10. Flujo potencial

El solver potencial se contrasta con soluciones analíticas, que es lo que distingue a este modelo: para los otros dos hay que recurrir a correlaciones experimentales o a cálculos de referencia, mientras que aquí la respuesta exacta se conoce.

### Cilindro sin circulación: la solución clásica

Reproducir: [cilindro potencial, campo de presión y Cp(x/c)](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=p&mach=0.8&al=0&U=1&nu=-3.00&res=2&wall=slip&fld=q&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.cp2.gp)

Cilindro con Γ = 0, cuya solución exacta en dominio infinito es `psi = U y (1 - a^2/r^2)`, con `Cp = 1 - 4 sin^2(theta)` sobre la superficie y fuerza nula. El Cp numérico de la pared está en los centros de las caras, en θ_{i+1/2}, y ahí es donde hay que evaluar la solución exacta.

| Malla | ‖Cp − Cp_exacto‖₁ | ‖·‖₂ | ‖·‖∞ | \|Cl\| | \|Cd\| |
|---|---|---|---|---|---|
| 64 × 30 | 0,00727 | 0,00890 | 0,01450 | 4,4·10⁻¹¹ | 1,5·10⁻¹¹ |
| 96 × 38 | 0,00386 | 0,00473 | 0,00772 | 3,8·10⁻¹⁰ | 3,9·10⁻¹⁰ |
| 128 × 46 | 0,00210 | 0,00258 | 0,00420 | 8,6·10⁻¹¹ | 1,8·10⁻¹⁰ |
| 160 × 54 | 0,00110 | 0,00135 | 0,00220 | 7,7·10⁻¹¹ | 2,7·10⁻¹¹ |
| 192 × 62 | 0,00046 | 0,00056 | 0,00092 | 3,0·10⁻¹³ | 4,6·10⁻¹³ |

La sustentación y el arrastre no son «aproximadamente» nulos: salen entre 10⁻¹³ y 10⁻⁹ en las cinco mallas, es decir, **cero a precisión de máquina**. El error de Cp en la pared es pequeño: en la malla intermedia, 0,0021 de media, un 0,05 % del rango de Cp, que va de 1 a −3.

> **Corrección.** Una versión anterior de esta tabla daba errores entre 0,125 y 0,042 y un orden de convergencia de 0,998. Esos valores eran exactamente 8/n_i, el error que produce comparar con la solución exacta en los nodos θ_i en vez de en los centros de cara: un desfase de media celda, π/n_i, multiplicado por la pendiente media de Cp(θ). Medían el script de comparación, no el solver.

### Orden de convergencia observado

La comparación anterior mezcla dos errores: el de discretización y el de usar un dominio finito, de 10,2 cuerdas (25,5 diámetros), con la corriente uniforme impuesta en el contorno exterior. Para ese mismo dominio también hay solución exacta, `Cp = 1 - 4 sin^2(theta) / (1 - a^2/R^2)^2`, y frente a ella queda solo el error de discretización:

| Refinamiento | frente al dominio finito (L₁) | frente al dominio infinito (L₁) |
|---|---|---|
| 64 → 96 | 1,20 | 1,56 |
| 96 → 128 | 1,37 | 2,11 |
| 128 → 160 | 1,45 | 2,91 |
| 160 → 192 | 1,52 | 4,77 |

El error de discretización, medido frente al dominio finito (L₁ de 0,0088 a 0,0020), converge con un **orden de 1,2 a 1,5**, creciente al refinar; el ajuste por mínimos cuadrados da 1,35 en norma L₂. Es lo esperable de la combinación de un laplaciano de segundo orden en el interior con una velocidad de pared que se recupera de la derivada normal `(ψ_c − ψ_pared)/d_n`, una diferencia de **primer orden** en el espesor de la primera capa, que además se estrecha al refinar. Se intentó sustituirla por una fórmula de tres puntos con paso desigual y el resultado empeoró: al dividir por un espesor de primera capa muy pequeño, la extrapolación amplifica el error de ψ más de lo que gana en orden formal.

Frente a la solución en dominio infinito el orden aparente se dispara, de 1,6 a 4,8, pero no es un orden real: el error del dominio finito (un 0,15 % de Cp en media) y el de discretización tienen signo contrario y se compensan cada vez más al refinar. Lo que sí indica es que, en la malla más fina, el Cp de la pared ya está dentro del error que introduce el tamaño del dominio.

Las magnitudes integradas —sustentación, arrastre, circulación— no heredan el error de Cp, porque es antisimétrico y se cancela al integrar. Por eso el Cl del NACA 0012 a 6° es idéntico hasta el cuarto decimal en las cinco mallas mientras el Cp de pared aún converge.

### Momento de cabeceo y centro de presiones

En flujo potencial la teoría de perfiles delgados predice un momento respecto al cuarto de cuerda que no depende del ángulo: nulo en un perfil simétrico y, en el NACA 2412, Cm,c/4 = −0,0531. El centro de presiones se acerca al cuarto de cuerda al crecer la sustentación. Malla de 128 × 46:

| Caso | Cl | Cm,c/4 | x_cp/c | Perfiles delgados: Cm,c/4 | x_cp/c |
|---|---|---|---|---|---|
| Placa plana (2 %), α = 5° | 0,568 | −0,0019 | 0,253 | 0 | 0,250 |
| NACA 0012, α = 4° | 0,483 | −0,0056 | 0,262 | 0 | 0,250 |
| NACA 0012, α = 8° | 0,963 | −0,0111 | 0,262 | 0 | 0,250 |
| NACA 2412, α = 0° | 0,259 | −0,0555 | 0,464 | −0,0531 | 0,483 |
| NACA 2412, α = 5° | 0,862 | −0,0629 | 0,323 | −0,0531 | 0,318 |
| NACA 2412, α = 8° | 1,220 | −0,0674 | 0,306 | −0,0531 | 0,298 |

La placa reproduce la teoría. En los perfiles de 12 % el momento varía un poco con el ángulo: el espesor retrasa el **centro aerodinámico** hasta x_ac/c ≈ 0,262, tanto en el simétrico como en el curvado. Respecto a ese punto el momento del NACA 2412 sí es constante, Cm,ac = −0,0523, un 1,5 % por debajo de la teoría lineal. En malla fina (192 × 62) el Cm cambia en el cuarto decimal.

El mismo cálculo en supersónico, sobre el diamante del 6 % a M = 2 y α = 4° en Euler, sitúa el centro de presiones en x_cp/c = 0,463, cerca del 0,5 que predice la teoría lineal de Ackeret. En Navier-Stokes a Re = 1000 el NACA 2412 a 8° da x_cp/c = 0,265: con la sustentación reducida por la capa límite gruesa, el centro de presiones queda cerca del cuarto de cuerda.

### Pendiente de sustentación frente al espesor

Reproducir: [NACA 0012 a 4°, con la circulación medida](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=p&mach=0.8&al=4&U=1&nu=-3.00&res=2&wall=slip&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.gc)

Para un perfil de espesor finito, la teoría da `dCl/dalpha = 2 pi (1 + 0,77 t/c)`, que recupera el 2π de la teoría de perfil delgado cuando el espesor tiende a cero. Barrido de la familia NACA 00xx a α = 4°, malla 128 × 46:

| Perfil | dCl/dα medido | 2π(1 + 0,77 t/c) | Desviación |
|---|---|---|---|
| NACA 0006 | 6,601 | 6,573 | +0,42 % |
| NACA 0009 | 6,758 | 6,719 | +0,59 % |
| NACA 0012 | 6,917 | 6,864 | +0,77 % |
| NACA 0018 | 7,237 | 7,154 | +1,17 % |
| NACA 0024 | 7,562 | 7,444 | +1,58 % |

El acuerdo es excelente y la desviación crece con el espesor, como corresponde a una fórmula que es ella misma una aproximación de perfil delgado. Con la placa plana al 1 % de espesor, que es el caso más próximo al límite teórico, se obtiene **6,381 frente a 2π = 6,283**, un +1,6 % ([abrir ese caso](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=plate&naca=2412&solver=p&mach=0.8&al=4&U=1&nu=-3.00&res=2&wall=slip&fld=v&tp=1&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.gc)).

### Ángulo de sustentación nula

Reproducir: [NACA 2412 a −2°](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=p&mach=0.8&al=-2&U=1&nu=-3.00&res=2&wall=slip&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.gc)

NACA 2412, cuya curvatura del 2 % en x/c = 0,4 da un ángulo de sustentación nula teórico de −2,08°:

| α | Cl |
|---|---|
| −3° | −0,1032 |
| −2° | +0,0177 |
| −1° | +0,1386 |
| 0° | +0,2594 |

Interpolando entre los dos primeros, **α₀ = −2,15°**, a 0,07° del valor teórico. La relación es rigurosamente lineal: los incrementos de Cl entre ángulos consecutivos son 0,1209 en los tres intervalos.

### Paradoja de d'Alembert

Reproducir: [NACA 0012 a 6°, campo de presión](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=p&mach=0.8&al=6&U=1&nu=-3.00&res=2&wall=slip&fld=q&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.gp)

NACA 0012 a α = 6°, barriendo las cinco mallas:

| Malla | Cd | Cl | Tiempo de cálculo |
|---|---|---|---|
| 64 × 30 | 3,65·10⁻³ | 0,7238 | 0,12 s |
| 96 × 38 | 2,10·10⁻³ | 0,7237 | 0,34 s |
| 128 × 46 | 1,24·10⁻³ | 0,7235 | 0,84 s |
| 160 × 54 | 8,52·10⁻⁴ | 0,7235 | 1,47 s |
| 192 × 62 | 5,50·10⁻⁴ | 0,7234 | 2,33 s |

El arrastre **converge a cero de forma monótona**, dividiéndose por casi siete entre la malla más gruesa y la más fina: es la paradoja de d'Alembert medida, y lo que queda es puramente error de discretización. La sustentación, en cambio, varía solo en el cuarto decimal entre las cinco mallas, un comportamiento que ninguno de los otros dos solvers alcanza.

### Coherencia interna: tres caminos hacia la sustentación

NACA 2412 a 8°, malla 128 × 46, con el volumen de control de 2,32 × 1,32 cuerdas:

| Camino | Cl |
|---|---|
| Integración de la presión en la pared | 1,2204 |
| Balance de cantidad de movimiento sobre el volumen de control | 1,229 |
| Kutta-Joukowski con la circulación del contorno del volumen | 1,226 |

Los tres coinciden dentro del 0,7 %. Con la circulación integrada sobre la propia pared la coincidencia es aún más estrecha: en el barrido de ángulos del NACA 0012 ambos concuerdan **hasta el cuarto decimal** en todos los casos (0,2416 frente a 0,2416 a 2°, 0,4829 frente a 0,4828 a 4°, 0,7235 frente a 0,7235 a 6°), pese a calcularse por vías completamente distintas, una integrando presiones sobre la pared y otra integrando la velocidad a lo largo de un contorno lejano.

En el volumen de control, además, la potencia de los esfuerzos viscosos sale **idénticamente nula**, como corresponde a un modelo sin viscosidad, y el término transitorio aparece como *no aplica*, porque no hay evolución.

### El balance del volumen de control como prueba del método

El flujo potencial es el único de los tres modelos en el que el arrastre del balance tiene un valor exacto conocido de antemano, cero, y eso lo convierte en el mejor banco de pruebas del propio balance integral. Medirlo sacó a la luz un sesgo que en los casos viscosos quedaba oculto: el **cierre de masa imperfecto** del muestreo, de unas tres milésimas, se colaba en el balance de cantidad de movimiento multiplicado por la velocidad incidente y producía un arrastre espurio del mismo orden.

Midiendo el flujo de cantidad de movimiento como déficit respecto a la corriente incidente —resta exactamente cero en el continuo— el sesgo desaparece:

| Caso | Cd del balance antes | Cd del balance ahora | Cd de pared |
|---|---|---|---|
| NACA 2412 potencial, α = 8° | 0,0118 | **−0,0005** | 0,002 |
| NACA 2412 Navier-Stokes, Re = 1000 | 0,167 | 0,166 | 0,149 |
| Cilindro Navier-Stokes, Re = 40 | 1,579 | 1,563 | 1,541 |

Las dos filas de Navier-Stokes se midieron con la condición de salida anterior ([sección 21](#la-condición-de-salida-de-navier-stokes)), igual en las tres columnas.

En los casos viscosos apenas cambia nada, porque allí la masa ya cerraba al 0,02 %; en potencial, donde el campo es más tenso y el cierre baja al 0,3 %, es la diferencia entre un arrastre de 0,012 y uno nulo. La corrección importa también en los volúmenes pequeños de los casos viscosos, donde el cierre de masa empeora: en el rectángulo de 1,04 cuerdas, centrado en el perfil, es del 0,35 %.

## 11. Arranque impulsivo: función de Wagner y teorema de Kelvin

Un perfil que arranca de golpe no alcanza su sustentación de inmediato. En el instante inicial el flujo lo rodea sin circulación; el borde de salida desprende entonces un vórtice que se aleja y, a medida que lo hace, la circulación del perfil crece hasta su valor estacionario. Para un perfil delgado en flujo ideal, Wagner (1925) obtuvo la evolución exacta, Cl(s) = Cl∞ · φ(s), con s = 2U∞t/c las semicuerdas recorridas; aquí se usa la aproximación de Jones [17], φ(s) = 1 − 0,165 e^(−0,0455 s) − 0,335 e^(−0,3 s), que reproduce la función exacta con error inferior al 1 %. Es una referencia clásica y exigente para un solver transitorio porque la cola lenta de la curva, la exponencial de s ≈ 22, depende de cómo influye a distancia el vórtice ya desprendido.

Caso: NACA 0012 a 5°, pared de deslizamiento y ν = 10⁻³·⁴ (Re ≈ 2500), lo más próximo a flujo ideal que admite el solver viscoso. Integración hasta s = 50. La amplitud Cl∞ se ajusta por mínimos cuadrados con los puntos de s ≥ 1. [Abrir el caso](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=i&mach=0.8&al=5&U=1&nu=-3.40&res=1&wall=slip&fld=w&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.25&sv=V&pk=l&k=ai).

![Arranque impulsivo: Wagner, Kelvin y vorticidad desprendida](img/arranque_wagner.png)

*(a) Cl/Cl∞ frente a la función de Wagner. (b) Circulación del cuerpo, de la estela y total. (c) Posición del centro de la vorticidad desprendida.*

### Sustentación frente a Wagner

| s = 2Ut/c | Wagner | 30 c, 96 × 38 | 30 c, 160 × 54 | 10 c, 96 × 38 |
|---|---|---|---|---|
| 1 | 0,594 | 0,575 | 0,559 | 0,578 |
| 2 | 0,666 | 0,663 | 0,650 | 0,667 |
| 4 | 0,762 | 0,756 | 0,745 | 0,760 |
| 6 | 0,819 | 0,814 | 0,806 | 0,818 |
| 10 | 0,879 | 0,879 | 0,874 | 0,883 |
| 15 | 0,913 | 0,918 | 0,917 | 0,925 |
| 20 | 0,933 | 0,939 | 0,940 | 0,947 |
| 30 | 0,958 | 0,960 | 0,963 | 0,961 |
| Cl∞ ajustado | — | 0,5485 | 0,5570 | 0,5443 |

Con el dominio de 30 cuerdas la simulación sigue a Wagner **dentro del 1 % desde s = 2 en la malla de 96 × 38, y dentro del 2,4 % en la de 160 × 54**; solo en s = 1, recién formado el vórtice, queda un 3 a 6 % por debajo. La forma de la curva apenas cambia al refinar: lo que cambia es Cl∞, un 1,5 %. El Cl∞ queda un 8 a 9 % por debajo del potencial del mismo perfil, 0,603: es el efecto de la viscosidad en la estela a este Reynolds, que la pared de deslizamiento no elimina.

La última columna mide la influencia del dominio: con el contorno a 10 cuerdas la curva es casi la misma, un 1 % por encima de Wagner como mucho hasta s = 20, y en t U/c = 25 el Cl es 0,525 frente a 0,536 con 30 cuerdas, un 2 % menos. Lo que se pierde a 10 cuerdas no es la fuerza, sino el teorema de Kelvin: la vorticidad desprendida cruza el contorno lejano hacia s = 10 y la circulación total deja de ser nula. Por eso el arranque usa 30 cuerdas. En versiones anteriores la diferencia parecía mayor (la sustentación crecía un 2 a 3 % demasiado deprisa y acababa un 6 % baja): casi todo ese error venía de la condición de salida, ya corregida ([sección 21](#la-condición-de-salida-de-navier-stokes)), y no del tamaño del dominio.

### Teorema de Kelvin

El flujo parte de una corriente uniforme, sin circulación. Mientras el contorno lejano encierre toda la vorticidad desprendida, su circulación debe seguir siendo nula, y la que gana el perfil debe estar en la estela con signo contrario.

| s | Γ cercano | Γ total (lejano) | Γ total / Γ cercano |
|---|---|---|---|
| 2 | 0,1383 | 0,0000 | 0,02 % |
| 6 | 0,2098 | 0,0002 | 0,09 % |
| 10 | 0,2356 | 0,0002 | 0,08 % |
| 15 | 0,2505 | −0,0008 | −0,32 % |
| 20 | 0,2580 | −0,0032 | −1,3 % |

Malla de 160 × 54. Kelvin se cumple **dentro del 0,3 % hasta s = 15**. A partir de s ≈ 20 la vorticidad desprendida empieza a cruzar el contorno lejano, a unas 15 cuerdas, y la circulación total deja de ser nula, como debe. La relación con la sustentación también cierra: al final, Kutta-Joukowski sobre el contorno cercano da 2Γ = 0,542 frente a Cl = 0,546, un −0,9 %.

### La vorticidad desprendida

El centroide de la vorticidad desprendida se aleja del borde de salida a **0,65 – 0,70 U∞**, algo más despacio en la malla fina. No es el vórtice de arranque aislado, sino el centro de toda la estela: la primera vorticidad viaja casi a U∞, y la que se desprende después, más débil, se queda más cerca. El vórtice como tal, el máximo de vorticidad, se difunde en pocas cuerdas porque la malla se abre al alejarse del perfil.

### Dónde deja de valer Wagner

Wagner supone flujo ideal y capa límite despreciable. Con **pared sin deslizamiento a Re = 1000**, mismo perfil y ángulo, la sustentación sube hasta 0,36 en s ≈ 4, un 40 % por encima del valor final de 0,26, y luego cae, porque la capa límite, al engrosarse, resta curvatura efectiva al perfil. A 15° el pico llega a 1,23 y le sigue un desplome hasta una cuarta parte, para estabilizarse en torno a 0,49: una entrada en pérdida tras el arranque, en la que la vorticidad separada cruza el contorno cercano y deja sin sentido Kutta-Joukowski. Para la placa del 1 % con deslizamiento el arranque es más rápido que en el NACA 0012: un 6 % por encima de Wagner en s = 1, que se reduce a cero hacia s = 10, probablemente por el borde de ataque, casi afilado.

---

## 12. Perfil en diamante: choque oblicuo, Prandtl-Meyer y Ackeret

El perfil en diamante es el caso de validación natural del solver compresible en supersónico, porque tiene **solución exacta en flujo no viscoso**: la teoría de choque-expansión. Cada cara delantera desvía la corriente un ángulo θ y genera un choque oblicuo cuyo ángulo β fija la relación θ-β-M,

    tan θ = 2 cot β · (M² sen²β − 1) / (M² (γ + cos 2β) + 2),

y tras los hombros la corriente gira 2δ en un abanico de expansión de Prandtl-Meyer, isentrópico. Las cuatro caras quedan a presión uniforme, de modo que el Cp de cada una, y con ellos Cl y Cd, salen de forma cerrada. La teoría lineal de Ackeret simplifica lo anterior para ángulos pequeños:

    Cl = 4α / √(M² − 1),        Cd = 4 (α² + (t/c)²) / √(M² − 1).

Se han calculado 21 casos en la malla de 160 × 59: espesores del 6 % y del 12 %, M = 1,5, 2 y 3, y α de 0° a 10°, con 9 000 iteraciones cada uno, más que suficientes para que Cl y Cd no cambien en el quinto decimal. Las referencias exactas se han calculado con un script propio, [`teoria_supersonica.py`](../teoria_supersonica.py). [Abrir el caso de M = 2](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=2&al=4&U=1&nu=-2.8&res=2&wall=slip&fld=M&tp=2&td=6&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=gp), [el de M = 3](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=3&al=4&U=1&nu=-2.8&res=2&wall=slip&fld=M&tp=2&td=6&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=gp).

![Diamante: θ-β-M, sustentación y arrastre de onda](img/diamante_validacion.png)

*(a) Ángulo del choque del borde de ataque medido en la simulación sobre el diagrama θ-β-M; los círculos marcan la deflexión máxima. (b) y (c) Cl y Cd del diamante del 6 % frente a la teoría exacta de choque-expansión y a la lineal de Ackeret.*

### Ángulo del choque

El ángulo se mide en el campo de presión: a lo largo de rayos desde el borde de ataque, entre 0,12 y 0,48 cuerdas, se localiza el punto donde la presión pasa por el valor medio entre la de la corriente libre y la de detrás del choque, y se ajusta una recta a esos puntos.

| M∞ | θ (grados) | β teoría | β simulación | diferencia |
|---|---|---|---|---|
| 1,5 | 6,84 | 50,62° | 50,45° | −0,17° |
| 1,5 | 10,84 | 58,97° | 58,34° | −0,63° |
| 2 | 3,43 | 32,89° | 32,87° | −0,02° |
| 2 | 7,43 | 36,64° | 36,63° | −0,01° |
| 2 | 11,43 | 40,92° | 40,94° | +0,02° |
| 2 | 14,84 | 45,13° | 45,19° | +0,06° |
| 3 | 3,43 | 21,92° | 22,00° | +0,08° |
| 3 | 7,43 | 25,13° | 25,31° | +0,18° |
| 3 | 11,43 | 28,71° | 28,96° | +0,25° |
| 3 | 14,84 | 32,08° | 32,37° | +0,29° |

En los 20 choques medidos **la diferencia no pasa de 0,06° a M = 2 ni de 0,3° a M = 3**, salvo en el caso de M = 1,5 con θ = 10,84°, a solo 1,3° de la deflexión máxima: allí el choque es muy sensible a la desviación y se curva ya cerca del borde de ataque, y se queda 0,6° por debajo. A M = 3 la diferencia crece con la deflexión: el choque es más inclinado y la malla, que es de tipo O, lo corta más en oblicuo. La comprobación inversa también funciona: con el diamante del 12 % a M = 1,5 y α = 8° el intradós desvía la corriente 14,8°, por encima de los 12,1° que admite un choque oblicuo a ese Mach, y la simulación muestra el choque desprendido, curvo y separado del borde de ataque ([abrir](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=1.5&al=8&U=1&nu=-2.8&res=2&wall=slip&fld=s&tp=2&td=12&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=gp)).

![Choque desprendido](img/diamante_desprendido.png)

*Schlieren numérico del diamante del 12 % a M = 1,5 y α = 8°: la deflexión supera la máxima y el choque del borde de ataque se desprende.*

### Presión en las caras

El Cp medio de cada cara, excluyendo los paneles junto a las aristas, coincide con la teoría de choque-expansión con una **diferencia máxima de 0,002 a M = 2 y 3**, en las cuatro caras y todos los ángulos. A M = 1,5 y α = 4°, la cara delantera del intradós, cerca de la deflexión máxima, se queda un 1,8 % corta.

### Sustentación y arrastre de onda

| M∞ | α | Cl simul. | Cl choque-exp. | Cl Ackeret | Cd simul. | Cd choque-exp. | Cd Ackeret |
|---|---|---|---|---|---|---|---|
| 2 | 0° | 0 | 0 | 0 | 0,00830 | 0,00833 | 0,00831 |
| 2 | 4° | 0,1621 | 0,1626 | 0,1612 | 0,01976 | 0,01981 | 0,01957 |
| 2 | 8° | 0,3261 | 0,3273 | 0,3225 | 0,05460 | 0,05480 | 0,05334 |
| 2 | 10° | 0,4097 | 0,4112 | 0,4031 | 0,08129 | 0,08161 | 0,07866 |
| 3 | 0° | 0 | 0 | 0 | 0,00510 | 0,00511 | 0,00509 |
| 3 | 4° | 0,1002 | 0,1004 | 0,0987 | 0,01222 | 0,01225 | 0,01198 |
| 3 | 8° | 0,2026 | 0,2033 | 0,1975 | 0,03402 | 0,03416 | 0,03266 |
| 3 | 10° | 0,2554 | 0,2563 | 0,2468 | 0,05082 | 0,05103 | 0,04817 |

Diamante del 6 %. La simulación sigue a la teoría exacta **dentro del 0,5 % en Cl y en Cd** en todos los casos de M = 2 y 3, para los dos espesores, y siempre ligeramente por debajo. La única excepción es otra vez M = 1,5 con α = 4° y espesor del 12 %, cerca de la deflexión máxima: −2,4 % en Cl y −1,2 % en Cd.

La comparación con Ackeret es la parte didáctica: la teoría lineal acierta con α pequeño y se va quedando corta al crecer el ángulo o el Mach. A α = 10° y M = 3 subestima la sustentación un 3,7 % y el arrastre un 5,6 %, y con el diamante del 12 % a α = 8° el arrastre un 7,7 %. Lo que la teoría lineal no recoge es la no linealidad del choque: la cara de barlovento comprime más de lo que la de sotavento expande.

### Convergencia de malla

M = 2, α = 4°, diamante del 6 %:

| Malla | 64 × 33 | 96 × 42 | 128 × 51 | 160 × 59 | 192 × 68 | Teoría |
|---|---|---|---|---|---|---|
| Cl | 0,16183 | 0,16188 | 0,16212 | 0,16208 | 0,16222 | 0,16257 |
| Cd | 0,01966 | 0,01971 | 0,01975 | 0,01976 | 0,01975 | 0,01981 |

Ya con la malla más gruesa el error es del 0,5 % en Cl y del 0,8 % en Cd, y al refinar se acerca a la teoría, con oscilaciones en la quinta cifra. Las mallas finas continúan la tendencia: 0,16236 y 0,01978 en la 256 × 102, 0,16241 y 0,01979 en la 384 × 136, y 0,16247 y 0,01980 en la 512 × 204, a un **0,06 % de la teoría exacta** en las dos magnitudes.

---

## 13. Proyectil: presión de remanso, onda de proa y entropía numérica

La punta del proyectil es roma, así que la onda de proa está siempre desprendida y no hay solución cerrada para el campo completo. Pero sí hay tres comprobaciones exactas o semiempíricas:

- **Presión de remanso.** El punto de remanso de la nariz está sobre la línea de corriente que atraviesa el choque normalmente, así que su Cp debe coincidir con el de **Rayleigh-Pitot**, exacto.
- **Separación de la onda de proa.** La correlación de Billig para cuerpos 2D romos, Δ/R = 0,386 · exp(4,67/M²) [6], usa el radio de la nariz. Aquí la nariz es parabólica, de radio 0,6 veces el semidiámetro, y el cuerpo se ensancha detrás, de modo que Δ debe caer entre la de un cilindro del radio de la nariz y la de uno del semidiámetro.
- **Presión total sobre la pared.** En flujo de Euler, la línea de corriente que pasa por el remanso recorre después toda la pared sin atravesar ningún otro choque, así que la presión total en la pared debe ser, exactamente, la de detrás del choque normal. Lo que falte es **entropía numérica**, generada sobre todo en la nariz.

Proyectil con diámetro/longitud 0,2 y ojiva del 45 %, α = 0°, 12 000 iteraciones. [Abrir el caso](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=proj&naca=2412&solver=e&mach=2&al=0&U=1&nu=-2.8&res=2&wall=slip&fld=s&tp=2&td=6&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=gp).

![Proyectil: remanso, onda de proa y presión total](img/proyectil_validacion.png)

*(a) Cp en la pared a M = 1,5, 2 y 3, con el valor de Rayleigh-Pitot en la nariz. (b) Distancia de separación de la onda de proa frente a la correlación de Billig con dos radios de referencia. (c) Presión total en la pared respecto a la de Pitot, en tres mallas, a M = 2.*

| M∞ | Malla | Cp remanso | Rayleigh-Pitot | Δ/L | Billig, R = nariz | Billig, R = semidiámetro | Cd |
|---|---|---|---|---|---|---|---|
| 1,5 | 160 × 59 | 1,550 | 1,532 (+1,2 %) | 0,224 | 0,185 | 0,308 | 0,2488 |
| 2 | 96 × 42 | 1,649 | 1,657 (−0,5 %) | 0,088 | 0,074 | 0,124 | 0,2336 |
| 2 | 160 × 59 | 1,662 | 1,657 (+0,3 %) | 0,088 | 0,074 | 0,124 | 0,2341 |
| 2 | 192 × 68 | 1,666 | 1,657 (+0,5 %) | 0,089 | 0,074 | 0,124 | 0,2353 |
| 3 | 160 × 59 | 1,726 | 1,756 (−1,7 %) | 0,045 | 0,039 | 0,065 | 0,2128 |

El **Cp de remanso** coincide con Rayleigh-Pitot dentro del 0,5 % a M = 2 en las tres mallas, y queda un 1,2 % alto a M = 1,5 y un 1,7 % bajo a M = 3. La nariz, de radio 0,06, se resuelve con pocas celdas, y el máximo de la pared depende de qué cara cae justo en el remanso: en la versión anterior del código, con las mismas mallas, las desviaciones eran del 1 %, y no conviene leer más allá de ese orden. La **separación de la onda de proa** cae siempre entre las dos referencias, y además con la misma dependencia del Mach que Billig: es un 18 ± 3 % mayor que la del cilindro del radio de la nariz en los tres Mach, lo que indica que el ensanchamiento del cuerpo actúa como un factor de forma constante. El **arrastre** varía un 0,7 % entre la malla gruesa y la fina. Con la 256 × 102 las desviaciones del remanso bajan a +0,6 %, +0,1 % y −0,4 % a M = 1,5, 2 y 3.

La **presión total en la pared** es la comprobación más exigente. A M = 2 y en x/L = 0,5 se pierde un 6,3 %, un 4,1 % y un 2,6 % de la presión total en las tres mallas: la pérdida se concentra en el primer 10 % de la longitud, en la nariz, donde la corriente se acelera desde el remanso por celdas muy deformadas, y disminuye al refinar: en las tres mallas finas queda en un 2,3 %, un 1,8 % y un 1,4 %. Es la capa de entropía numérica típica de los esquemas de captura de choques sobre cuerpos romos, y explica que el Cp a lo largo del cuerpo cilíndrico quede ligeramente por debajo del real. Las figuras muestran además un pequeño salto de presión en x/L ≈ 0,23: no es numérico, sino el codo geométrico donde el redondeo de la nariz alcanza el diámetro del cuerpo.

> **Mejora del código derivada de esta validación.** La primera versión repartía los puntos de la pared del proyectil de forma uniforme en longitud de arco, y la nariz, de radio 0,06, quedaba resuelta con unas seis celdas. El Cp de remanso salía entonces un 2,4 % por encima de Rayleigh-Pitot **y no mejoraba al refinar** (1,684, 1,697 y 1,698 en tres mallas, frente a 1,657), lo que delataba un error de geometría y no de resolución. Agrupando los puntos hacia la nariz el error cayó al 0,03 %, la pérdida de presión total en la pared se redujo un 25 % y el arrastre pasó de 0,2379 a 0,2344, con una dispersión entre mallas cuatro veces menor.

---

## 14. Calidad de la malla

El generador se ha comprobado sistemáticamente en busca de celdas invertidas o de área negativa, para todas las resoluciones disponibles, los tres modelos y las seis geometrías, placas del 1 % al 10 % de espesor, diamantes del 2 % al 15 %, cilindros de D entre 0,2 y 0,6, proyectiles en todo el rango de los deslizadores y el disco actuador en las cinco resoluciones de Euler. También se ha barrido la familia NACA de 4 dígitos completa: 990 códigos, con curvatura de 0 a 9, posición de 1 a 9 y espesores de 4 a 40 %. Aparecen celdas invertidas en 65 de ellos, todos con curvatura del 6 % o más y su máximo en x/c = 0,1 o 0,9; el 9940, por ejemplo, invierte 33 celdas de 11 904 en la malla fina. Por eso el campo NACA admite solo curvaturas de 0 a 6 %, con el máximo entre 0,2 y 0,8 cuerdas, y espesores del 4 al 40 %, rango en el que no aparece ninguna celda invertida. Los códigos fuera de él se rechazan con un aviso.

**Con esa acotación, ninguna configuración accesible desde la interfaz produce celdas invertidas.** El margen, sin embargo, no es grande: una malla experimental de 256 × 120 con primera celda de 0,0025 cuerdas sí genera 660 celdas invertidas sobre 30 720, y la simulación diverge. Por eso las resoluciones disponibles están acotadas al conjunto validado.

Adicionalmente se ejecutaron simulaciones cortas de estabilidad sobre todas las combinaciones de geometría, resolución y viscosidad extrema (ν entre 0,0004 y 0,05) con pared de deslizamiento, sin ninguna divergencia.

---

## 15. Balance de energía en el volumen de control

El volumen de control ofrece, además de la tabla, dos vistas del balance de energía (ver la [guía de uso](02-uso.md#balance-de-energía)). Cada término se calcula por un camino propio: los flujos y potencias, sobre los lados del rectángulo; el término p∇·v y la disipación, sumando sobre las celdas de la malla cuyo centro cae dentro. Que el balance cierre es, por tanto, una comprobación de coherencia entre dos discretizaciones distintas. Todos los casos usan el rectángulo de 2,32 × 1,32 cuerdas del enlace de la sección 9 y la malla media salvo que se diga otra cosa.

### Navier-Stokes: el residuo es la disipación del esquema

NACA 2412, Re = 1000, α = 8°, 3000 pasos. La disipación viscosa φᵥ = ∫2μS:S dA se integra con los gradientes de la malla; el residuo es lo que la energía cinética pierde sin que la viscosidad lo explique.

| Malla | φᵥ (malla) | Pérdida de energía cinética (balance) | Residuo | Residuo / pérdida |
|---|---|---|---|---|
| Gruesa (64 × 30) | 0,0437 | 0,0827 | 0,0390 | 47 % |
| Media (128 × 46) | 0,0499 | 0,0690 | 0,0190 | 28 % |
| Fina (192 × 62) | 0,0524 | 0,0655 | 0,0114 | 17 % |

La disipación viscosa converge (0,0437 → 0,0499 → 0,0524) y el residuo baja a la mitad o algo menos en cada refinamiento: es la **disipación numérica** del término convectivo, que mezcla un 10 % de upwind. [Abrir el caso](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=v&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.vc&vcr=33.6,24.3,432.0,251.1&vcv=a) con la pestaña del balance ya seleccionada; las otras mallas, con el deslizador. El término p∇·v sale cero, como corresponde a un fluido incompresible. La sustentación del balance coincide con la de pared dentro del 0,3 %. La disipación dentro del volumen es un 67 % de D·U∞ en la malla media (70 % en la fina): el resto sale por el lado derecho como déficit de energía cinética de la estela, que se disiparía más abajo.

### Euler: disipación local, flujo de entropía y teorema de Oswatitsch

En Euler la disipación de cada celda se obtiene de su producción de entropía, ρT·Ds/Dt, y se separa en la de las celdas con choque (sensor de compresión con Mach local por encima de 1) y la del resto, que es numérica. Por otro camino, el flujo de entropía por el contorno, T∞Ṡ = T∞∮ρ(s − s∞)(V·n)ds, debe coincidir con ella. Y si el volumen contiene toda la entropía generada, el **teorema de Oswatitsch** dice que T∞Ṡ = D·U∞ [20].

| Caso | ρT·Ds/Dt (celdas) | en choques | T∞Ṡ (contorno) | D·U∞ | Cierre cinética / interna |
|---|---|---|---|---|---|
| NACA 0012, M = 0,5, α = 2° | 1,9·10⁻⁴ | 0 % | 1,9·10⁻⁴ | 2,0·10⁻⁴ | 0,5 % / 2,8 % |
| NACA 0012, M = 0,8, α = 2° | 0,0091 | 90 % | 0,0102 | 0,0112 | 4,2 % / 4,4 % |
| Diamante 6 %, M = 2, α = 4° | 0,0253 | 74 % | 0,0272 | 0,0790 | 1,9 % / 1,5 % |

Abrir cada caso: [M = 0,5](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=e&mach=0.5&al=2&U=1&nu=-2.8&res=2&wall=slip&fld=p&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=vc&vcr=33.6,24.3,432.0,251.1&vcv=a) · [M = 0,8](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=0012&solver=e&mach=0.8&al=2&U=1&nu=-2.8&res=2&wall=slip&fld=M&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=vc&vcr=33.6,24.3,432.0,251.1&vcv=a) · [diamante a M = 2](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=2&al=4&U=1&nu=-2.8&res=2&wall=slip&fld=M&tp=2&td=6&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=vc&vcr=33.6,24.3,432.0,251.1&vcv=s). Hay que dejar correr varios miles de iteraciones antes de leer el balance.

Los residuos se dan en porcentaje del mayor término del balance, que en Euler es siempre el par compresión-expansión: dos términos grandes, de signo contrario, que casi se cancelan. En el transónico el cierre del rectángulo grande, un 4 %, es el peor de la tabla: su lado superior pasa cerca de la bolsa supersónica. Con el volumen de 1,51 × 0,91 cuerdas centrado en el perfil, a α = 1,25°, los dos cierres bajan del 0,3 %.

Tres lecturas:

- **Subsónico.** No hay choques, de modo que toda la disipación es numérica, y el flujo de entropía por el contorno recupera el 93 % de D·U∞: el arrastre espurio de 0,0032 de la [sección 6](#6-naca-0012-euler-compresible) es, **casi por completo**, la energía que el esquema degrada en calor. Es la explicación cuantitativa de ese error.
- **Transónico.** El choque del extradós genera el 90 % de la disipación y el flujo de entropía por el contorno recupera el 91 % de D·U∞. Oswatitsch se cumple con un volumen finito porque el choque es fuerte y queda casi entero dentro.
- **Supersónico.** Solo un tercio de D·U∞ se disipa dentro del volumen. No es un error: las ondas oblicuas son débiles, su salto de entropía crece con el **cubo** de su intensidad, y la potencia de arrastre sale del volumen como energía de las ondas, que atraviesan los lados superior e inferior. Se disiparía lejos, cuando las ondas se debilitan y se funden. Al ajustar el volumen al perfil, 1,36 × 0,40 y 1,10 × 0,16 cuerdas, la disipación cae a 0,0099 y 0,0046, porque encierra menos longitud de choque, mientras el balance de fuerzas sigue dando el mismo arrastre.

### Potencial: Bernoulli y el cierre de masa

NACA 2412, α = 8°. Sin viscosidad ni compresibilidad, la energía cinética que entra por el contorno debe salir íntegra como potencia de presión. Antes de corregir nada, el cierre deja un residuo de 0,0022, un 27 % del flujo de energía cinética. Ese residuo es casi exactamente −p₀·∮V·n, con p₀ la presión total: el muestreo de los lados no anula del todo el caudal, y en un fluido incompresible la presión solo está definida salvo una constante que el error de masa multiplica. La herramienta descuenta ese término en los dos modelos incompresibles, con p₀ medida como media de p + ½V² sobre el contorno, y el residuo baja a 1,0·10⁻⁴, un 1,2 %. [Abrir el caso](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=p&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=slip&fld=q&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.fx.vc&vcr=33.6,24.3,432.0,251.1&vcv=s). En Navier-Stokes la corrección es pequeña (1,7·10⁻⁴ en la malla media) porque la masa cierra mejor.

## 16. Ecuación de Bernoulli a lo largo de líneas de corriente

La herramienta de Bernoulli integra una línea de corriente sobre el campo de la pantalla y da, a lo largo de ella, la presión estática, la dinámica y la total (ver la [guía de uso](02-uso.md#bernoulli-a-lo-largo-de-una-línea-de-corriente)). Se ha contrastado con lo que debe dar en cada modelo y, en compresible, con las relaciones de choque normal y oblicuo. Todos los casos en la malla media.

| Caso | Magnitud | Simulación | Referencia | Desviación |
|---|---|---|---|---|
| Cilindro potencial, línea central | Cp₀ de A al remanso | 1,000 → 0,993 | constante | −0,8 % |
| Cilindro potencial, línea desviada | Cp₀ a lo largo de toda la línea | 0,999 – 1,000 | constante | < 0,2 % |
| NACA 2412 NS, Re = 1000, α = 8°, línea exterior | pérdida de Cp₀ de A a B | 0,03 | ≈ 0 | conservada |
| NACA 2412 NS, línea que entra en la estela | pérdida de Cp₀ de A a B | 0,58 | — | pérdida viscosa |
| Cilindro Euler, M = 0,5, línea central | p₀/p₀∞ isentrópica | 1,000 | 1 | 0 |
| Cilindro Euler, M = 0,5, línea central | Cp + ½ρV²/q∞ en el remanso | 1,066 | 1 + M²/4 = 1,063 | error de la fórmula incompresible |
| Cilindro Euler, M = 2, línea central | p₀/p₀∞ tras el choque de proa | 0,7235 | choque normal: 0,7209 | +0,4 % |
| Cilindro Euler, M = 2, línea central | Cp en el remanso | 1,661 | Rayleigh-Pitot: 1,657 | +0,2 % |
| Diamante 6 %, M = 2, α = 4°, línea inferior | p₀/p₀∞ tras el choque del borde de ataque | 0,9929 | choque oblicuo, β = 36,6°: 0,9934 | −0,05 % |
| Diamante 6 %, M = 2, α = 4°, línea inferior | Mach tras el choque | 1,734 | 1,734 | 0,0 % |

Lecturas:

- **Potencial.** La presión total es constante a lo largo de cualquier línea y entre líneas distintas, como corresponde a un flujo irrotacional. El único apartamiento visible, un 0,8 % en el punto de remanso, es error de interpolación donde la velocidad cae a cero: la línea se detiene con |V| = 0,067 U∞ ([abrir el caso](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=p&mach=0.8&al=0&U=1&nu=-3.00&res=2&wall=slip&fld=q&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.br&brs=20,135,20,100)).
- **Navier-Stokes.** La línea que pasa por encima del perfil conserva la presión total salvo un 3 % al cruzar la estela lejana; la que pasa junto al intradós la pierde en un 57 % al entrar en la capa límite y la estela ([abrir el caso](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=naca&naca=2412&solver=i&mach=0.8&al=8&U=1&nu=-3.00&res=2&wall=no&fld=T&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.br&brs=20,145,20,95)). La presión total de partida es 1,010 y no 1 porque la presión de referencia del dominio no coincide exactamente con la de la corriente libre en el borde de la vista.
- **Euler subsónico.** Sin choques, la presión total isentrópica no cambia en toda la línea, hasta el remanso. La combinación incompresible, en cambio, crece de 1,014 a 1,066: es el error de usar Bernoulli incompresible a M = 0,5, que en el remanso vale aproximadamente M²/4 ([abrir el caso](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=e&mach=0.5&al=0&U=1&nu=-2.8&res=2&wall=slip&fld=p&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.br&brs=20,135)).
- **Euler supersónico.** En la línea central del cilindro la presión total isentrópica cae en el choque de proa a 0,7235 de su valor, frente a 0,7209 de la relación de choque normal a M = 2; en el diamante, la caída en el choque oblicuo del borde de ataque, 0,9929, coincide con la teórica, 0,9934, en la tercera cifra, y el Mach detrás del choque en la cuarta. Por encima del perfil la línea cruza abanicos de expansión sin perder presión total, y la pierde de nuevo en los choques del borde de salida ([cilindro](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=e&mach=2&al=0&U=1&nu=-2.8&res=2&wall=slip&fld=M&tp=2&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.br&brs=20,135,20,95) · [diamante](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=2&al=4&U=1&nu=-2.8&res=2&wall=slip&fld=k&tp=2&td=6&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&k=sl.br&brs=20,150,20,120)).

## 17. Cilindro giratorio: efecto Magnus

El cilindro puede girar con un cociente α = ΩR/U∞ entre −3 y 3 ([modelo](01-modelo.md)). Se ha validado en los regímenes de la bibliografía de Reynolds bajo: estacionario (Re = 20), con un desprendimiento que el giro acaba suprimiendo (Re = 100 y 200) y un caso a Re = 1000. Diámetro D = 0,4, promedios sobre el último 30 % de 150 tiempos convectivos D/U∞ (80 a Re = 1000). C_M es el par del fluido sobre el eje, horario positivo, dividido por ½ρU∞²D²; en la bibliografía se publica su valor absoluto.

### Una corrección necesaria: el contorno exterior

La primera tanda de cálculos reveló que **el arrastre dependía del tamaño del dominio**, y mucho, cuando el giro es alto. A Re = 20 y α = 3, con el contorno a 13, 25 y 63 diámetros:

| Contorno exterior | 13 D | 25 D (el de la herramienta) | 63 D |
|---|---|---|---|
| Corriente uniforme, p = 0 en la salida (T = 40) | 1,92 | 1,28 | 1,03 |
| Con el torbellino de Γ en la entrada (T = 150) | 1,34 | 1,07 | 0,91 |
| Con el torbellino y la presión de Bernoulli en la salida (T = 150) | **0,806** | **0,777** | **0,768** |
| Cl con la corrección completa | 9,82 | 9,74 | 9,71 |

La causa es física. Un Cl de 10 corresponde a una circulación cuyo torbellino todavía inclina la corriente unos 2° a 25 diámetros, y una condición de corriente uniforme lo ignora: la fuerza se inclina con la corriente y una parte de la sustentación aparece como arrastre. La herramienta incluye ahora, solo con el cilindro girando, el torbellino de su circulación en la entrada y la presión de Bernoulli correspondiente en la salida, como ya hacía el solver potencial. Con ello el arrastre deja de depender del dominio, dentro del 5 %, y la sustentación dentro del 1,2 %. (Las dos primeras filas son de la versión que motivó la corrección; la tercera, de la actual.) Todos los resultados que siguen se han obtenido con esta corrección. En los perfiles, con Cl < 1,5, el efecto es del orden del 1 % del arrastre y no se aplica.

### Re = 20: flujo estacionario y convergencia de malla

| α | Cl, 64 × 30 | Cl, 128 × 46 | Cl, 192 × 62 | Ingham y Tang [24] | Cd, 192 × 62 | Ingham y Tang | C_M, 192 × 62 |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 2,066 | 1,995 | 0 |
| 0,5 | 1,358 | 1,361 | 1,363 | 1,283 | 2,020 | 1,973 | −0,205 |
| 1 | 2,747 | 2,758 | 2,762 | 2,617 | 1,885 | 1,925 | −0,411 |
| 2 | 5,791 | 5,838 | 5,855 | 5,719 | 1,395 | 1,627 | −0,833 |
| 3 | 9,613 | 9,744 | 9,790 | 9,074 | 0,751 | 1,396 | −1,273 |

La sustentación converge muy deprisa: entre la malla gruesa y la fina cambia un 0,6 % a α = 1 y un 1,9 % a α = 3. Queda entre un 2 y un 8 % por encima de los valores de Ingham y Tang. El arrastre a α = 0 coincide con el consenso actual, 2,05 – 2,09 (sección 1), mientras que el de esa referencia es un 3 % menor; con el giro, la diferencia crece hasta casi la mitad a α = 3. Nuestro arrastre es independiente del dominio entre 13 y 63 diámetros, como se acaba de ver, y converge en malla (0,859, 0,777 y 0,751). La referencia, de 1990, no permite saber si arrastraba el mismo efecto del contorno exterior que se ha corregido aquí. Lo prudente es dar por validada la sustentación y tratar el arrastre a giro alto como verificado, pero no contrastado.

**Simetría.** Con α = −1 la sustentación cambia exactamente de signo (−2,7581 frente a 2,7581), el arrastre es idéntico (1,8935) y el par también cambia de signo.

### Re = 100: desprendimiento y supresión de la calle de Kármán

Malla 128 × 46:

| α | Cl | Cd | C_M | amplitud de Cl | St | 2πα |
|---|---|---|---|---|---|---|
| 0 | 0,000 | 1,326 | 0 | 0,319 | 0,158 | 0 |
| 0,5 | 1,214 | 1,271 | −0,065 | 0,330 | 0,159 | 3,14 |
| 1 | 2,476 | 1,104 | −0,132 | 0,345 | 0,160 | 6,28 |
| 1,5 | 3,864 | 0,829 | −0,200 | 0,287 | 0,158 | 9,42 |
| 1,7 | 4,450 | 0,685 | −0,228 | 0,188 | 0,156 | 10,7 |
| 1,8 | 4,758 | 0,606 | −0,242 | 0,092, decrece muy despacio | 0,155 | 11,3 |
| 1,9 | 5,099 | 0,553 | −0,256 | 0,014, se extingue | — | 11,9 |
| 2 | 5,464 | 0,511 | −0,271 | 0 | — | 12,6 |
| 2,5 | 7,498 | 0,321 | −0,346 | 0 | — | 15,7 |
| 3 | 9,963 | 0,171 | −0,425 | 0 | — | 18,8 |

Frente a Kang, Choi y Lee [21], a α = 1:

| | 64 × 30 | 128 × 46 | 192 × 62 | Kang et al. |
|---|---|---|---|---|
| Cl medio | 2,429 | 2,476 | 2,487 (−0,1 %) | 2,488 |
| Cd medio | 1,116 | 1,104 | 1,095 (+0,2 %) | 1,093 |
| amplitud de Cl | 0,324 | 0,345 | 0,326 (−10 %) | 0,363 |
| St | 0,156 | 0,160 | 0,160 (−4 %) | 0,166 |

Los coeficientes medios coinciden en la malla fina dentro del 0,5 %. La amplitud y el Strouhal heredan el déficit que ya tiene el cilindro fijo a este Reynolds (sección 1). **El giro apaga la calle de Kármán** entre α = 1,8, donde la oscilación aún tarda decenas de periodos en decaer, y α = 1,9, donde se extingue: Kang et al. dan α_L = 1,8 a Re = 100. El Strouhal apenas cambia con el giro, y el arrastre cae a la octava parte entre α = 0 y α = 3. La sustentación viscosa es del orden de la mitad de la potencial en todo el intervalo, de 0,39 a 0,53 veces 2πα.

### Re = 200 y Re = 1000

| α | Cl, 128 × 46 | Cl, 192 × 62 | Referencia | Cd, 192 × 62 | Referencia | C_M, 128 × 46 | St |
|---|---|---|---|---|---|---|---|
| 0,5 | 1,218 | — | — | — | — | −0,043 | 0,186 |
| 1 | 2,471 | — | — | — | — | −0,087 | 0,185 |
| 1,5 | 3,814 | — | — | — | — | −0,133 | 0,182 |
| 1,9 | 5,014 | — | — | — | — | −0,172 | 0,175 |
| 2 | 5,311 | — | — | — | — | −0,182 | 0,177, se extingue |
| 2,5 | 7,450 | 7,526 (−1,4 %) | 7,63 [22] | 0,184 | — | −0,234 | — |
| 3 | 10,018 | 10,154 (−2,1 %) | 10,37 [22] | 0,082 | 0,035 [22]; 0,012 [23] | −0,289 | — |
| 3, Re = 1000 | — | 10,212 (−3,7 %) | 10,60 [23] | 0,063 | −0,016 [23] | −0,122 (192 × 62; +3,4 %) | — |

A Re = 200 el desprendimiento persiste a α = 1,9 y se extingue entre 1,9 y 2: Mittal y Kumar [22] dan α_L = 1,91. El Strouhal decrece ligeramente con el giro, como encuentran ellos. A α = 2,5 y 3 la sustentación queda un 1,4 y un 2,1 % por debajo de la referencia y se acerca a ella al refinar. El arrastre es ahí muy pequeño, una diferencia entre cantidades grandes, y las referencias discrepan entre sí en un factor tres; el valor obtenido no cae lejos. A Re = 1000, con la malla fina, el par sobre el eje queda a un 3,4 % del de Padrino y Joseph [23] y la sustentación a un 3,7 %.

### Flujo potencial con giro

La circulación impuesta, Γ = 2πR·ΩR, da **Cl = 2πα con un error de −0,05 %** en la malla 128 × 46, que cae del −0,18 % al −0,01 % entre la malla gruesa y la fina. Los puntos de remanso, detectados con la casilla de puntos críticos:

| α | θ medido | θ teórico, sen θ = −α/2 | r/R medido | r/R teórico |
|---|---|---|---|---|
| 0,5 | −14,5° y −165,5° | −14,48° | 1 | 1 |
| 1 | −30,0° y −150,0° | −30,00° | 1 | 1 |
| 1,5 | −48,6° y −131,4° | −48,59° | 1 | 1 |
| 1,9 | −71,9° y −108,1° | −71,81° | 1 | 1 |
| 2,1 | silla en −88,6° | −90° | 1,349 | 1,370 |
| 2,5 | silla en −88,6° | −90° | 1,928 | 2,000 |
| 3 | silla en −91,4° | −90° | 2,625 | 2,618 |

Para α > 2 el remanso se despega del cilindro y queda en r/R = (α + √(α² − 4))/2; el error de la posición medida, del 0,3 al 3,6 %, es el tamaño de la celda donde se detecta.

### Comprobaciones independientes

**Balance de cantidad de movimiento.** El volumen de control no toca la pared, de modo que comprueba de forma independiente cómo se calculan las fuerzas con la pared en movimiento:

| Caso | Volumen | Cl balance | Cl pared | Cd balance | Cd pared |
|---|---|---|---|---|---|
| Re = 20, α = 1 | 5,8 × 3,1 D | 2,770 | 2,758 | 1,882 | 1,894 |
| Re = 20, α = 1 | 2,5 × 2,5 D | 2,768 | 2,758 | 1,895 | 1,894 |
| Re = 20, α = 3 | 5,8 × 3,1 D | 9,772 | 9,744 | 0,769 | 0,777 |
| Re = 20, α = 3 | 2,5 × 2,5 D | 9,770 | 9,744 | 0,776 | 0,777 |
| Re = 100, α = 2 | 5,8 × 3,1 D | 5,482 | 5,464 | 0,507 | 0,511 |

Coinciden dentro del 0,4 % en sustentación y del 1 % en arrastre.

**Kutta-Joukowski no vale con contornos cercanos.** La circulación medida sobre esos mismos contornos da Cl = 2Γ/(U∞D) de 4,82 y 3,74 a α = 1, frente a 2,76, y depende del contorno. En potencial la misma herramienta da 6,31 frente a 6,28, así que no es un error de medida: en el flujo viscoso la circulación cerca del cuerpo incluye la de la pared en movimiento y la vorticidad de la capa límite y de la estela que el contorno corta. La sustentación solo se relaciona con la circulación de un contorno lejano; el balance de cantidad de movimiento, en cambio, vale con cualquier contorno. Es una buena ilustración de la diferencia entre ambos teoremas.

**Sin viscosidad, sin efecto.** En Euler a M = 2 y en Navier-Stokes con pared de deslizamiento, con α = 1, la sustentación sale 0,0000 y 0,0003: la pared no transmite el giro.

![Cilindro giratorio](img/giro_validacion.png)

*Izquierda, sustentación media frente a α en los tres Reynolds, con la teoría potencial y las referencias. Centro, arrastre medio. Derecha, amplitud de la oscilación de Cl: el giro apaga el desprendimiento hacia α = 1,8–1,9 a Re = 100 y hacia α = 1,9–2 a Re = 200. Datos en `datos/giro/`, figura con `plot_giro.py`.*

## 18. Disco actuador

Esta sección valida el disco actuador con el solver de Euler ([modelo](01-modelo.md#disco-actuador)); la versión en flujo potencial tiene la suya, la 19. Se compara con la **teoría de cantidad de movimiento de Rankine-Froude**, que para un disco con salto de presión uniforme es exacta en media en flujo no viscoso: la velocidad media en el disco y la de la estela lejana quedan fijadas por C_T, sea el disco circular o, como aquí, una franja 2D. Como el solver es compresible, la referencia principal es la misma teoría en versión compresible al Mach del cálculo, M∞ = 0,3 (tubo de corriente unidimensional, isentrópico fuera del disco, con el mismo salto que impone el solver; `validacion/disco/teoria_comp.py`). Se indica también la incompresible, a la que tiende cuando M → 0. Todos los casos llegan al estado estacionario en 6000 a 10 000 iteraciones.

### Barrido de C_T en tres mallas

Velocidad media en el disco, u_disco/U∞. C_T es el aplicado, un 2 % menor que el nominal porque el salto se anula en las puntas:

| Funcionamiento | C_T | Teoría, M = 0,3 | Teoría incompresible | 96 × 42 | 128 × 51 | 160 × 59 | Error, malla fina |
|---|---|---|---|---|---|---|---|
| Turbina | 0,196 | 0,9438 | 0,9483 | 0,9447 | 0,9447 | 0,9445 | +0,1 % |
| Turbina | 0,392 | 0,8815 | 0,8899 | 0,8845 | 0,8842 | 0,8839 | +0,3 % |
| Turbina | 0,588 | 0,8097 | 0,8209 | 0,8173 | 0,8164 | 0,8156 | +0,7 % |
| Turbina | 0,784 | 0,7202 | 0,7323 | 0,7393 | 0,7368 | 0,7347 | +2,0 % |
| Turbina | 0,872 | 0,6676 | 0,6786 | 0,6988 | 0,6948 | 0,6916 | +3,6 % |
| Turbina | 0,931 | 0,6227 | 0,6312 | 0,6690 | 0,6636 | 0,6593 | +5,9 % |
| Hélice | 0,490 | 1,1241 | 1,1103 | 1,1239 | 1,1237 | 1,1239 | −0,02 % |
| Hélice | 0,980 | 1,2341 | 1,2036 | 1,2351 | 1,2344 | 1,2345 | +0,03 % |
| Hélice | 1,960 | 1,4322 | 1,3603 | 1,4376 | 1,4357 | 1,4351 | +0,2 % |

En **hélice** el resultado coincide con la teoría compresible dentro del 0,2 % en las tres mallas, y el rendimiento propulsivo η = T·U∞/P queda a menos del 1 % de 1/(1 + a′): 0,888, 0,807 y 0,692 frente a 0,890, 0,810 y 0,698. Nótese que a M = 0,3 la diferencia entre la teoría compresible y la incompresible ya es del 2 al 5 %, y la simulación sigue a la primera.

En **turbina** con carga baja y moderada, hasta C_T ≈ 0,6, el acuerdo es igual de bueno (error por debajo del 1 %). Con carga alta la simulación **frena menos el fluido** de lo que predice la teoría: el error crece al 2 % en C_T = 0,78, al 3,6 % cerca del óptimo de Betz y al 6 % en C_T = 0,93, y se reduce despacio al refinar la malla. En consecuencia, el coeficiente de potencia C_P = C_T·u_disco/U∞ queda por encima de la teoría cerca del óptimo, 0,602 frente a 0,582 en C_T = 0,87 con la malla fina, y sigue creciendo hasta C_T = 0,93 (0,612): la simulación **no reproduce el máximo de Betz** dentro del intervalo de C_T admitido.

### Por qué falla la turbina muy cargada

En 2D la velocidad que la estela induce en el disco decae solo como h/x con la distancia x a la que está cada tramo de estela (h es el semidiámetro): las láminas de vorticidad situadas a diez diámetros aún aportan un 1 o 2 % de la inducción. La malla en O se ensancha hacia fuera y la difusión numérica acaba mezclando la estela a unos diez o quince diámetros, de modo que la estela lejana «falta» y el disco frena menos el fluido. El efecto crece con la carga porque la estela de una turbina muy cargada es lenta, ancha (casi el doble que el disco en C_T = 0,89) y con capas de cortadura intensas, mientras que la de la hélice es rápida y estrecha. Los estudios hechos durante el desarrollo, en turbina con C_T = 0,87, lo confirman (`datos/disco/desarrollo_*.json`; corresponden a versiones intermedias del esquema, que se indican):

| Estudio | Resultado, u_disco/U∞ (teoría 0,6676) |
|---|---|
| Flujo numérico, malla 96 × 42: HLL, HLLC, HLLC con corrección de bajo Mach | 0,721; 0,715; 0,699 |
| Cinco mallas, HLLC sin corrección de bajo Mach (64 a 192 puntos sobre el disco) | 0,722; 0,715; 0,708; 0,703; 0,698 |
| Contorno exterior a 20, 40 y 80 diámetros (HLLC, malla 128 × 51) | 0,711; 0,708; 0,707 |
| M∞ = 0,30 y 0,45 (versión final, malla 96 × 42; teorías 0,6676 y 0,6523) | 0,700; 0,681 (+4,8 % y +4,4 %) |

El contorno exterior apenas influye (0,1 % entre 40 y 80 diámetros), el Mach tampoco cambia el error relativo, y lo que más lo reduce es conservar la estela: HLLC frente a HLL, la corrección de bajo Mach y la malla. También se probó a añadir capas radiales a la malla: la estela llega más lejos, pero la convergencia al estado estacionario se vuelve muy lenta y el resultado depende de cuántas iteraciones se den, por lo que se descartó.

### Volumen de control y Bernoulli

El **volumen de control** no toca el disco, así que comprueba de forma independiente que la fuerza que se le ha impuesto al fluido se recupera como flujo de cantidad de movimiento (malla 128 × 51):

| Caso | Volumen (D) | Encierra el disco | Fuerza del balance, C_x | Empuje aplicado | Cierre de masa |
|---|---|---|---|---|---|
| Hélice, C_T = 0,98 | 0,8 × 1,4 | sí | −0,970 | −0,980 | 0,00 % |
| Hélice, C_T = 0,98 | 2,0 × 2,2 | sí | −0,959 | −0,980 | 0,03 % |
| Hélice, C_T = 0,98 | 2,6 × 2,6 | sí | −0,965 | −0,980 | 0,10 % |
| Hélice, C_T = 0,98 | 1,4 × 1,6, solo estela | no | −0,008 | 0 | 0,26 % |
| Turbina, C_T = 0,59 | 0,8 × 1,4 | sí | 0,589 | 0,588 | 0,02 % |
| Turbina, C_T = 0,59 | 2,0 × 2,2 | sí | 0,585 | 0,588 | 0,05 % |
| Turbina, C_T = 0,59 | 2,6 × 2,6 | sí | 0,593 | 0,588 | 0,13 % |
| Turbina, C_T = 0,59 | 1,4 × 1,6, solo estela | no | −0,005 | 0 | 0,06 % |
| Turbina, C_T = 0,87 | 2,0 × 2,2 | sí | 0,873 | 0,872 | 0,12 % |

El balance reproduce el empuje dentro del 2 % en hélice y del 1 % en turbina, sea cual sea el tamaño del volumen, y da prácticamente cero si el volumen deja fuera el disco. El balance de energía mecánica también recoge la potencia del disco: en turbina con C_T = 0,59 el volumen pierde entre 0,49 y 0,51 (en unidades de ½ρU∞³D) frente a la potencia extraída de 0,479, y en hélice gana 1,14 frente a la aportada de 1,215. La diferencia, del 3 al 6 %, es razonable para un balance mecánico que no cuenta la energía que, en flujo compresible, pasa a energía interna.

El **balance de energía compresible** (pestañas «Balance de energía» y «Diagrama de flujos») sí la cuenta, y cierra mejor. Con el volumen de 2,0 × 2,2 D, en unidades de ½ρ∞U∞³D:

| Caso, malla 128 × 51 | Compresión | Expansión | Residuo de la interna | Lo que falta en la cinética | Potencia impuesta |
|---|---|---|---|---|---|
| Hélice, C_T = 0,98 | 1,280 | 0,925 | −0,003 | 1,244 | 1,215 (+2,4 %) |
| Turbina, C_T = 0,87 | 0,691 | 1,103 | −0,078 | −0,571 | −0,599 (−4,7 %) |

Lo que la energía cinética gana o pierde sin que lo expliquen los demás términos es la potencia del disco. En versiones anteriores este balance estaba mal: la divergencia de las dos filas de celdas pegadas al disco no contaba el caudal que lo atraviesa, daba compresiones y expansiones de 12 a 20 (en las mismas unidades) y dejaba en la energía interna un residuo de 1,3 en la hélice.

La herramienta de **Bernoulli**, con una línea de corriente que atraviesa el disco, muestra la presión total constante antes y después, y un salto en el disco igual al que este impone en su parte central (C_T nominal): +1,03 q∞ en hélice (salto impuesto 1,00 q∞; con la malla 96 × 42, +0,99) y −0,58 q∞ en turbina (salto 0,60 q∞), con la definición isentrópica de p₀ a M = 0,3. En la turbina con C_T = 0,87 el salto medido al final de la vista es −0,82 q∞, un 6 % por debajo, coherente con la mezcla numérica de la estela descrita arriba. Una línea que pasa por fuera del disco conserva su presión total.

![Disco actuador](img/disco_validacion.png)

*Izquierda, potencia extraída por la turbina frente a C_T, con la teoría compresible e incompresible y el límite de Betz. Centro, velocidad media en el disco en turbina y en hélice. Derecha, rendimiento propulsivo ideal de la hélice. Datos en `datos/disco/`, figura con `plot_disco.py`.*

## 19. Disco actuador en flujo potencial

El disco del solver potencial ([modelo](01-modelo.md#disco-actuador-en-flujo-potencial)) es el de la teoría de cantidad de movimiento sin más idealizaciones que las suyas: incompresible, no viscoso, con carga uniforme y la estela limitada por dos láminas de vorticidad libres. Se valida en seis frentes: la teoría unidimensional de Rankine-Froude [25], la convergencia con la discretización de las láminas, un cálculo independiente, las condiciones que deben cumplir las láminas, los balances integrales sobre el campo y el tubo de corriente. Todas las cifras son de la página real, salvo las del cálculo independiente.

### Frente a la teoría unidimensional

La teoría unidimensional se deduce para un tubo de corriente. Su predicción para el disco 2D con estela libre no es evidente de antemano: el caudal, el empuje y la potencia son exactos por construcción, pero la relación entre la velocidad en el disco y la de la estela (teorema de Froude) depende de que el balance de cantidad de movimiento cierre sin contribución de la presión en el tubo de corriente. En el límite lineal, con las láminas rectas, el teorema se cumple exactamente: dos láminas semiinfinitas inducen en el disco una velocidad uniforme igual a la mitad de la que inducen lejos aguas abajo [28].

| Funcionamiento | C_T | Teoría u_disco/U∞ | Discretización por defecto | Fina | Muy fina | Richardson | Desviación por defecto | C_P o η (teoría) |
|---|---|---|---|---|---|---|---|---|
| Turbina | 0,05 | 0,98734 | 0,98734 | 0,98734 | — | — | 0,000 % | 0,0494 (0,0494) |
| Turbina | 0,2 | 0,94721 | 0,94722 | 0,94722 | 0,94722 | 0,94722 | 0,000 % | 0,1894 (0,1894) |
| Turbina | 0,4 | 0,88730 | 0,88730 | 0,88730 | — | — | 0,000 % | 0,3549 (0,3549) |
| Turbina | 0,6 | 0,81623 | 0,81622 | 0,81622 | 0,81623 | 0,81623 | −0,001 % | 0,4897 (0,4897) |
| Turbina | 0,8 | 0,72361 | 0,72355 | 0,72358 | — | — | −0,007 % | 0,5788 (0,5789) |
| Turbina | 0,89 | 0,66583 | 0,66572 | 0,66577 | 0,66580 | 0,66583 | −0,016 % | 0,5925 (0,5926) |
| Turbina | 0,95 | 0,61180 | 0,61163 | 0,61171 | 0,61176 | 0,61181 | −0,029 % | 0,5810 (0,5812) |
| Hélice | 0,5 | 1,11237 | 1,11239 | 1,11238 | — | — | 0,001 % | 0,8990 (0,8990) |
| Hélice | 1 | 1,20711 | 1,20716 | 1,20713 | 1,20712 | 1,20711 | 0,004 % | 0,8284 (0,8284) |
| Hélice | 2 | 1,36603 | 1,36625 | 1,36612 | 1,36608 | 1,36603 | 0,017 % | 0,7319 (0,7321) |

Discretización por defecto: primer segmento de 0,25 % de D y un 6 % más largo cada uno (175 segmentos hasta 1000 D); fina: 0,0625 % y 3 % (366); muy fina: 0,03 % y 1,5 % (728). Intensidad lineal en cada segmento y continua en los nodos. El error es de primer orden en el crecimiento de los segmentos: se divide por dos al dividir por dos el crecimiento, y la extrapolación de Richardson de las dos más finas cae a menos de 10⁻⁵ U∞ de la teoría en todos los casos. **La teoría unidimensional resulta exacta para el disco 2D de carga uniforme**, también con carga alta, y el modelo la reproduce con su error de discretización, que con la discretización por defecto es inferior al 0,03 % en todo el rango. En particular, **C_P alcanza su máximo, 0,5925 frente a 16/27 = 0,5926, en C_T ≈ 8/9, y baja después**: el límite de Betz se reproduce. A C_T = 0,05 la velocidad en el disco, 0,98734 U∞, coincide también con la del límite lineal, 1 − C_T/4 = 0,98750, hasta el término de segundo orden.

El tamaño de la estela calculada importa poco en el disco y mucho en la estela lejana, porque en 2D la velocidad inducida decae como h/x. Con la turbina a C_T = 0,89, la velocidad en el disco es 0,665992, 0,665789, 0,665730 y 0,665724 U∞ con estelas de 50, 100, 300 y 1000 D, y no cambia en las seis cifras con 3000 y 10 000 D (0,665724 y 0,665723); la velocidad en el eje a la mitad de la estela, 0,357, 0,345, 0,336, 0,333, 0,332 y 0,332 U∞, tiende despacio a la de la teoría, √(1 − C_T) = 0,332 U∞. La herramienta usa 1000 D y lee la estela lejana a 500 D.

### Cálculo independiente

Un segundo cálculo, en Python (`validacion/disco_potencial/ref_vortex.py`), resuelve el mismo problema con otra formulación: las láminas se describen por su ordenada en estaciones x fijas, no por longitud de arco, con intensidad constante en cada tramo; se actualizan integrando la pendiente v/u; y el caudal se obtiene de la función de corriente analítica de los segmentos en las dos puntas del disco, sin cuadratura de la velocidad.

| Funcionamiento | C_T | 130 estaciones | 260 | 520 | Richardson | Teoría |
|---|---|---|---|---|---|---|
| Turbina | 0,2 | 0,947215 | 0,947215 | 0,947214 | 0,947214 | 0,947214 |
| Turbina | 0,6 | 0,816276 | 0,816256 | 0,816247 | 0,816238 | 0,816228 |
| Turbina | 0,8 | 0,723890 | 0,723762 | 0,723698 | 0,723635 | 0,723607 |
| Turbina | 0,8889 | 0,667434 | 0,667077 | 0,666893 | 0,666710 | 0,666658 |
| Turbina | 0,95 | 0,613902 | 0,612945 | 0,612428 | 0,611910 | 0,611803 |
| Hélice | 0,5 | 1,112377 | 1,112375 | 1,112374 | 1,112374 | 1,112372 |
| Hélice | 1 | 1,207131 | 1,207119 | 1,207115 | 1,207110 | 1,207107 |
| Hélice | 2 | 1,366145 | 1,366082 | 1,366053 | 1,366023 | 1,366025 |

Converge también a la teoría, con un error extrapolado inferior a 1,1 · 10⁻⁴ U∞, y confirma de forma independiente que el teorema de Froude es exacto para este problema. Converge más despacio que el de la herramienta porque su intensidad es constante a trozos.

### Condiciones de las láminas

Cada lámina debe ser línea de corriente y no soportar fuerza: la presión estática debe ser la misma a ambos lados. Evaluada a 10⁻⁶ D a cada lado en siete puntos de la lámina superior, la diferencia es inferior a 2 · 10⁻⁴ q∞ en hélice y en turbina con todas las discretizaciones. Que sea línea de corriente lo impone la iteración en los puntos medios de los segmentos; entre ellos, la lámina deja pasar un caudal que mide el error de la discretización: el caudal entre las dos láminas de la turbina a C_T = 0,89 difiere del que atraviesa el disco en un 0,03 % a 0,5 D, un 0,05 % a 20 D y un 0,06 % a 100 D. Con intensidad constante a trozos, como en una versión anterior, la diferencia crecía hasta el 0,9 % a 20 D y el 2,1 % a 100 D, porque los saltos de intensidad en los nodos inducen una velocidad normal singular. En la estela lejana de la turbina a C_T = 0,89 (a 500 D), la velocidad dentro es 0,3330 U∞ y fuera 1,0004 U∞: el salto, −0,6674 U∞, es J/(ρq̄) = −0,445/0,6667.

La velocidad axial a lo largo del disco no es uniforme cerca de las puntas: en la turbina a C_T = 0,89 vale 0,680 U∞ en el centro, 0,659 a 0,4 D y 0,62 a 0,475 D. Es la curvatura de las láminas junto a la punta, que la teoría lineal no tiene y que también aparece en cálculos no lineales de discos actuadores [28]; la teoría unidimensional se cumple en media.

### Balances integrales y Bernoulli

| Caso | Volumen (D) | Encierra el disco | Fuerza del balance, C_x | Empuje impuesto | Potencia del balance | J·Q | Cierre de masa |
|---|---|---|---|---|---|---|---|
| Hélice, C_T = 1 | 0,8 × 1,4 | sí | −1,0006 | −1,000 | 1,2078 | 1,2072 | 0,01 % |
| Hélice, C_T = 1 | 2,0 × 2,2 | sí | −1,0001 | −1,000 | 1,2073 | 1,2072 | 0,00 % |
| Hélice, C_T = 1 | 2,6 × 2,6 | sí | −1,0001 | −1,000 | 1,2072 | 1,2072 | 0,00 % |
| Hélice, C_T = 1 | 1,4 × 1,6, solo estela | no | −0,0002 | 0 | 0,0002 | 0 | 0,00 % |
| Turbina, C_T = 0,6 | 2,0 × 2,2 | sí | 0,5999 | 0,600 | −0,4897 | −0,4897 | 0,00 % |
| Turbina, C_T = 0,6 | 2,6 × 2,6 | sí | 0,6004 | 0,600 | −0,4901 | −0,4897 | 0,01 % |
| Turbina, C_T = 0,89 | 0,8 × 1,4 | sí | 0,8901 | 0,890 | −0,5927 | −0,5925 | 0,03 % |
| Turbina, C_T = 0,89 | 2,0 × 2,2 | sí | 0,8903 | 0,890 | −0,5929 | −0,5925 | 0,04 % |
| Turbina, C_T = 0,89 | 2,6 × 2,6 | sí | 0,8897 | 0,890 | −0,5924 | −0,5925 | 0,01 % |
| Turbina, C_T = 0,89 | 1,4 × 1,6, solo estela | no | −0,0013 | 0 | 0,0014 | 0 | 0,12 % |

Fuerza y potencia adimensionalizadas con ½ρU∞²D y ½ρU∞³D. El volumen de control evalúa el campo exacto del modelo en 1536 puntos por lado (el resultado no depende de la malla: es el mismo con las de 96 × 42, 128 × 51 y 160 × 59). Recupera el empuje impuesto, J·D, y la potencia, J·Q, dentro del 0,1 %, cierra la masa mejor que el 0,05 % (el 0,12 % en el volumen de la estela de la turbina, que corta las láminas lejos del disco) y da cero si deja fuera el disco: las láminas no soportan fuerza y el campo es coherente con el salto impuesto. Con 192 puntos por lado, como en el resto de casos, el error crecía hasta el 1,5 %: el salto de velocidad en las láminas cae dentro de un intervalo de integración, y por eso con el disco en potencial se usan más puntos.

La herramienta de **Bernoulli** muestra la presión total constante a cada lado del disco y un salto en él de 1,000 q∞ en hélice con C_T = 1 (−0,600 q∞ en turbina con C_T = 0,6, −0,890 q∞ con C_T = 0,89); una línea que pasa por fuera del disco conserva p₀ = 1,000 q∞. Aquí el salto es exacto por construcción y la herramienta lo muestra; la comprobación está en los balances.

### Tubo de corriente

El volumen de control en forma de tubo de corriente ([modelo](01-modelo.md#disco-actuador-en-flujo-potencial)) comprueba los dos balances de los problemas de clase y lo que hace falta alejarse para que la presión en la entrada y la salida sea la ambiente. Caras simétricas, a la misma distancia d del disco:

| Caso | d (D) | (p − p∞)/q∞ entrada / salida | Balance de energía / J·Q | ΔEc / J·Q | Balance de cantidad de movimiento / J·D | Δ(ρu²) / J·D | F. presión laterales | Caudal salida / entrada |
|---|---|---|---|---|---|---|---|---|
| Hélice, C_T = 1 | 1,0 | −0,111 / 0,112 | 1,0002 | 77,7 % | 1,0003 | 77,3 % | −0,0016 | 1,0002 |
| Hélice, C_T = 1 | 10,1 | −0,011 / 0,011 | 1,0000 | 97,8 % | 0,9999 | 97,7 % | 0,0002 | 1,0000 |
| Hélice, C_T = 1 | 98,3 | −0,001 / 0,001 | 1,0000 | 99,8 % | 0,9998 | 99,8 % | 0,0002 | 1,0000 |
| Hélice, C_T = 2 | 1,0 | −0,190 / 0,185 | 1,0003 | 81,3 % | 1,0000 | 80,3 % | −0,0056 | 1,0003 |
| Hélice, C_T = 2 | 98,3 | −0,002 / 0,002 | 1,0000 | 99,8 % | 0,9995 | 99,8 % | 0,0014 | 1,0000 |
| Turbina, C_T = 0,6 | 1,0 | 0,112 / −0,099 | 1,0004 | 64,8 % | 1,0003 | 64,2 % | 0,0032 | 0,9998 |
| Turbina, C_T = 0,6 | 10,1 | 0,014 / −0,015 | 1,0002 | 95,1 % | 1,0000 | 94,9 % | 0,0000 | 0,9999 |
| Turbina, C_T = 0,6 | 98,3 | 0,002 / −0,002 | 1,0002 | 99,5 % | 1,0000 | 99,5 % | −0,0001 | 0,9999 |
| Turbina, C_T = 0,89 | 1,0 | 0,219 / −0,146 | 1,0003 | 59,0 % | 0,9993 | 56,6 % | 0,0281 | 0,9995 |
| Turbina, C_T = 0,89 | 10,1 | 0,033 / −0,036 | 1,0002 | 92,2 % | 0,9993 | 89,9 % | 0,0036 | 0,9995 |
| Turbina, C_T = 0,89 | 98,3 | 0,004 / −0,005 | 1,0000 | 99,0 % | 0,9992 | 98,7 % | −0,0007 | 0,9996 |

Fuerzas en ½ρU∞²D. Los dos balances cierran dentro del 0,04 % en energía y del 0,08 % en cantidad de movimiento a cualquier distancia, y el caudal se conserva dentro del 0,05 %: las paredes son líneas de corriente del campo calculado. La presión media en las caras decae como 1/d, como corresponde a una perturbación 2D, y con ella la parte de la potencia y del empuje que no explican la energía cinética y el flujo de cantidad de movimiento: con las caras a 1 D esa parte es del 19 al 43 %; a 100 D, inferior al 1,3 %. La fuerza de presión sobre las paredes laterales del tubo es pequeña a cualquier distancia, un 3 % del empuje con la turbina más cargada y las caras a 1 D, y tiende a cero lejos, coherente con que el teorema de Froude sea exacto: en el balance de cantidad de movimiento con las caras en el infinito no queda más fuerza que la del disco.

![Disco actuador en flujo potencial](img/disco_pot_validacion.png)

*Izquierda, potencia extraída por la turbina frente a C_T: teoría unidimensional, modelo potencial y, para comparar, Euler a M∞ = 0,3 con la malla 160 × 59. Centro, convergencia de la velocidad en el disco hacia la teoría al refinar las láminas, de primer orden. Derecha, lámina superior para varias cargas: la estela de la turbina se ensancha y la de la hélice se estrecha. Datos en `datos/disco_potencial/`; figura con `plot_disco_pot.py`.*

Reproducir: [tubo de corriente, hélice, caras a 20 y 62 D](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=disk&naca=2412&solver=p&mach=0.3&al=0&U=1&nu=-3.00&res=2&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=u&dm=h&dct=1&k=sl.tc&zm=100&tci=55&tco=72) · [turbina, C_T = 0,89](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=disk&naca=2412&solver=p&mach=0.3&al=0&U=1&nu=-3.00&res=2&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=v&dm=t&dct=0.89&k=sl.pt) · [hélice, C_T = 2](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=disk&naca=2412&solver=p&mach=0.3&al=0&U=1&nu=-3.00&res=2&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=u&dm=h&dct=2&k=sl.pt) · [volumen de control, hélice](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=disk&naca=2412&solver=p&mach=0.3&al=0&U=1&nu=-3.00&res=2&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=u&dm=h&dct=1&k=sl.vc&vcr=57.6,29.4,249.6,240.6)

## 20. Corte lineal

La herramienta de corte lineal muestrea los campos a lo largo de un segmento con la misma interpolación bilineal que el volumen de control y Bernoulli, y de las variables primitivas interpoladas deduce las demás (Mach, temperatura, entropía, presión total). Se ha contrastado en tres situaciones con solución exacta; los resultados están en [`datos/corte/corte.json`](../datos/corte/corte.json) y el script en [`validacion/corte/corte.js`](../validacion/corte/corte.js).

**Cilindro en flujo potencial.** D = 0,6 y tres segmentos: vertical sobre el centro, de y = 1,04 R a 2,5 R; horizontal aguas arriba, hasta 1,04 R del punto de remanso, y uno oblicuo que pasa por encima del cilindro. Se compara con la solución exacta u − iv = U∞(1 − R²/z²). Los errores máximos son:

| Malla | Segmento | máx \|Δu\|/U∞ | máx \|Δv\|/U∞ | máx \|ΔCp\| | \|Cp\| máximo en el segmento |
|---|---|---|---|---|---|
| 128 × 46 | vertical | 0,0078 | 0,0008 | 0,022 | 2,70 |
| 128 × 46 | horizontal | 0,0028 | 0,0007 | 0,005 | 0,99 |
| 128 × 46 | oblicuo | 0,0057 | 0,0041 | 0,022 | 2,49 |
| 160 × 59 | vertical | 0,0060 | 0,0008 | 0,018 | 2,70 |
| 160 × 59 | horizontal | 0,0023 | 0,0008 | 0,003 | 0,99 |
| 160 × 59 | oblicuo | 0,0044 | 0,0030 | 0,019 | 2,49 |

El error máximo está siempre junto a la pared, donde el gradiente es mayor, y baja al refinar la malla. Es del orden del 0,5 % de la velocidad y del 0,7 % del Cp.

**Disco actuador en flujo potencial.** Hélice con C_T = 1 y segmento horizontal a y = 0,2 D, de −1,3 D a 3,4 D. Aquí el campo se evalúa exacto, sin interpolar, y la presión total del corte es 1,000000 q∞ en todo el tramo de aguas arriba y 2,000000 q∞ en todo el de aguas abajo: el salto es C_T, sin error apreciable.

**Choque oblicuo en el diamante.** Diamante del 6 % a M = 2 y α = 0°, segmento vertical en x/c = 0,25 (a un cuarto de cuerda del borde de ataque), de y/c = 0,02 a 0,5. Entre la pared y el choque el flujo es uniforme y la teoría del choque oblicuo, con θ = arctan 0,06 = 3,43°, da β = 32,9°. Se compara la media del corte en esa zona:

| Magnitud | Corte | Choque oblicuo | Desviación |
|---|---|---|---|
| Posición del choque, y/c | 0,1616 | 0,1616 | 0 |
| p/p∞ | 1,2057 | 1,2091 | −0,3 % |
| ρ/ρ∞ | 1,1422 | 1,1451 | −0,3 % |
| T/T∞ | 1,0556 | 1,0560 | −0,04 % |
| Mach | 1,879 | 1,877 | +0,1 % |
| p₀/p₀∞ | 0,9993 | 0,9993 | 0 |
| T₀/T₀∞ | 1,0004 | 1 | +0,04 % |
| (s − s∞)/c_v | 0,0009 | 0,0002 | entropía numérica |

Aguas arriba del choque todas las variables valen 1 dentro del 0,1 %. La posición del choque se ha tomado donde p/p∞ cruza la media de sus dos niveles: el esquema lo extiende en unas cuatro celdas, pero su centro coincide con la teoría. La temperatura de remanso se conserva dentro del 0,04 %, como corresponde a un flujo adiabático, también a través del choque.

![Validación del corte lineal](img/corte_validacion.png)

*Izquierda, u/U∞ a lo largo de la vertical sobre el cilindro potencial, en dos mallas, frente a la solución exacta. Derecha, p/p∞, ρ/ρ∞ y T/T∞ a lo largo de la vertical en x/c = 0,25 del diamante a M = 2; en punteado, la teoría del choque oblicuo y su posición.*

Reproducir: [cilindro potencial, corte vertical](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=cyl&naca=2412&solver=p&mach=0.8&al=8&U=1&nu=-2.8&res=3&wall=slip&fld=u&tp=2&td=6&dc=0.6&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&vcv=t&om=0&dm=h&dct=1&zm=5&tci=10&tco=27&lcv=u&k=sl.lc&lcs=137.1,81.5,137.1,6.4) · [diamante a M = 2, corte a través del choque](https://navasmontilla.github.io/AeroDidactica/aerodidactica.html#shape=diam&naca=2412&solver=e&mach=2&al=0&U=1&nu=-2.8&res=2&wall=slip&fld=M&tp=2&td=6&dc=0.3&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&vcv=t&om=0&dm=h&dct=1&zm=5&tci=10&tco=27&lcv=pp&k=sl.lc&lcs=137.1,131.6,137.1,49.3)

## 21. Núcleo en C y mallas finas

Los solvers de Navier-Stokes y Euler se tradujeron de JavaScript a C, compilado a WebAssembly, y el de Euler pasó a un hilo aparte ([modelo](01-modelo.md#5-implementación-núcleo-en-c-e-hilo-aparte)). Eso exige comprobar tres cosas: que el núcleo nuevo es el mismo método, que ningún resultado publicado cambia y qué aportan las mallas que ahora son viables.

### El núcleo nuevo frente a la referencia

La página conserva el solver original en JavaScript, de modo que los dos se pueden ejecutar con la misma malla y el mismo estado inicial y compararse celda a celda ([`equivalencia.js`](../validacion/regresion/equivalencia.js)):

| 17 casos: todas las geometrías, M = 0,3 a 3, Re = 40 a 2500, giro, deslizamiento y arranque impulsivo | Euler | Euler con disco (HLLC) | Navier-Stokes |
|---|---|---|---|
| Pasos comparados | 200 – 300 | 200 – 300 | 40 – 60 |
| Diferencia máxima en u, v y p | 7·10⁻¹⁴ | 6·10⁻¹² | 6·10⁻¹³ |
| Tiempo por iteración, JavaScript → C (malla 96) | 4,8 → 0,34 ms | 7,2 → 0,57 ms | 8 – 16 → 1,1 – 1,7 ms |
| Aceleración por celda | 13 a 15 veces | 12 a 13 veces | 5 a 14 veces |

Es redondeo: el orden de las sumas cambia, el método no. En el uso real la ganancia en Euler se nota más, porque antes el cálculo compartía el hilo con el dibujo: el caso transónico de la sección 7 en la malla 96 × 42 entra en el 1 % de su valor final a los 4,5 s, frente a 67 s antes; el cilindro a M = 2 en la 128 × 51, a los 0,7 s frente a 8,7 s. Navier-Stokes pasa de 64 a 171 pasos por segundo en la malla 128 × 46, cerca de los 180 que permite el ritmo de la animación. (Tiempos medidos en un servidor de dos núcleos sin tarjeta gráfica; en un portátil actual son menores.)

El hilo se comprueba aparte ([`hilo.js`](../validacion/regresion/hilo.js)): da el mismo campo, **bit a bit**, que el cálculo directo con las mismas iteraciones; en 60 cambios seguidos de ángulo, Mach y malla con el cálculo en marcha no se mezcla nunca el campo de un caso con el de otro, y el estado final es el mismo que en frío; la pausa lo detiene, y la página sigue calculando si el navegador no admite hilos, no admite WebAssembly o el hilo falla.

### Todos los casos, repetidos

Al pasar los solvers a C se repitieron **los 296 casos de esta página** con los tres solvers, y los resultados eran iguales a los publicados: en Euler y potencial, en todas las cifras; en Navier-Stokes, hasta la quinta o sexta, porque el gradiente conjugado se detiene por tolerancia y una iteración de más o de menos mueve esas cifras.

Tras las correcciones de la segunda revisión externa se han vuelto a repetir todos, y se han comparado con los anteriores ([`compara_validacion.py`](../validacion/regresion/compara_validacion.py) y [`cabeceras.py`](../validacion/regresion/cabeceras.py)):

| Grupo | Casos | Resultado |
|---|---|---|
| Euler: NACA 0012, cilindro, diamante, proyectil | 54 | iguales en todas las cifras guardadas |
| Euler: disco actuador, volumen de control y Bernoulli | 40 | velocidades, fuerzas y teoría, iguales; en los volúmenes que encierran el disco cambian los términos p∇·v y la disipación, que estaban mal (sección 18) |
| Potencial: perfiles, cilindro con y sin giro, disco y tubo de corriente, balances | 108 | iguales en todas las cifras guardadas |
| Navier-Stokes: cilindro, placa, NACA, deslizamiento | 22 | cambian por la condición de salida: menos del 0,1 % en la placa, del 0,6 al 0,7 % en el Cd del cilindro y del 1 al 2 % en el Cl del NACA 0012 |
| Navier-Stokes: cilindro giratorio | 46 | cambian: hasta un 1 % en Cl y Cd; algo más en Cd donde es muy pequeño, a giro alto |
| Navier-Stokes: volumen de control, Bernoulli y arranque impulsivo | 23 | cambian: del 2 al 4 % en el Cl del NACA 2412 a Re = 1000 |
| Corte lineal, los tres segmentos de la sección 20 | 3 | iguales |

Las mallas finas de Euler se han repetido también: Cl y Cd coinciden hasta la quinta cifra. No se han repetido los dos estudios de desarrollo del disco actuador (`datos/disco/desarrollo_*.json`), hechos con versiones intermedias del esquema. Las correcciones tienen su propia prueba, [`revision.js`](../validacion/regresion/revision.js).

Las tablas de las secciones anteriores son las nuevas, y también las capturas de pantalla de Navier-Stokes, que se han rehecho con la versión corregida.

### Qué aportan las mallas finas

![Mallas finas en Euler](img/mallas_finas.png)

*(a) Arrastre en flujo subsónico, que debería ser nulo. (b) Presión sobre la línea de remanso del cilindro a M = 3: el choque ocupa siempre una o dos celdas, y por eso se estrecha al refinar. (c) Desviación del diamante del 6 % a M = 2 y α = 4° respecto a la teoría de choque-expansión.*

| Euler | 128 × 51 | 256 × 102 | 384 × 136 | 512 × 204 | Referencia |
|---|---|---|---|---|---|
| NACA 0012, M = 0,5, α = 2°: Cl | 0,2756 | 0,2801 | 0,2816 | 0,2820 | 0,2865 |
| NACA 0012, M = 0,5, α = 2°: Cd | 0,0032 | 0,0009 | 0,0004 | 0,0003 | 0 |
| NACA 0012, M = 0,8, α = 1,25°: Cl | 0,3561 | 0,3515 | 0,3493 | 0,3466 | 0,3520 |
| NACA 0012, M = 0,8, α = 1,25°: Cd | 0,0244 | 0,0230 | 0,0226 | 0,0224 | 0,0226 |
| Cilindro, M = 0,38: Cd | 0,0383 | 0,0083 | — | — | 0 |
| Cilindro, M = 2: Cp de remanso | 1,665 | 1,654 | 1,656 | 1,660 | 1,657 |
| Cilindro, M = 2: Δ/R | 1,319 | 1,313 | 1,320 | 1,324 | 1,241 (correlación) |
| Cilindro, M = 3: Cp de remanso | 1,764 | 1,754 | 1,749 | 1,750 | 1,756 |
| Cilindro, M = 3: Δ/R | 0,702 | 0,700 | 0,696 | 0,697 | 0,649 (correlación) |
| Diamante 6 %, M = 2, α = 4°: Cl | 0,16212 | 0,16236 | 0,16241 | 0,16247 | 0,16257 |
| Diamante 6 %, M = 2, α = 4°: Cd | 0,01975 | 0,01978 | 0,01979 | 0,01980 | 0,01981 |
| Proyectil, M = 2: presión total perdida en la pared | 4,1 % (160 × 59) | 2,3 % | 1,8 % | 1,4 % | 0 |
| Hélice, C_T = 1: u_estela/U∞ | 1,392 | 1,406 | 1,406 | — | 1,407 |
| Turbina, C_T = 0,87: C_P | 0,605 | 0,596 | — | — | 0,582 |

- **El error de discretización baja como debe.** El arrastre espurio cae por un factor 3,6 (perfil) y 4,6 (cilindro) entre la 128 y la 256: segundo orden. En la malla 512 el del perfil es de 0,0003.
- **No hay carbunclo.** La onda de proa del cilindro sale lisa y simétrica (10⁻¹³) en todas las mallas a M = 2 y 3, y la presión de remanso queda dentro del 0,4 % de Rayleigh-Pitot. Es la ventaja de HLL: con HLLC la misma prueba deforma el choque y sube el Cp de remanso un 17 % a M = 3.
- **Lo que no mejora no era de la malla.** El Cl transónico y el subsónico quedan un 1,5 % por debajo de la referencia por el tamaño del dominio (sección 7), y la separación de la onda de proa, un 7 % por encima de la correlación de Billig, que es empírica. La turbina muy cargada mejora poco a poco (0,605, 0,602 y 0,596 en las mallas 128, 160 y 256), como se explica en la sección 18.
- **El camino no influye.** En la malla 256 × 102, arrancar de la corriente uniforme o de la malla 128 × 51 lleva al mismo estado: en el diamante, Cl = 0,16236 y Cd = 0,01978 por los dos caminos; en el cilindro a M = 2, Cp de remanso 1,6539 por los dos y Cd = 1,448 y 1,449, todavía asentándose en la zona de presión casi nula del culote.

En Navier-Stokes la malla añadida es la 256 × 92:

| Navier-Stokes | 192 × 62 | 256 × 92 | Referencia |
|---|---|---|---|
| Cilindro, Re = 20 y 40: Cd | 2,068 y 1,549 | 2,064 y 1,545 | 2,05 – 2,09 y 1,52 – 1,59 |
| Cilindro, Re = 100: Cd y St | 1,329 y 0,160 | 1,328 y 0,159 | 1,41 y 0,164 – 0,166 |
| Cilindro giratorio, Re = 100, α = 1: Cl y Cd | 2,487 y 1,095 | 2,490 y 1,084 | 2,488 y 1,093 |
| Placa plana, Re = 2000: Cd de fricción | 0,0614 | 0,0617 | 0,0594 (Blasius) |
| NACA 0012, Re = 1000, α = 10°: Cl y Cd | 0,413 y 0,166 | 0,419 y 0,166 | 0,4188 y 0,1651 |

Los cambios son del 1 al 2 % como mucho: la 192 × 62 ya estaba cerca de la solución de malla fina. La diferencia que queda en el cilindro a Re = 100 no es, por tanto, de resolución. El Cl del perfil a 10° llega a la referencia, de −1,5 a 0,0 %, y la fricción de la placa se estabiliza un 3 – 4 % por encima de Blasius, que no incluye el efecto de los bordes a este Reynolds.

Los volúmenes de control en la malla 256 × 102 cierran igual o mejor que en la media: en el perfil transónico el balance da Cl = 0,3504 y Cd = 0,0229, frente a 0,3509 y 0,0229 en la pared.

Datos en [`datos/finas/`](../datos/finas); figura, `plot_finas.py`.

---

### La condición de salida de Navier-Stokes

Una segunda revisión externa (diciembre de 2026) señaló que las caras de salida transportaban la cantidad de movimiento con el caudal de la corriente libre y no con el proyectado, el que cierra la masa de la celda ([modelo](01-modelo.md)). La corrección **cambia todos los resultados de Navier-Stokes**, del 0,1 al 4 %, y las tablas de las secciones anteriores ya son las nuevas. Qué cambia:

| Caso | Antes | Ahora | Referencia |
|---|---|---|---|
| Velocidad máxima en la última capa, cilindro Re = 40, malla 64 / 96 / 128 | 1,59 / 2,39 / 3,06 U∞ | 1,03 / 1,02 / 1,02 U∞ | ≈ 1 |
| NACA 0012, Re = 1000, α = 10°, malla 192 × 62: Cl | 0,404 | 0,413 | 0,4188 |
| Lo mismo, malla 256 × 92: Cl | 0,412 | 0,419 | 0,4188 |
| Cilindro, Re = 40, malla 192 × 62: Cd | 1,539 | 1,549 | 1,52 – 1,59 |
| Cilindro, Re = 100, malla 192 × 62: Cd y St | 1,320 y 0,1585 | 1,329 y 0,1596 | 1,41 y 0,164 – 0,166 |
| Cilindro giratorio, Re = 20, α = 3, contorno a 13, 25 y 63 D: Cd | 0,786, 0,767 y 0,796 | 0,806, 0,777 y 0,768 | — |
| Arranque impulsivo, Cl en t U/c = 25 con el contorno a 10 y 30 cuerdas | 0,501 y 0,533 | 0,525 y 0,536 | — |

¿Es mejor? Para saberlo hay que quitar el efecto del dominio, porque la condición de salida solo pesa cuando el contorno está cerca. Con la malla 64 × 30 y el contorno a 10, 20 y 40 cuerdas:

| Caso | Salida | 10 c | 20 c | 40 c |
|---|---|---|---|---|
| NACA 0012, Re = 1000, α = 10°: Cl | anterior | 0,3927 | 0,3975 | 0,3999 |
| | actual | 0,3971 | 0,3997 | 0,4007 |
| Cilindro, Re = 40: Cd | anterior | 1,5749 | 1,5624 | 1,5556 |
| | actual | 1,5855 | 1,5646 | 1,5560 |

Las dos llevan al mismo resultado al alejar el contorno, como debe ser. A 10 cuerdas, la nueva deja el Cl del perfil a un 0,9 % de ese límite, la mitad que antes (1,8 %), y en el arranque impulsivo el error de dominio baja del 6 al 2 %. En el Cd del cilindro ocurre lo contrario: el error pasa del 1,2 al 1,9 %. El bloqueo del contorno sube el Cd, y la fuente ficticia de la condición anterior compensaba una parte; el resultado anterior estaba más cerca por la cancelación de dos errores. Se ha preferido la condición que conserva la cantidad de movimiento.

La misma revisión propuso ponderar la velocidad de cada cara con la distancia a los centros de celda, en lugar de usar la media. Se probó, ya con la salida corregida:

| Malla | 64 × 30 | 96 × 38 | 128 × 46 | 192 × 62 | Referencia |
|---|---|---|---|---|---|
| NACA 0012, Re = 1000, α = 10°: Cl, media / ponderada | 0,397 / 0,419 | 0,384 / 0,394 | 0,401 / 0,405 | 0,412 / 0,414 | 0,4188 |
| Cilindro, Re = 40: Cd, media / ponderada | 1,585 / 1,590 | 1,565 / 1,568 | 1,556 / 1,558 | 1,548 / 1,550 | 1,52 – 1,59 |
| Lo mismo: longitud de la burbuja respecto a la media | −5,4 % | −3,8 % | −2,8 % | −1,6 % | la burbuja ya sale corta |

La ponderación mejora la sustentación del perfil en las mallas gruesas, empeora la burbuja y no cambia casi nada en el arrastre. En la 192 × 62 las dos difieren en un 0,5 % o menos en Cl y Cd: es error de discretización que desaparece al refinar. Se mantiene la media, que es la que conserva la energía cinética en el término convectivo.

---

## 22. Perfil de Joukowski y ala finita

Los datos están en [`datos/joukowski.json`](../datos/joukowski.json) y [`datos/ala.json`](../datos/ala.json), y los scripts, en [`validacion/joukowski_ala/`](../validacion/joukowski_ala). Las fórmulas de la página se contrastan con un programa aparte en Python, que usa aritmética compleja y cuadratura en el primer caso y otro método numérico en el segundo.

### Solución exacta de Joukowski

En 24 casos (h/b de 0 a 0,25, k/b de 0 a 0,25 y α de −4° a 10°), la página y el cálculo independiente coinciden hasta el redondeo:

| Comprobación | Diferencia máxima |
|---|---|
| contorno, R, β y cuerda | 4·10⁻¹² |
| velocidad en la pared y en el campo | 2·10⁻¹⁵ |
| Cl por integración de la presión frente a 8π(R/c)·sen(α + β) | 2·10⁻⁹ |
| Cd por integración, que debe ser 0 (d'Alembert) | 4·10⁻¹⁰ |
| velocidad en el borde de fuga frente a U∞·cos(α + β)·b/R | 2·10⁻¹⁶ |
| espesor y curvatura máximos | 3·10⁻⁶ c |

Las fórmulas aproximadas de los apuntes quedan así, con h/b = k/b = 0,1 y α = 8°: c = 4,034 b (4 b), espesor 11,9 % (13,0 %), curvatura 4,5 % (4,5 %) y Cl = 1,571 (1,434).

### El solver potencial frente a la solución exacta

Es la primera validación del solver potencial en perfiles con espesor **y** curvatura a la vez frente a una solución exacta. Error de Cl, y entre paréntesis el error medio de Cp en la pared:

| h/b, k/b, α | Cl exacto | 64 × 30 | 96 × 38 | 128 × 46 | 160 × 54 | 192 × 62 |
|---|---|---|---|---|---|---|
| 0,05; 0,05; 5° | 0,8859 | −0,23 % (0,0086) | +0,00 % (0,0051) | +0,03 % (0,0032) | +0,03 % (0,0023) | −0,00 % (0,0015) |
| 0,10; 0,00; 5° | 0,5974 | +0,04 % (0,0037) | +0,05 % (0,0019) | +0,03 % (0,0011) | +0,03 % (0,0007) | +0,01 % (0,0005) |
| 0,10; 0,10; 5° | 1,2181 | −0,39 % (0,0042) | −0,09 % (0,0019) | −0,02 % (0,0010) | −0,01 % (0,0007) | −0,03 % (0,0006) |
| 0,10; 0,10; 0° | 0,6231 | −0,84 % (0,0037) | −0,24 % (0,0016) | −0,09 % (0,0008) | −0,05 % (0,0006) | −0,07 % (0,0005) |
| 0,15; 0,05; 8° | 1,2943 | −0,22 % (0,0040) | −0,05 % (0,0019) | −0,01 % (0,0011) | +0,00 % (0,0008) | −0,01 % (0,0006) |
| 0,20; 0,20; 5° | 1,8546 | −0,58 % (0,0060) | −0,15 % (0,0023) | −0,04 % (0,0012) | −0,01 % (0,0008) | −0,03 % (0,0008) |

El orden observado del error de Cp entre las mallas 96 × 38 y 192 × 62 va de 1,4 a 2,0. El Cd espurio queda por debajo de 0,002 en la malla más fina.

La malla en O se ha comprobado con 5690 combinaciones de h, k, resolución y solver, sin ninguna celda plegada. Con h = 0 y k = 0, el solver calcula una placa del 0,65 % de espesor: a 5° da Cl = 0,547 en potencial (0,548 exacto) y a 3° con M∞ = 2, Cl = 0,121, el valor de Ackeret (4α/√(M² − 1) = 0,121). Con h = 0 y k/b = 0,1 el arco da 1,183 en la malla más fina (1,174 exacto sin espesor). Con Euler a M∞ = 0,3, h/b = 0,1, k/b = 0,05 y α = 4°, el Cl convergido en la malla 160 × 59 es 0,818, un 1,1 % por debajo de la solución exacta corregida con Prandtl-Glauert (0,827).

### Línea sustentadora

- **Ala elíptica**, con solución exacta: a = a₀/(1 + a₀/(π·AR)), e = 1 y α_i constante. La página la reproduce hasta el redondeo.
- **Cálculo independiente** con 400 torbellinos de herradura discretos, sin la serie de Fourier, en 100 alas (AR de 4 a 20, planta elíptica y trapezoidal con λ de 0 a 1, con y sin torsión, a₀ = 5 y 2π): la diferencia máxima es del 0,02 % en C_L, del 0,07 % en C_D,i y de 0,0002 en e.
- **Ejemplo 5.1 de Anderson** [30]: AR = 8, λ = 0,8, perfil delgado simétrico a 5°. El libro lee δ = 0,055 en una gráfica y toma τ = δ, lo que da a = 4,97 1/rad. El cálculo completo da δ = 0,044 y a = 4,89 1/rad, un 1,6 % menos, confirmado por los torbellinos discretos.
- **Datos de la sección en potencial**: a₀ y α_L=0 se comparan con los exactos de Joukowski, 8πR/c y −β. Las diferencias son de un 0,05 % y de 0,01° como máximo. Las dos resoluciones auxiliares no cambian nada del campo que se está viendo: velocidades y coeficientes quedan idénticos bit a bit.
- **Datos de la sección en Navier-Stokes**: NACA 2412 a Re = 1000, AR = 8, λ = 0,5 y α = 5°. La polar da a₀ = 3,26 1/rad y α_L=0 = −0,44°, y el ala, C_L = 0,271, C_D,i = 0,0030 y c_d = 0,135. El cálculo aparte a partir de la misma polar da los mismos valores. A este Reynolds la resistencia de perfil es 44 veces la inducida.

## 23. Reproducibilidad

Cada ampliación del simulador se ha comprobado además frente a la versión anterior con los scripts de no regresión de [`validacion/regresion/`](../validacion/regresion): al añadir el disco actuador en Euler y en flujo potencial, los 18 casos de las otras geometrías, con los tres solvers, dan coeficientes, campos, volúmenes de control, líneas de Bernoulli y puntos críticos idénticos bit a bit, y el estado de todos los controles coincide en 45 secuencias de cambios de solver y geometría. Al añadir el perfil de Joukowski y el ala finita, los 18 casos y los 4 del disco dan también resultados idénticos, y las pruebas de interfaz, descargas, transiciones e idioma, ampliadas con los dos módulos, no encontraron fallos. Lo mismo se repitió al añadir el corte lineal, que no cambia ningún resultado de los 18 casos ni de los 4 del disco en Euler; la prueba de transiciones aleatorias, ampliada con el corte y su selector de variable, no encontró paneles incoherentes ni errores en 300 pasos. Al pasar los solvers a C se repitieron todos los casos de validación y todas estas pruebas; el resultado está en la [sección 21](#21-núcleo-en-c-y-mallas-finas).

Tras añadir la vista lejana y el tubo de corriente se repitió además una muestra de 136 casos de validación de todas las secciones, de los tres solvers y de las seis geometrías, y se comparó con los resultados guardados en [`datos/`](../datos) (`validacion/regresion/compara_validacion.py`). Ninguno cambia por las ampliaciones del disco actuador. Las únicas diferencias venían de cambios anteriores y deliberados: el reordenamiento de operaciones en la condición de pared que se hizo al añadir el giro del cilindro, que solo cambia el redondeo (10⁻¹³ en los primeros pasos) pero que, en el NACA 2412 a Re = 1000, ligeramente no estacionario, acaba moviendo la cuarta cifra del volumen de control (tablas de la sección correspondiente, ya actualizadas); el recorte de las líneas de Bernoulli del disco potencial a la ventana visible, y cambios de nombre en los campos de algunos ficheros. Los ficheros afectados de `datos/` se han regenerado.

Los resultados se obtuvieron sobre la página real, abierta en Chromium sin interfaz con Playwright mediante los scripts de la carpeta [`validacion/`](../validacion), que incluye también los ficheros de casos, promediando el último 30 % de cada ventana temporal en los casos incompresibles y las últimas iteraciones en los compresibles. Los tiempos de integración fueron de 40 a 150 tiempos convectivos en Navier-Stokes y entre 8 000 y 40 000 iteraciones en Euler, suficientes para que los coeficientes se estabilizaran salvo donde se indica expresamente lo contrario.

Los scripts de validación, la ejecución de los casos y el análisis de los resultados se prepararon con Claude Opus 5.5 (Anthropic), bajo la dirección y con la revisión de los autores. Además, la validación publicada se sometió a una **validación cruzada externa** con otra herramienta de IA independiente, que repitió por su cuenta varias comprobaciones. Gracias a ella se detectaron, entre otros, el error de medida de la convergencia del cilindro potencial (sección 10) y la contracción del dominio al refinar la malla, ya corregidos. Una segunda pasada de esa revisión, sobre la versión corregida, encontró los cuatro errores y las fragilidades que se tratan en las secciones 18 y 21. La lista completa está en [limitaciones](04-limitaciones.md).

Los enlaces de la sección [Reproducir los casos](#reproducir-los-casos) abren el simulador con la configuración de cada caso. Cada uno se guardó además en un fichero JSON con la configuración, los coeficientes, la historia temporal y las distribuciones de Cp y Cf en la pared, incluidos en [`datos/`](../datos). Las gráficas se generan con los scripts [`plot.py`](../plot.py), [`plot2.py`](../plot2.py), [`plot_arranque.py`](../plot_arranque.py) y [`plot_supersonico.py`](../plot_supersonico.py) a partir de esos ficheros, y [`teoria_supersonica.py`](../teoria_supersonica.py) calcula las referencias teóricas del diamante (θ-β-M, choque-expansión y Ackeret); `blasius.npy` contiene la solución de semejanza reintegrada. Los balances de energía (sección 15) y la herramienta de Bernoulli (sección 16) se leyeron de la misma forma, con el caso en pausa tras el número de pasos indicado; sus enlaces reproducen la configuración.

## Referencias

1. Tritton, D. J. (1959). *Experiments on the flow past a circular cylinder at low Reynolds numbers.* Journal of Fluid Mechanics 6, 547.
2. Dennis, S. C. R. y Chang, G. Z. (1970). *Numerical solutions for steady flow past a circular cylinder at Reynolds numbers up to 100.* Journal of Fluid Mechanics 42, 471.
3. Kurtulus, D. F. (2015). *On the unsteady behavior of the flow around NACA 0012 airfoil with steady external conditions at Re = 1000.* International Journal of Micro Air Vehicles 7(3), 301.
4. Mittal, S. y Tezduyar, T. (1994). Citado en la referencia anterior.
5. Yano, M. y Darmofal, D. L. *Case C1.3: Flow over the NACA 0012 airfoil.* 2012 High-Order CFD Workshop. Soluciones de referencia del grupo XFlow de la Universidad de Michigan.
6. Ambrosio, A. y Wortman, A. (1962). *Stagnation point shock detachment distance for flow around spheres and cylinders.* ARS Journal 32, 281. Correlación recogida también por Billig y por Anderson, *Hypersonic and High Temperature Gas Dynamics*.
7. Tao, S., He, Q., Chen, B. y Huang, S. (2018). *A distribution function correction-based immersed boundary lattice Boltzmann method with truly second-order accuracy for fluid-solid flows.* Recopila Cd, longitud de recirculación, ángulo de separación y Strouhal del cilindro a Re = 20, 40, 100 y 200, junto con los valores de las referencias clásicas. [arXiv:1803.09380](https://arxiv.org/pdf/1803.09380)
8. Gokhale, N., Nikiforakis, N. y Klein, R. (2018). *A dimensionally split Cartesian cut cell method for the compressible Navier-Stokes equations.* Preprint enviado a Journal of Computational Physics. Tabla comparativa de Cd y St del cilindro a Re = 40 y 100 frente a estudios previos. [arXiv:1806.01721](https://arxiv.org/pdf/1806.01721)
9. Blasius, H. (1908). *Grenzschichten in Flüssigkeiten mit kleiner Reibung.* Z. Math. Phys. 56, 1. La solución de semejanza se ha reintegrado numéricamente para esta validación, con f''(0) = 0,332057.
10. Relación de Rayleigh-Pitot para la presión de remanso detrás de una onda de choque normal, solución exacta de las ecuaciones de Rankine-Hugoniot con γ = 1,4.
11. Arias, O., Falcinelli, O., Fico Jr., N. y Elaskar, S. (2007). *Finite volume simulation of a flow over a NACA 0012 using Jameson, MacCormack, Shu and TVD schemes.* Mecánica Computacional XXVI(36), 3097–3116. Compara las distribuciones de Cp del caso M = 0,8 y α = 1,25° entre varios esquemas y con las soluciones de Pulliam (1986) y Jameson-Mavriplis. [AMCA](https://amcaonline.org.ar/ojs/index.php/mc/article/download/1260/1203)
12. Peng, Y.-X., Wang, B., Sun, P.-N. y Zhang, A.-M. (2024). *High-order Discontinuous Galerkin solver based on Jacobi polynomial expansion for compressible flows on unstructured meshes.* Describe cualitativamente el choque fuerte del extradós y el débil del intradós para este mismo caso. [arXiv:2411.15699](https://arxiv.org/pdf/2411.15699)
13. Coutanceau, M. y Bouard, R. (1977). *Experimental determination of the main features of the viscous flow in the wake of a circular cylinder in uniform translation. Part 1. Steady flow.* Journal of Fluid Mechanics 79, 231. Medidas experimentales del ángulo de separación y de la posición de los vórtices de la burbuja.
14. Gautier, R., Biau, D. y Lamballais, E. (2013). *A reference solution of the flow over a circular cylinder at Re = 40.* Computers & Fluids. Da `L_w/D = 2,236` y θs = 53,7°. [arXiv:1310.6641](https://arxiv.org/pdf/1310.6641)
15. Canuto, D. y Taira, K. (2015). *Two-dimensional compressible viscous flow around a circular cylinder.* Journal of Fluid Mechanics, doi:10.1017/jfm.2015.635. Recoge para Re = 20 los valores `l_a/d = 0,356`, `l_b/d = 0,425`, `l_r/d = 0,921` y θs = 43,7°. [arXiv:1705.09000](https://arxiv.org/pdf/1705.09000)
16. Wagner, H. (1925). *Über die Entstehung des dynamischen Auftriebes von Tragflügeln.* Zeitschrift für Angewandte Mathematik und Mechanik 5(1), 17–35.
17. Jones, R. T. (1940). *The unsteady lift of a wing of finite aspect ratio.* NACA Report 681. Contiene la aproximación exponencial de la función de Wagner usada aquí.
18. Anderson, J. D. (2021). *Modern Compressible Flow: With Historical Perspective*, 4.ª ed. McGraw-Hill. Relación θ-β-M, expansión de Prandtl-Meyer y teoría de choque-expansión del perfil en diamante.
19. Ackeret, J. (1925). *Luftkräfte auf Flügel, die mit größerer als Schallgeschwindigkeit bewegt werden.* Zeitschrift für Flugtechnik und Motorluftschiffahrt 16, 72–74. Teoría lineal del perfil supersónico.
20. Oswatitsch, K. (1956). *Gas Dynamics.* Academic Press. Relación entre el arrastre y el flujo de entropía a través de una superficie que encierra el cuerpo, D·U∞ = T∞Ṡ. Una exposición moderna está en Drela, M. (2014), *Flight Vehicle Aerodynamics*, MIT Press, cap. 5.

21. Kang, S., Choi, H. y Lee, S. (1999). *Laminar flow past a rotating circular cylinder.* Physics of Fluids 11, 3312–3321. A Re = 100 y α = 1: Cd = 1,0933, Cl = 2,4881, amplitudes 0,0993 y 0,3630, St = 0,1656; α_L = 1,4, 1,8 y 1,9 a Re = 60, 100 y 160.
22. Mittal, S. y Kumar, B. (2003). *Flow past a rotating cylinder.* Journal of Fluid Mechanics 476, 303–334. A Re = 200: α_L = 1,91, Cl = 7,63 a α = 2,5 y 10,37 a α = 3, Cd = 0,035 a α = 3.
23. Padrino, J. C. y Joseph, D. D. (2006). *Numerical study of the steady-state uniform flow past a rotating cylinder.* Journal of Fluid Mechanics 557, 191–223. Recoge los valores de Mittal y Kumar y da, a Re = 1000 y α = 3, Cl = 10,60, Cd = −0,016 y un par de 0,118.
24. Ingham, D. B. y Tang, T. (1990). *A numerical investigation into the steady flow past a rotating circular cylinder at low and intermediate Reynolds numbers.* Journal of Computational Physics 87, 91–107. Cl y Cd a Re = 5 y 20 para α entre 0 y 3.

25. Rankine, W. J. M. (1865). *On the mechanical principles of the action of propellers.* Transactions of the Institution of Naval Architects 6, 13–39; Froude, R. E. (1889). *On the part played in propulsion by differences of fluid pressure.* Transactions of the Institution of Naval Architects 30, 390–405; Betz, A. (1920). *Das Maximum der theoretisch möglichen Ausnützung des Windes durch Windmotoren.* Zeitschrift für das gesamte Turbinenwesen 26, 307–309. Teoría de cantidad de movimiento del disco actuador y límite de Betz.
26. Toro, E. F., Spruce, M. y Speares, W. (1994). *Restoration of the contact surface in the HLL-Riemann solver.* Shock Waves 4, 25–34. Flujo numérico HLLC.
27. Thornber, B., Mosedale, A., Drikakis, D., Youngs, D. y Williams, R. J. R. (2008). *An improved reconstruction method for compressible flows with low Mach number features.* Journal of Computational Physics 227, 4873–4894. Corrección de bajo Mach.
28. Madsen, H. A. (2023). *An analytical linear two-dimensional actuator disc model and comparisons with computational fluid dynamics (CFD) simulations.* Wind Energy Science 8, 1853–1872. Disco actuador 2D lineal: con carga uniforme, velocidad uniforme en el disco; en cálculos no lineales, más inducción hacia las puntas.
29. Hunt, J. C. R., Abell, C. J., Peterka, J. A. y Woo, H. (1978). *Kinematical studies of the flows around free or surface-mounted obstacles; applying topology to flow visualization.* Journal of Fluid Mechanics 86, 179–200. Regla del recuento de puntos críticos en secciones planas.
30. Anderson, J. D. (2017). *Fundamentals of Aerodynamics*, 6.ª ed. McGraw-Hill. Línea sustentadora, factores δ y τ y ejemplo 5.1.
31. Joukowsky, N. (1910). *Über die Konturen der Tragflächen der Drachenflieger.* Zeitschrift für Flugtechnik und Motorluftschiffahrt 1, 281–284.
32. Prandtl, L. (1918). *Tragflügeltheorie I.* Nachrichten der Gesellschaft der Wissenschaften zu Göttingen, 451–477.

[← Guía de uso](02-uso.md) · [Índice](../README.md) · [Siguiente: limitaciones →](04-limitaciones.md)

---

*Documentación de AeroDidáctica, de A. Navas Montilla y P. Vallés Oliván, con licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). El código tiene licencia [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html). [Detalles](../README.md#licencia).*

# Datos de validación

Un fichero JSON por caso. Cada uno contiene la configuración, los coeficientes, la historia temporal (`hist`) y las distribuciones en la pared (`x`, `th`, `cp`, `cf`).

Las gráficas de la documentación se generan con `plot.py`, situado en la raíz del repositorio, ejecutándolo desde una carpeta que contenga `res/` con estos ficheros.

| Fichero | Geometría | Malla | Re | M | Cd | Cl |
|---|---|---|---|---|---|---|
| `cmp_eu_M05.json` | naca | 128x51 |  | 0.5 | 0.0243 | 1.3763 |
| `cmp_ns_slip.json` | naca | 128x46 | 1000 |  | 0.0471 | 0.9972 |
| `cyl_eu_M038_m0.json` | cyl | 64x33 |  | 0.38 | 0.1478 | 0.0000 |
| `cyl_eu_M038_m1.json` | cyl | 128x51 |  | 0.38 | 0.0383 | 0.0000 |
| `cyl_eu_M2_m0.json` | cyl | 64x33 |  | 2 | 1.4493 | 0.0000 |
| `cyl_eu_M2_m0_s2.json` | cyl | 64x33 |  | 2 | 1.4493 | 0.0000 |
| `cyl_eu_M2_m1.json` | cyl | 128x51 |  | 2 | 1.4538 | 0.0000 |
| `cyl_eu_M2_m1_s2.json` | cyl | 128x51 |  | 2 | 1.4538 | 0.0000 |
| `cyl_eu_M2_m2.json` | cyl | 192x68 |  | 2 | 1.4475 | 0.0000 |
| `cyl_eu_M2_m2_s2.json` | cyl | 192x68 |  | 2 | 1.4475 | 0.0000 |
| `cyl_eu_M3_m1.json` | cyl | 128x51 |  | 3 | 1.3425 | 0.0000 |
| `cyl_eu_M3_m1_s2.json` | cyl | 128x51 |  | 3 | 1.3425 | 0.0000 |
| `cyl_ns_Re100_m0.json` | cyl | 64x30 | 100 |  | 1.3082 | -0.0045 |
| `cyl_ns_Re100_m1.json` | cyl | 128x46 | 100 |  | 1.3171 | -0.0031 |
| `cyl_ns_Re100_m2.json` | cyl | 192x62 | 100 |  | 1.3204 | 0.0027 |
| `cyl_ns_Re20_m0.json` | cyl | 64x30 | 20 |  | 2.0845 | 0.0001 |
| `cyl_ns_Re20_m1.json` | cyl | 128x46 | 20 |  | 2.0605 | 0.0001 |
| `cyl_ns_Re20_m2.json` | cyl | 192x62 | 20 |  | 2.0544 | 0.0001 |
| `cyl_ns_Re40_m0.json` | cyl | 64x30 | 40 |  | 1.5749 | 0.0000 |
| `cyl_ns_Re40_m1.json` | cyl | 128x46 | 40 |  | 1.5464 | -0.0001 |
| `cyl_ns_Re40_m2.json` | cyl | 192x62 | 40 |  | 1.5390 | -0.0000 |
| `cyl_slip_Re100.json` | cyl | 128x46 | 100 |  | 0.4451 | 0.0000 |
| `cyl_slip_Re200.json` | cyl | 128x46 | 200 |  | 0.2660 | 0.0000 |
| `cyl_slip_Re200_m0.json` | cyl | 64x30 | 200 |  | 0.3169 | 0.0000 |
| `cyl_slip_Re200_m2.json` | cyl | 192x62 | 200 |  | 0.2509 | 0.0000 |
| `cyl_slip_Re40.json` | cyl | 128x46 | 40 |  | 0.8608 | 0.0001 |
| `cyl_slip_Re500.json` | cyl | 128x46 | 500 |  | 0.1443 | -0.0000 |
| `naca_eu_M05_m0.json` | naca | 64x33 |  | 0.5 | 0.0109 | 0.2663 |
| `naca_eu_M05_m1.json` | naca | 128x51 |  | 0.5 | 0.0032 | 0.2756 |
| `naca_eu_M08_R10.json` | naca | 128x51 |  | 0.8 | 0.0223 | 0.3228 |
| `naca_eu_M08_R25.json` | naca | 128x51 |  | 0.8 | 0.0239 | 0.3490 |
| `naca_eu_M08_m0.json` | naca | 64x33 |  | 0.8 | 0.0284 | 0.3549 |
| `naca_eu_M08_m1.json` | naca | 128x51 |  | 0.8 | 0.0244 | 0.3561 |
| `naca_ns_a10_m0.json` | naca | 64x30 | 1000 |  | 0.1711 | 0.3925 |
| `naca_ns_a10_m1.json` | naca | 128x46 | 1000 |  | 0.1644 | 0.3927 |
| `naca_ns_a10_m2.json` | naca | 192x62 | 1000 |  | 0.1646 | 0.4041 |
| `plate_Re2000_m0.json` | plate | 64x30 | 2000 |  | 0.0717 | 0.0000 |
| `plate_Re2000_m1.json` | plate | 128x46 | 2000 |  | 0.0707 | 0.0000 |
| `plate_Re2000_m2.json` | plate | 192x62 | 2000 |  | 0.0703 | 0.0000 |
| `pot_2412_a8.json` | naca | 128x46 |  |  | 0.0018 | 1.2204 |
| `pot_a0_-1.json` | naca | 128x46 |  |  | 0.0004 | 0.1386 |
| `pot_a0_-2.json` | naca | 128x46 |  |  | 0.0005 | 0.0177 |
| `pot_a0_-3.json` | naca | 128x46 |  |  | 0.0007 | -0.1032 |
| `pot_a0_0.json` | naca | 128x46 |  |  | 0.0004 | 0.2594 |
| `pot_dal_m0.json` | naca | 64x30 |  |  | 0.0036 | 0.7238 |
| `pot_dal_m1.json` | naca | 96x38 |  |  | 0.0021 | 0.7237 |
| `pot_dal_m2.json` | naca | 128x46 |  |  | 0.0012 | 0.7235 |
| `pot_dal_m3.json` | naca | 160x54 |  |  | 0.0009 | 0.7235 |
| `pot_dal_m4.json` | naca | 192x62 |  |  | 0.0005 | 0.7234 |
| `pot_kj_2.json` | naca | 128x46 |  |  | 0.0005 | 0.2416 |
| `pot_kj_4.json` | naca | 128x46 |  |  | 0.0008 | 0.4829 |
| `pot_kj_6.json` | naca | 128x46 |  |  | 0.0012 | 0.7235 |
| `pot_slope_0006.json` | naca | 128x46 |  |  | 0.0029 | 0.4608 |
| `pot_slope_0009.json` | naca | 128x46 |  |  | 0.0013 | 0.4718 |
| `pot_slope_0012.json` | naca | 128x46 |  |  | 0.0008 | 0.4829 |
| `pot_slope_0018.json` | naca | 128x46 |  |  | 0.0005 | 0.5053 |
| `pot_slope_0024.json` | naca | 128x46 |  |  | 0.0005 | 0.5279 |
| `pot_slope_plate1.json` | plate | 128x46 |  |  | 0.0047 | 0.4455 |
| `tr_m0.json` | naca | 64x33 |  | 0.8 | 0.0284 | 0.3549 |
| `tr_m1.json` | naca | 96x42 |  | 0.8 | 0.0255 | 0.3563 |
| `tr_m2.json` | naca | 128x51 |  | 0.8 | 0.0244 | 0.3561 |
| `tr_m3.json` | naca | 160x59 |  | 0.8 | 0.0238 | 0.3551 |
| `tr_m4.json` | naca | 192x68 |  | 0.8 | 0.0234 | 0.3542 |

Otros ficheros:

- `supersonico.json`: diamante (21 casos), convergencia de malla del diamante y proyectil, con Cp de pared y Mach; lo lee `plot_supersonico.py`.
- `arranque_*.json`, `ai_*.json`: historias del arranque impulsivo (Cl, circulaciones y posición de la vorticidad desprendida); los lee `plot_arranque.py`.
- `vc*.json`: balances de volumen de control (fuerzas, masa y energía por rectángulo) de las secciones 9 y 15 de la validación.
- `br.json`: líneas de Bernoulli de la sección 16.
- `pot_*.json`, `cmp_*.json`, `naca_eu_M08_R*.json`, `cyl_eu_*_s2.json`: flujo potencial, comparación entre modelos, contorno exterior en Euler y onda de proa con la medida interpolada. En la salida de `run.js`, `standoff` es la distancia hasta la primera celda y `standoff2` la interpolada, que es la que cita la validación; los ficheros `cyl_eu_M*.json` guardan la interpolada como `standoff` y la otra como `standoff_primera_celda`.

Todos se generan con los scripts de [`../validacion`](../validacion).

## `burbuja.json`: longitud de la burbuja del cilindro

Sección 1. L/D a Re = 20 y 40 en cuatro mallas, medida hasta la última celda del eje con u < 0 e interpolando u = 0. La genera `../validacion/burbuja.js`.

## `guia.json`: cifras de la guía rápida del estudiante

Convergencia en Navier-Stokes y Euler, sensibilidad a la malla, sustentación del NACA 0012 a Re = 1000 frente al flujo potencial y frecuencia medida con la sonda dentro y fuera del eje de la estela. La genera `../validacion/guia.js`.

## `ns_salida.json`: condición de salida de Navier-Stokes

Sección 21. `dominio`: Cl y Cd del NACA 0012 a 10° y del cilindro a Re = 40 con el contorno a 10, 20 y 40 cuerdas, con la condición de salida anterior y con la actual. `pesos`: prueba de la media frente a la ponderación geométrica en las caras, en cuatro mallas.

## `finas/`: mallas finas

Los casos de la sección 21, con las mallas de los niveles 6 a 8 (`_r5`, `_r6` y `_r7`, o `tr_m5` a `tr_m7` en el caso transónico): Euler hasta 512 × 204 y Navier-Stokes en 256 × 92. `tr_R80_*` y `tr_R150_*` repiten el caso transónico con el contorno a 80 y 150 cuerdas en las mallas 128 y 256. `supersonico.json` resume el diamante y el proyectil, `disco.json` el disco actuador, `vc_finas.json` los volúmenes de control y `remanso_M3.json` la presión en la línea de remanso del cilindro. Los lee `plot_finas.py`.

## `giro/`: cilindro giratorio

`g<Re>_a<α>_r<malla>.json` con Navier-Stokes (Re = 20, 100, 200 y 1000), `gpot_a<α>_r<malla>.json` con el flujo potencial, `geu_a1.json` el caso de Euler sin efecto y `g100_a1_slip.json` el de pared con deslizamiento. Además de Cl, Cd y su historia, guardan `Cmz` (par sobre el eje, horario positivo, entre ½ρU∞²D²), `om` (ΩR/U∞), `ClAmp`, `CdAmp` y `St`. `t_a3_r2_*_T.json` es el estudio del contorno exterior a Re = 20 y α = 3 (R5 y R25: radio exterior de 5 y 25 cuerdas), y `vc_res.json` y `vcpot_res.json`, los balances del volumen de control. La figura `docs/img/giro_validacion.png` se genera con `plot_giro.py`.

## `disco/`: disco actuador

Todos los casos a M∞ = 0,3 con el solver de Euler. `barrido_res1_2.json` y `barrido_res3.json` son los barridos de C_T en turbina y hélice con las mallas 96 × 42, 128 × 51 y 160 × 59: cada caso guarda el C_T aplicado, la velocidad media en el disco y en la estela (`ud`, `uw`), su valor teórico compresible (`udT`, `uwT`), C_P o η con su teoría, la historia de convergencia y perfiles a lo largo del eje. `desarrollo_malla_hllc.json` y `desarrollo_dominio_mach.json` son los estudios de desarrollo de la sección 18 (flujo numérico, malla, tamaño del dominio y Mach), y `vc_bernoulli.json`, los balances del volumen de control con varios tamaños y las líneas de Bernoulli. La figura `docs/img/disco_validacion.png` se genera con `plot_disco.py`, que calcula la teoría compresible con `validacion/disco/teoria_comp.py`.

## `disco_potencial/`: disco actuador en flujo potencial

`barrido.json` es el barrido de C_T en turbina (0,05 a 0,95) y hélice (0,1 a 2) con tres discretizaciones de las láminas (`tag`: `def`, la de la herramienta; `fino`; `mfino`): cada caso guarda el C_T, la velocidad media en el disco y en la estela lejana con su teoría, C_P o η, la velocidad en el eje a varias distancias (`ax`), la diferencia de presión estática a ambos lados de la lámina (`pj`), la forma e intensidad de la lámina superior (`shape`: x, y, γ) y el perfil de velocidad a lo largo del disco (`udist`). `convergencia.json` es el estudio de discretización y de longitud de la estela; `vc_bernoulli.json`, los volúmenes de control y las líneas de Bernoulli; `referencia_python.json`, el cálculo independiente de `validacion/disco_potencial/ref_vortex.py`. `tubo.json` son los balances del tubo de corriente con las caras a distancias de 1 a 400 D, en hélice (C_T = 1 y 2) y turbina (0,6 y 0,89). La figura `docs/img/disco_pot_validacion.png` se genera con `plot_disco_pot.py`.

## `joukowski.json` y `ala.json`: perfil de Joukowski y ala finita

`joukowski.json` tiene en `exacta` la solución exacta que calcula la página en 24 casos (geometría, velocidad en la pared y en cuatro puntos del campo, Cl) y en `solver`, la del solver potencial en seis perfiles y cinco mallas, con el error de Cl (`cl` frente a `exacto`) y los errores medio y máximo de Cp en la pared (`eCp`, `eMax`). `ala.json` tiene en `ala` los resultados de la línea sustentadora en 100 alas y en el ejemplo 5.1 de Anderson (`libro`), en `seccion` los datos 2D obtenidos con el solver potencial y en `ns` el ala calculada con la polar de Navier-Stokes. Los genera y los comprueba `validacion/joukowski_ala/`.

## `corte/`: corte lineal

`corte.json` guarda la validación de la sección 20: para el cilindro en flujo potencial (D = 0,6, mallas 128 × 46 y 160 × 59), el error máximo de u, v y Cp frente a la solución exacta en tres segmentos y la curva u/U∞ del corte vertical (`cil_pot_res*_curva`); para el disco potencial con C_T = 1, la presión total delante y detrás del disco a lo largo de un corte horizontal; y para el diamante del 6 % a M = 2, la teoría del choque oblicuo, la media de cada variable entre la pared y el choque y aguas arriba, la posición del choque en el corte y la curva completa (`diamante_choque.curva`).

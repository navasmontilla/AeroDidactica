# Arnés de validación

Scripts que abren `../aerodidactica.html` en Chromium sin interfaz (Playwright), ponen el caso en pausa y lo avanzan paso a paso, sin límite de tiempo real. No modifican ningún solver. Requieren Node.js y `npm install playwright` (y `npx playwright install chromium`).

| Script | Uso | Qué mide |
|---|---|---|
| `run.js` | `node run.js casos/ns.json res` | Coeficientes, historia, Cp y Cf de pared, Strouhal, separación, puntos críticos, choques y onda de proa |
| `vc.js` | `node vc.js casos/vc_ns3.json res/vc.json` | Balances de masa, fuerzas y energía en volúmenes de control y líneas de Bernoulli |
| `ai.js` | ver `casos/arranque.sh` | Arranque impulsivo frente a Wagner y Kelvin |

Cada fichero de `casos/` es una lista de casos; los resultados se escriben en JSON con la misma etiqueta que los de `../datos/`. Los números de [`docs/03-validacion.md`](../docs/03-validacion.md) proceden de estos scripts.

**Cilindro giratorio.** Los casos de la sección 17 de la validación están en `casos/giro_*.json` (`om` es ΩR/U∞): `giro_qA2` Re = 20 en tres mallas, `giro_qB` y `giro_qR` Re = 100, 200 y 1000, `giro_qP` el flujo potencial, `giro_qT2` el estudio del contorno exterior (la opción `rpns` fija el radio exterior en cuerdas, solo para este estudio) y `giro_vc`/`giro_vcpot` los balances del volumen de control. Resultados en `../datos/giro/`.

**Disco actuador.** Los scripts de la sección 18 están en `disco/`: `dk.js` ejecuta los barridos de C_T sobre la página real (`node dk.js sw12.json salida.json`; `sw12.json` con las mallas 96 × 42 y 128 × 51, `sw3.json` con la 160 × 59), `dvc.js` los volúmenes de control y las líneas de Bernoulli (`qvc.json`), y `teoria_comp.py` la teoría de cantidad de movimiento compresible con el mismo salto que el solver. Resultados en `../datos/disco/`.

**Disco actuador en flujo potencial.** Los scripts de la sección 19 están en `disco_potencial/`: `pv.js` resuelve en frío los casos de un fichero (`node pv.js qsw.json salida.json`; cada caso admite en `P` los parámetros de discretización `ds0`, `gr` y `Lw`), `pvc.js` los volúmenes de control y las líneas de Bernoulli (`qvc2.json`), y `ref_vortex.py` es el cálculo independiente, en Python, con otra formulación de las láminas. `tubo.js` recorre las distancias de las caras del tubo de corriente (`node tubo.js salida.json`). Resultados en `../datos/disco_potencial/`.

**Corte lineal.** El script de la sección 20 está en `corte/`: `node corte.js ../aerodidactica.html corte.json` abre el cilindro potencial, el disco potencial y el diamante a M = 2, fija los segmentos en coordenadas físicas, espera a que el caso converja y compara el corte con la solución exacta y con la teoría del choque oblicuo. El resultado es `datos/corte/corte.json`, del que `plot_corte.py` saca la figura.

**No regresión.** `regresion/` compara dos versiones de la página caso a caso: `reg.js` ejecuta 18 casos de las otras cinco geometrías con los tres solvers (incluidos el arranque impulsivo, el giro del cilindro y la pared con deslizamiento) y compara coeficientes, sumas de los campos, volumen de control, líneas de Bernoulli y puntos críticos; `reg_disk.js` hace lo mismo con el disco de Euler; `ui.js` y `ui_disk.js` recorren 45 secuencias de cambios de solver y geometría, la segunda pasando por el disco, y comparan el estado de todos los controles. Uso: `node reg.js vieja.html nueva.html salida.json`. `transiciones.js` da pasos aleatorios entre solvers, geometrías, vistas, campos, herramientas y enlaces y comprueba en cada paso que los paneles y las casillas son coherentes y que la página no da errores (`node transiciones.js ../aerodidactica.html 250 7`: pasos y semilla). `descargas.js` comprueba que cada descarga de datos solo se habilita con su herramienta activa y con datos, que ninguna abre un diálogo y que las habilitadas producen un CSV con datos (`node descargas.js ../aerodidactica.html`). `compara_validacion.py` compara resultados recién calculados con los de `../datos/` (`python3 compara_validacion.py --dir res ../datos` para una carpeta de `run.js`, o dos ficheros sueltos).

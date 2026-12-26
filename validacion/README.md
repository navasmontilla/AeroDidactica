# Arnés de validación

Scripts que abren `../aerodidactica.html` en Chromium sin interfaz (Playwright), ponen el caso en pausa y lo avanzan paso a paso, sin límite de tiempo real. No modifican ningún solver. Requieren Node.js y `npm install playwright` (y `npx playwright install chromium`).

| Script | Uso | Qué mide |
|---|---|---|
| `run.js` | `node run.js casos/ns.json res` | Coeficientes, historia, Cp y Cf de pared, Strouhal, separación, puntos críticos, choques y onda de proa |
| `vc.js` | `node vc.js casos/vc_ns3.json res/vc.json` | Balances de masa, fuerzas y energía en volúmenes de control y líneas de Bernoulli |
| `ai.js` | ver `casos/arranque.sh` | Arranque impulsivo frente a Wagner y Kelvin |

Cada fichero de `casos/` es una lista de casos; los resultados se escriben en JSON con la misma etiqueta que los de `../datos/`. Los números de [`docs/03-validacion.md`](../docs/03-validacion.md) proceden de estos scripts.

**Cilindro giratorio.** Los casos de la sección 17 de la validación están en `casos/giro_*.json` (`om` es ΩR/U∞): `giro_qA2` Re = 20 en tres mallas, `giro_qB` y `giro_qR` Re = 100, 200 y 1000, `giro_qP` el flujo potencial, `giro_qT2` el estudio del contorno exterior (la opción `rpns` fija el radio exterior en cuerdas, solo para este estudio) y `giro_vc`/`giro_vcpot` los balances del volumen de control. Resultados en `../datos/giro/`.

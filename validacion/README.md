# Arnés de validación

Scripts que abren `../aerodidactica.html` en Chromium sin interfaz (Playwright), ponen el caso en pausa y lo avanzan paso a paso, sin límite de tiempo real. No modifican ningún solver. Requieren Node.js y `npm install playwright` (y `npx playwright install chromium`).

| Script | Uso | Qué mide |
|---|---|---|
| `run.js` | `node run.js casos/ns.json res` | Coeficientes, historia, Cp y Cf de pared, Strouhal, separación, puntos críticos, choques y onda de proa |
| `vc.js` | `node vc.js casos/vc_ns3.json res/vc.json` | Balances de masa, fuerzas y energía en volúmenes de control y líneas de Bernoulli |
| `ai.js` | ver `casos/arranque.sh` | Arranque impulsivo frente a Wagner y Kelvin |

Cada fichero de `casos/` es una lista de casos; los resultados se escriben en JSON con la misma etiqueta que los de `../datos/`. Los números de [`docs/03-validacion.md`](../docs/03-validacion.md) proceden de estos scripts.

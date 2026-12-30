# AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
# SPDX-License-Identifier: GPL-3.0-only
cd "$(dirname "$0")/.."; mkdir -p res
node ai.js "shape=naca&naca=0012&solver=i&mach=0.8&al=5&U=1&nu=-3.40&res=1&wall=slip&fld=w&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.25&sv=V&pk=l&k=ai" 25 res/arranque_naca0012_30c_96x38.json
node ai.js "shape=naca&naca=0012&solver=i&mach=0.8&al=5&U=1&nu=-3.40&res=3&wall=slip&fld=w&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.25&sv=V&pk=l&k=ai" 25 res/arranque_naca0012_30c_160x54.json
node ai.js "shape=naca&naca=0012&solver=i&mach=0.8&al=5&U=1&nu=-3.40&res=1&wall=slip&fld=w&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.25&sv=V&pk=l&k=ai" 25 res/arranque_naca0012_10c_96x38.json R10
node ai.js "shape=naca&naca=0012&solver=i&mach=0.8&al=5&U=1&nu=-3.00&res=1&wall=no&fld=w&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.25&sv=V&pk=l&k=ai" 15 res/ai_noslip_a5.json
node ai.js "shape=naca&naca=0012&solver=i&mach=0.8&al=15&U=1&nu=-3.00&res=1&wall=no&fld=w&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.25&sv=V&pk=l&k=ai" 15 res/ai_noslip_a15.json
node ai.js "shape=plate&naca=0012&solver=i&mach=0.8&al=5&U=1&nu=-3.40&res=1&wall=slip&fld=w&tp=1&dc=0.4&dp2=0.2&ln=0.45&rc=0.25&sv=V&pk=l&k=ai" 10 res/ai_plate.json

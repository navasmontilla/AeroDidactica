# AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
# SPDX-License-Identifier: GPL-3.0-only
# Figura de validacion del corte lineal: cilindro en flujo potencial y choque oblicuo del diamante a M = 2.
# Lee datos/corte/corte.json (validacion/corte/corte.js) y escribe docs/img/corte_validacion.png
import json, math
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

d = json.load(open('datos/corte/corte.json'))
fig, ax = plt.subplots(1, 2, figsize=(10.5, 4.0))

# (a) cilindro en potencial: u/U a lo largo de la vertical que pasa por el centro, y/R de 1,04 a 2,5
a = ax[0]
for res, col, mk, lab in [(2, '#D85A30', 's', 'corte, 128 × 46'), (3, '#0A6FB5', 'o', 'corte, 160 × 59')]:
    c = d[f'cil_pot_res{res}_curva']
    c = c[::8]
    a.plot([q['y_R'] for q in c], [q['u'] for q in c], mk, color=col, mfc='none', ms=4.5, label=lab)
y = [1.0 + i * 0.01 for i in range(0, 151)]
a.plot(y, [1 + 1 / t**2 for t in y], '-', color='#14263A', lw=1.2, label='exacta, $1 + R^2/y^2$')
a.set_xlabel('$y/R$ sobre el centro del cilindro')
a.set_ylabel('$u/U_\\infty$')
a.set_title('(a) Cilindro en flujo potencial, D = 0,6', fontsize=10)
a.grid(alpha=.3)
a.legend(fontsize=8)
a.set_xlim(1, 2.55)

# (b) diamante a M = 2: p/p_inf, rho/rho_inf y T/T_inf en la vertical x/c = 0,25
b = ax[1]
r = d['diamante_choque']
c = r['curva']
T = r['teoria']
ys = r['y_choque_teoria']
for k, col, lab in [('pp', '#C0392B', '$p/p_\\infty$'), ('r', '#1D9E75', '$\\rho/\\rho_\\infty$'), ('T', '#7F77DD', '$T/T_\\infty$')]:
    b.plot([q[k] for q in c], [q['y'] for q in c], '-', color=col, lw=1.4, label=lab + ' (corte)')
    b.plot([T[k], T[k]], [0.02, ys], ':', color=col, lw=1.3)
    b.plot([1, 1], [ys, 0.5], ':', color=col, lw=1.0)
b.axhline(ys, color='#555', lw=.8, ls='--')
b.text(1.12, ys + .008, f'choque, teoría: β = {T["beta"]:.1f}°'.replace('.', ','), fontsize=8, color='#333')
b.set_xlabel('valor relativo a la corriente libre (punteado: choque oblicuo)')
b.set_ylabel('$y/c$')
b.set_title('(b) Diamante del 6 % a M = 2, vertical en x/c = 0,25', fontsize=10)
b.grid(alpha=.3)
b.legend(fontsize=8, loc='upper right')
b.set_ylim(0, .5)
fig.tight_layout()
fig.savefig('docs/img/corte_validacion.png', dpi=160)
print('docs/img/corte_validacion.png')

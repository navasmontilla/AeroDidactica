# AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
# SPDX-License-Identifier: GPL-3.0-only
# Figura de la seccion 21 de la validacion: que aportan las mallas finas de Euler. Se ejecuta desde una carpeta con res/ (= datos/)
import json, os
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
OUT = 'out/docs/img'
os.makedirs(OUT, exist_ok=True)
plt.rcParams.update({'font.size': 9, 'figure.dpi': 140, 'axes.grid': True, 'grid.alpha': .25, 'axes.spines.top': False,
                     'axes.spines.right': False, 'legend.frameon': False, 'figure.autolayout': True})
AZ, RO, NA, GR = '#0a5fc0', '#d0103a', '#e08a00', '#555'
L = lambda t: json.load(open(next(p for p in (f'res/{t}.json', f'res/finas/{t}.json') if os.path.exists(p))))
fig, ax = plt.subplots(1, 3, figsize=(11, 3.3))
# (a) arrastre que deberia ser nulo: NACA 0012, M = 0,5, y cilindro, M = 0,38
for tags, col, t in [(['naca_eu_M05_m0', 'naca_eu_M05_m1', 'naca_eu_M05_r5', 'naca_eu_M05_r6', 'naca_eu_M05_r7'], AZ, 'NACA 0012, M = 0,5'),
                     (['cyl_eu_M038_m0', 'cyl_eu_M038_m1', 'cyl_eu_M038_r5'], RO, 'cilindro, M = 0,38')]:
    d = [L(x) for x in tags]
    ax[0].loglog([int(x['mesh'].split('x')[0]) for x in d], [x['Cd'] for x in d], 'o-', color=col, ms=4, label=t)
n = np.array([70, 500])
ax[0].loglog(n, .06 * (64 / n)**2, '--', color=GR, lw=1, label='segundo orden')
ax[0].set(xlabel='celdas alrededor del cuerpo', ylabel=r'$C_d$ (exacto: 0)', title='(a) Arrastre espurio, Euler subsónico')
ax[0].set_xticks([64, 128, 256, 512], ['64', '128', '256', '512']); ax[0].minorticks_off(); ax[0].legend(fontsize=7.5)
# (b) presion en la linea de remanso del cilindro a M = 3
S = json.load(open('res/finas/remanso_M3.json'))
for k, col in zip(['128x51', '256x102', '512x204'], [NA, AZ, RO]):
    ax[1].plot(S[k]['r'], S[k]['p'], '.-', ms=3, lw=1, color=col, label=k.replace('x', ' × '))
ax[1].axhline(S['p2'], ls='--', color=GR, lw=1); ax[1].text(1.02, S['p2'] - .6, 'tras el choque normal', fontsize=7, color=GR)
ax[1].axhline(S['p0'], ls=':', color=GR, lw=1); ax[1].text(2.02, S['p0'] + .1, 'remanso (Pitot)', fontsize=7, color=GR, ha='right')
ax[1].set(xlim=(1, 2.05), xlabel='r/R sobre la línea de remanso', ylabel=r'$p/p_\infty$', title='(b) Onda de proa del cilindro, M = 3')
ax[1].legend(fontsize=7.5, loc='lower left')
# (c) diamante: error de Cl y Cd frente a choque-expansion
c = json.load(open('res/supersonico.json'))['convergencia']
f = {r['malla']: r for r in json.load(open('res/finas/supersonico.json'))['diamante'] if r['M'] == 2}
T = f['256x102']; N = [64, 96, 128, 160, 192, 256, 384, 512]
V = [c[str(i)] for i in range(5)] + [[f[m]['Cl'], f[m]['Cd']] for m in ('256x102', '384x136', '512x204')]
ax[2].plot(N, [100 * (v[0] / T['Cl_teoria'] - 1) for v in V], 'o-', ms=4, color=AZ, label=r'$C_l$')
ax[2].plot(N, [100 * (v[1] / T['Cd_teoria'] - 1) for v in V], 's-', ms=4, color=RO, label=r'$C_d$')
ax[2].axhline(0, color=GR, lw=.8)
ax[2].set(xlabel='celdas alrededor del cuerpo', ylabel='desviación, %', title='(c) Diamante, M = 2, frente a la teoría exacta')
ax[2].legend(fontsize=7.5)
fig.savefig(f'{OUT}/mallas_finas.png', bbox_inches='tight')

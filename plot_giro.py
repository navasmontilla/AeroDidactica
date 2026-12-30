# AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
# SPDX-License-Identifier: GPL-3.0-only
# Validacion del cilindro giratorio (efecto Magnus): lee datos/giro/*.json
import json, numpy as np, matplotlib
matplotlib.use('Agg'); import matplotlib.pyplot as plt
plt.rcParams.update({'font.size': 9, 'figure.dpi': 140, 'axes.grid': True,'grid.alpha': .25, 'axes.spines.top': False, 'axes.spines.right': False,'legend.frameon': False, 'figure.autolayout': True})
C = {'sim': '#0a5fc0', 'ref': '#555', 'alt': '#d0103a', 'third': '#e08a00'}
L = lambda t: json.load(open('datos/giro/%s.json' % t))
def serie(Re, al, r):
    a = [x for x in al]; d = [L('g%d_a%s_r%d' % (Re, x, r)) for x in al]
    return np.array(a, float), d
fig, ax = plt.subplots(1, 3, figsize=(11.5, 3.4))
x = np.linspace(0, 3, 50); ax[0].plot(x, 2*np.pi*x, '--', color=C['ref'], lw=1, label='potencial, Cl = 2πα')
for Re, al, r, col, mk in [(20, [0, 0.5, 1, 2, 3], 4, C['third'], 'o'), (100, [0, 0.5, 1, 1.5, 1.7, 1.8, 1.9, 2, 2.5, 3], 2, C['sim'], 's'), (200, [0.5, 1, 1.5, 1.9, 2, 2.5, 3], 2, C['alt'], '^')]:
    a, d = serie(Re, al, r)
    ax[0].plot(a, [q['Cl'] for q in d], '-', marker=mk, ms=3.5, color=col, lw=1.2, label='Re = %d' % Re)
    ax[1].plot(a, [q['Cd'] for q in d], '-', marker=mk, ms=3.5, color=col, lw=1.2, label='Re = %d' % Re)
    if Re > 20: ax[2].plot(a, [q['ClAmp'] for q in d], '-', marker=mk, ms=3.5, color=col, lw=1.2, label='Re = %d' % Re)
IT = np.array([[0.5, 1.283, 1.973], [1, 2.617, 1.925], [2, 5.719, 1.627], [3, 9.074, 1.396]])
ax[0].plot(IT[:, 0], IT[:, 1], 'o', mfc='none', color=C['third'], ms=6, label='Ingham y Tang (1990), Re = 20')
ax[1].plot(IT[:, 0], IT[:, 2], 'o', mfc='none', color=C['third'], ms=6, label='Ingham y Tang (1990), Re = 20')
ax[0].plot([1], [2.488], 's', mfc='none', color=C['sim'], ms=7, label='Kang et al. (1999), Re = 100')
ax[1].plot([1], [1.093], 's', mfc='none', color=C['sim'], ms=7, label='Kang et al. (1999), Re = 100')
ax[0].plot([2.5, 3], [7.63, 10.37], '^', mfc='none', color=C['alt'], ms=7, label='Mittal y Kumar (2003), Re = 200')
ax[2].plot([1], [0.363], 's', mfc='none', color=C['sim'], ms=7, label='Kang et al. (1999)')
for xv, col, t in [(1.8, C['sim'], 'α_L = 1,8\n(Kang, Re = 100)'), (1.91, C['alt'], 'α_L = 1,91\n(Mittal y Kumar,\nRe = 200)')]:
    ax[2].axvline(xv, color=col, ls=':', lw=1)
ax[2].text(2.05, .52, 'α_L de la bibliografía:\n1,8 (Re = 100)\n1,91 (Re = 200)', fontsize=7, color='#444')
ax[0].set(xlabel='α = ΩR/U∞', ylabel='Cl medio'); ax[0].legend(fontsize=6.8, loc='upper left'); ax[0].set_title('(a) Sustentación por efecto Magnus', fontsize=9)
ax[1].set(xlabel='α = ΩR/U∞', ylabel='Cd medio'); ax[1].legend(fontsize=6.8, loc='lower left'); ax[1].set_title('(b) Arrastre', fontsize=9)
ax[2].set(xlabel='α = ΩR/U∞', ylabel='amplitud de Cl'); ax[2].legend(fontsize=6.8, loc='center right'); ax[2].set_title('(c) Supresión de la calle de Kármán', fontsize=9)
fig.savefig('docs/img/giro_validacion.png', bbox_inches='tight')
print('ok')

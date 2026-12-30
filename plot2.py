# AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
# SPDX-License-Identifier: GPL-3.0-only
import json, os, math
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

OUT = 'out/docs/img'
os.makedirs(OUT, exist_ok=True)
plt.rcParams.update({'font.size': 9, 'figure.dpi': 140, 'axes.grid': True,
                     'grid.alpha': .25, 'axes.spines.top': False, 'axes.spines.right': False,
                     'legend.frameon': False, 'figure.autolayout': True})
C = {'sim': '#0a5fc0', 'ref': '#555', 'alt': '#d0103a', 'third': '#e08a00'}


def L(tag):
    for p in (f'res/{tag}.json', f'res/finas/{tag}.json'):
        if os.path.exists(p):
            return json.load(open(p))
    return None


def save(fig, name):
    fig.savefig(f'{OUT}/{name}.png', bbox_inches='tight')
    plt.close(fig)
    print('->', name)


eta_b, fp_b = np.load('blasius.npy')


# ---------- Placa plana frente a Blasius ----------
def fig_plate():
    fig, ax = plt.subplots(1, 3, figsize=(11, 3.2))
    tags = ['plate_Re2000_m0', 'plate_Re2000_m1', 'plate_Re2000_m2']
    sty = [(':', '#9b59b6'), ('--', C['third']), ('-', C['sim'])]
    # (a) Cf(x)
    for t, (s, col) in zip(tags, sty):
        d = L(t)
        if not d:
            continue
        x = np.array(d['x'])
        cf = np.array(d['cf'])
        n = len(x) // 2
        m = (x[:n] > 0.02) & (x[:n] < 0.97)
        ax[0].plot(x[:n][m], cf[:n][m], s, lw=1.2, label=d['mesh'], color=col)
    d = L(tags[-1])
    if d:
        xx = np.linspace(.02, .97, 200)
        ax[0].plot(xx, 0.664 / np.sqrt(xx / d['nu']), 'k--', lw=1.1, label='Blasius')
    ax[0].set(xlabel='x/c', ylabel=r'$C_f$', title='(a) Fricción local, Re = 2000',
              ylim=(0, .06))
    ax[0].legend(fontsize=7.5)

    # (b) Cf * sqrt(Re_x) -> debe tender a 0.664
    if d:
        x = np.array(d['x'])
        cf = np.array(d['cf'])
        n = len(x) // 2
        m = (x[:n] > 0.02) & (x[:n] < 0.97)
        ax[1].plot(x[:n][m], cf[:n][m] * np.sqrt(x[:n][m] / d['nu']), color=C['sim'],
                   lw=1.3, label=f"simulación {d['mesh']}")
        ax[1].axhline(0.664, ls='--', color='k', lw=1.1, label='Blasius, 0,664')
        ax[1].set(xlabel='x/c', ylabel=r'$C_f\,\sqrt{Re_x}$',
                  title='(b) Fricción normalizada', ylim=(0, 1.2))
        ax[1].legend(fontsize=7.5)

    # (c) perfiles de velocidad en variable de semejanza
    ax[2].plot(fp_b, eta_b, 'k--', lw=1.3, label='Blasius')
    if d:
        for (k, v), col in zip(sorted(d['profs'].items()), [C['sim'], C['alt'], C['third']]):
            p = np.array(v['p'])
            xt = v['x']
            eta = p[:, 0] * math.sqrt(1.0 / (d['nu'] * xt))
            ax[2].plot(p[:, 1], eta, 'o-', ms=2.5, lw=1, color=col, label=f'x/c = {xt}')
    ax[2].set(xlabel=r'$u_t/U_\infty$', ylabel=r'$\eta = y\sqrt{U_\infty/\nu x}$',
              title='(c) Perfiles de velocidad', ylim=(0, 6), xlim=(0, 1.15))
    ax[2].legend(fontsize=7.5)
    save(fig, 'placa_blasius')


# ---------- Transónico: convergencia y choque ----------
def fig_transonic():
    d = [L(f'tr_m{i}') for i in range(8)]
    d = [x for x in d if x]
    if not d:
        print('sin datos transonicos')
        return
    h = np.array([1 / math.sqrt(x['cells']) for x in d])
    fig, ax = plt.subplots(1, 3, figsize=(11, 3.2))

    ax[0].plot(h, [x['Cl'] for x in d], 'o-', color=C['sim'], label='simulación')
    ax[0].axhline(0.3520, ls='--', color=C['ref'], label='referencia 0,3520')
    ax[0].set(xlabel=r'$1/\sqrt{N_{celdas}}$', ylabel=r'$C_l$', title='(a) Sustentación')
    ax[0].legend(fontsize=7.5)

    ax[1].plot(h, [x['Cd'] for x in d], 's-', color=C['alt'], label='simulación')
    ax[1].axhline(0.02263, ls='--', color=C['ref'], label='referencia 0,02263')
    ax[1].set(xlabel=r'$1/\sqrt{N_{celdas}}$', ylabel=r'$C_d$', title='(b) Arrastre de onda')
    ax[1].legend(fontsize=7.5)

    xu = np.array([x['xShockUp'] for x in d])
    xl = np.array([x['xShockLo'] for x in d])
    ax[2].plot(h, xu, 'o-', color=C['sim'], label='extradós')
    ax[2].plot(h, xl, 's-', color=C['alt'], label='intradós')
    # ninguno de los dos choques converge de forma monotona: banda de dispersion de las 5 mallas mas finas
    for xs, col, va in [(xu, C['sim'], 'bottom'), (xl, C['alt'], 'top')]:
        lo, hi = xs[-5:].min(), xs[-5:].max()
        ax[2].axhspan(lo, hi, color=col, alpha=.13)
        ax[2].annotate(f'{xs[-5:].mean():.3f} ± {(hi-lo)/2:.3f}'.replace('.', ','), (0.004, hi + .008 if va == 'bottom' else lo - .012),
                       fontsize=7, color=col, va=va)
    ax[2].set(xlabel=r'$1/\sqrt{N_{celdas}}$', ylabel='x/c del choque',
              title='(c) Posición del choque', xlim=(-.002, None), ylim=(.25, .72))
    ax[2].legend(fontsize=7.5)
    save(fig, 'transonico_convergencia')

    # Cp de todas las mallas
    fig, ax = plt.subplots(figsize=(5.6, 3.6))
    cols = plt.cm.viridis(np.linspace(0, .85, len(d)))
    for x, c in zip(d, cols):
        xx = np.array(x['x'])
        cp = np.array(x['cp'])
        n = len(xx) // 2
        ax.plot(xx[:n], cp[:n], color=c, lw=1.1, label=x['mesh'])
        ax.plot(xx[n:], cp[n:], color=c, lw=1.1, ls=':')
    g, M = 1.4, 0.8
    cps = 2 / (g * M * M) * (((2 + (g - 1) * M * M) / (g + 1)) ** (g / (g - 1)) - 1)
    ax.axhline(cps, ls='--', color='k', lw=.9)
    ax.annotate(r'$C_p^*$', (.02, cps), fontsize=8, va='bottom')
    ax.invert_yaxis()
    ax.set(xlabel='x/c', ylabel=r'$C_p$',
           title=r'NACA 0012, $M_\infty=0{,}8$, $\alpha=1{,}25°$ (continua: extradós)')
    ax.legend(fontsize=7, title='malla', ncol=2)
    save(fig, 'transonico_cp')


for f in [fig_plate, fig_transonic]:
    try:
        f()
    except Exception as e:
        print('FALLO', f.__name__, type(e).__name__, e)

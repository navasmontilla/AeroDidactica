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
    p = f'res/{tag}.json'
    return json.load(open(p)) if os.path.exists(p) else None


def save(fig, name):
    fig.savefig(f'{OUT}/{name}.png', bbox_inches='tight')
    plt.close(fig)
    print('->', name)


# ---------- 1. Convergencia de malla, cilindro NS ----------
def fig_cyl_mesh():
    refs = {20: (2.05, 2.09), 40: (1.52, 1.59), 100: (1.41, 1.41)}
    fig, ax = plt.subplots(1, 2, figsize=(8, 3.1))
    for Re, mk in zip([20, 40, 100], 'os^'):
        d = [L(f'cyl_ns_Re{Re}_m{i}') for i in range(3)]
        d = [x for x in d if x]
        if not d:
            continue
        h = [1 / math.sqrt(x['cells']) for x in d]
        ax[0].plot(h, [x['Cd'] for x in d], mk + '-', color=C['sim'], label=f'Re = {Re}')
        lo, hi = refs[Re]
        if hi > lo:
            ax[0].axhspan(lo, hi, color=C['ref'], alpha=.18)
        else:
            ax[0].axhline(lo, ls='--', lw=.9, color=C['ref'])
        ax[0].annotate(f'ref. {Re}', (min(h), hi), fontsize=7, color=C['ref'],
                       va='bottom', ha='left')
    ax[0].set(xlabel=r'$1/\sqrt{N_{celdas}}$', ylabel=r'$C_d$',
              title='Cilindro, Navier-Stokes: convergencia de $C_d$')
    ax[0].legend(ncol=3, loc=(0.02, 0.62), fontsize=7.5, columnspacing=1)

    d = [L(f'cyl_ns_Re100_m{i}') for i in range(3)]
    d = [x for x in d if x]
    if d:
        h = [1 / math.sqrt(x['cells']) for x in d]
        ax[1].plot(h, [x['St'] for x in d], 'o-', color=C['alt'], label='simulación')
        ax[1].axhline(0.164, ls='--', color=C['ref'], label='referencia 0,164')
        ax[1].set(xlabel=r'$1/\sqrt{N_{celdas}}$', ylabel='St',
                  title='Cilindro Re = 100: número de Strouhal')
        ax[1].legend()
    save(fig, 'cyl_ns_convergencia')


# ---------- 2. Cp sobre el cilindro ----------
def fig_cyl_cp():
    # Cp experimental/numérico de referencia a Re=40 (Dennis & Chang, digitalizado aprox.)
    fig, ax = plt.subplots(1, 2, figsize=(8, 3.1))
    for i, Re in enumerate([20, 40]):
        for j, st in enumerate(['-', '--', ':']):
            d = L(f'cyl_ns_Re{Re}_m{j}')
            if not d:
                continue
            th = np.array(d['th'])
            cp = np.array(d['cp'])
            o = np.argsort(th)
            ax[i].plot(np.abs(th[o]), cp[o], st, color=C['sim'], lw=1.3, label=d['mesh'])
        ax[i].set(xlabel=r'$\theta$ desde el punto de remanso (°)', ylabel=r'$C_p$',
                  title=f'Cilindro Re = {Re}: $C_p$ en la pared', xlim=(0, 180))
        ax[i].legend(title='malla')
    save(fig, 'cyl_cp')


# ---------- 3. Historia temporal Re=100 ----------
def fig_cyl_hist():
    fig, ax = plt.subplots(1, 2, figsize=(8, 3))
    d = L('cyl_ns_Re100_m1')
    if d:
        h = np.array(d['hist'])
        h = h[h[:, 0] > 2]
        ax[0].plot(h[:, 0], h[:, 1], color=C['sim'], lw=.9, label=r'$C_l$')
        ax[0].plot(h[:, 0], h[:, 2], color=C['alt'], lw=.9, label=r'$C_d$')
        ax[0].set(xlabel=r'$t\,U_\infty/D$', ylabel='coeficiente',
                  title='Cilindro Re = 100: desprendimiento de vórtices')
        ax[0].legend()
    Re = [40, 100, 200, 500]
    cd = []
    for r in Re:
        x = L(f'cyl_slip_Re{r}')
        cd.append(x['Cd'] if x else np.nan)
    ax[1].loglog(Re, cd, 'o-', color=C['sim'], label='simulación (deslizamiento)')
    rr = np.array([30, 600])
    ax[1].loglog(rr, 16 * np.pi / rr, '--', color=C['ref'], label=r'$16\pi/Re$ (Re alto)')
    ax[1].set(xlabel='Re', ylabel=r'$C_d$', title='Cilindro con pared de deslizamiento')
    ax[1].set_xticks(Re); ax[1].set_xticklabels([str(r) for r in Re])
    ax[1].minorticks_off()
    ax[1].legend()
    save(fig, 'cyl_slip_hist')


# ---------- 4. Euler cilindro supersónico ----------
def fig_cyl_euler():
    fig, ax = plt.subplots(1, 2, figsize=(8, 3.1))
    # Cp de pared M=2
    for j, st in zip([0, 1, 2], ['-', '--', ':']):
        d = L(f'cyl_eu_M2_m{j}')
        if not d:
            continue
        th = np.array(d['th'])
        cp = np.array(d['cp'])
        o = np.argsort(th)
        ax[0].plot(np.abs(th[o]), cp[o], st, color=C['sim'], lw=1.3, label=d['mesh'])
    # Cp de remanso teórico (Rayleigh pitot), M=2
    M, g = 2.0, 1.4
    p02 = ((g + 1) * M * M / 2) ** (g / (g - 1)) * ((g + 1) / (2 * g * M * M - (g - 1))) ** (1 / (g - 1))
    ax[0].axhline(2 / (g * M * M) * (p02 - 1), ls='--', color=C['ref'],
                  label='remanso teórico')
    ax[0].set(xlabel=r'$\theta$ desde el remanso (°)', ylabel=r'$C_p$',
              title=r'Cilindro Euler, $M_\infty = 2$', xlim=(0, 180))
    ax[0].legend(fontsize=7)

    Ms = np.linspace(1.4, 3.2, 100)
    ax[1].plot(Ms, 0.386 * np.exp(4.67 / Ms ** 2), '--', color=C['ref'],
               label='Billig (correlación)')
    pts = [(L(f'cyl_eu_M2_m{j}'), 2.0) for j in range(3)] + [(L('cyl_eu_M3_m1'), 3.0)]
    xs = [m for d, m in pts if d]
    ys = [d['standoff'] for d, m in pts if d]
    ax[1].plot(xs, ys, 'o', color=C['sim'], label='simulación')
    ax[1].set(xlabel=r'$M_\infty$', ylabel=r'$\Delta/R$',
              title='Distancia de la onda de proa')
    ax[1].legend()
    save(fig, 'cyl_euler')


# ---------- 5. NACA 0012 Euler: Cp y convergencia ----------
def fig_naca_euler():
    fig, ax = plt.subplots(1, 2, figsize=(8, 3.1))
    for j, st in zip([0, 1], ['-', '--']):
        d = L(f'naca_eu_M08_m{j}')
        if not d:
            continue
        x = np.array(d['x'])
        cp = np.array(d['cp'])
        n = len(x) // 2
        ax[0].plot(x[:n], cp[:n], st, color=C['alt'], lw=1.2,
                   label=f"extradós {d['mesh']}")
        ax[0].plot(x[n:], cp[n:], st, color=C['sim'], lw=1.2,
                   label=f"intradós {d['mesh']}")
    g, M = 1.4, 0.8
    cps = 2 / (g * M * M) * (((2 + (g - 1) * M * M) / (g + 1)) ** (g / (g - 1)) - 1)
    ax[0].axhline(cps, ls=':', color=C['ref'])
    ax[0].annotate(r'$C_p^*$', (0.02, cps), fontsize=8, color=C['ref'], va='bottom')
    ax[0].invert_yaxis()
    ax[0].set(xlabel='x/c', ylabel=r'$C_p$',
              title=r'NACA 0012, $M_\infty=0{,}8$, $\alpha=1{,}25°$')
    ax[0].legend(fontsize=7)

    labels, sim, ref = [], [], []
    for tag, nm, rl in [('naca_eu_M08', r'$M$ 0,8 $C_l$', 0.3520),
                        ('naca_eu_M05', r'$M$ 0,5 $C_l$', 0.2865)]:
        for j in range(2):
            d = L(f'{tag}_m{j}')
            if d:
                labels.append(f"{nm}\n{d['mesh']}")
                sim.append(d['Cl'])
                ref.append(rl)
    i = np.arange(len(sim))
    ax[1].bar(i - .2, sim, .4, color=C['sim'], label='simulación')
    ax[1].bar(i + .2, ref, .4, color=C['ref'], label='referencia DG')
    ax[1].set_xticks(i)
    ax[1].set_xticklabels(labels, fontsize=6.5)
    ax[1].set(ylabel=r'$C_l$', title='NACA 0012 no viscoso: sustentación')
    ax[1].legend(fontsize=7)
    save(fig, 'naca_euler')


# ---------- 6. NACA 0012 NS Re=1000 ----------
def fig_naca_ns():
    fig, ax = plt.subplots(1, 2, figsize=(8, 3.1))
    d = [L(f'naca_ns_a10_m{i}') for i in range(3)]
    d = [x for x in d if x]
    if d:
        h = [1 / math.sqrt(x['cells']) for x in d]
        ax[0].plot(h, [x['Cl'] for x in d], 'o-', color=C['sim'], label=r'$C_l$ simulación')
        ax[0].axhline(0.4188, ls='--', color=C['sim'], alpha=.6, label=r'$C_l$ Kurtulus')
        ax[0].plot(h, [x['Cd'] for x in d], 's-', color=C['alt'], label=r'$C_d$ simulación')
        ax[0].axhline(0.1651, ls='--', color=C['alt'], alpha=.6, label=r'$C_d$ Kurtulus')
        ax[0].set(xlabel=r'$1/\sqrt{N_{celdas}}$', ylabel='coeficiente',
                  title=r'NACA 0012, Re = 1000, $\alpha=10°$')
        ax[0].legend(fontsize=7)
        dd = d[-1]
        x = np.array(dd['x'])
        cp = np.array(dd['cp'])
        n = len(x) // 2
        ax[1].plot(x[:n], cp[:n], color=C['alt'], lw=1.2, label='extradós')
        ax[1].plot(x[n:], cp[n:], color=C['sim'], lw=1.2, label='intradós')
        ax[1].invert_yaxis()
        ax[1].set(xlabel='x/c', ylabel=r'$C_p$', title=f"$C_p$ en la malla {dd['mesh']}")
        ax[1].legend(fontsize=7)
    save(fig, 'naca_ns')


for f in [fig_cyl_mesh, fig_cyl_cp, fig_cyl_hist, fig_cyl_euler, fig_naca_euler, fig_naca_ns]:
    try:
        f()
    except Exception as e:
        print('FALLO', f.__name__, type(e).__name__, e)

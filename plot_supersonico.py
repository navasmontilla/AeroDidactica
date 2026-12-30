# AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
# SPDX-License-Identifier: GPL-3.0-only
"""Figuras de validacion del perfil en diamante y del proyectil supersonico.
Lee datos/supersonico.json (resultados de las simulaciones de Euler: coeficientes,
Cp medio por cara, angulos de choque medidos y presion en la pared) y compara con la
teoria exacta de teoria_supersonica.py. Los angulos de choque y la distancia de la
onda de proa se midieron sobre el campo completo como se explica en docs/03-validacion.md."""
import json,numpy as np,matplotlib
matplotlib.use('Agg');import matplotlib.pyplot as plt
from teoria_supersonica import *
plt.rcParams.update({'font.size':9,'figure.dpi':140,'axes.grid':True,'grid.alpha':.25,'axes.spines.top':False,'axes.spines.right':False,'legend.frameon':False,'figure.autolayout':True})
D=json.load(open('datos/supersonico.json'));R=D['diamante']
col={1.5:'#e08a00',2.0:'#0a5fc0',3.0:'#d0103a'}
coma=matplotlib.ticker.FuncFormatter(lambda v,_: f'{v:g}'.replace('.',','))
def billig(M,R_): return R_*0.386*np.exp(4.67/M**2)
# ---- diamante
fig,ax=plt.subplots(1,3,figsize=(12,3.6))
for M in [1.5,2,3]:
    b=np.linspace(np.arcsin(1/M),np.pi/2,400);ax[0].plot(np.degrees(tbm(M,b)),np.degrees(b),color=col[M],lw=1.2,label=f'M = {M:g}'.replace('.',','))
    bm,tm=bmax(M);ax[0].plot(np.degrees(tm),np.degrees(bm),'o',ms=3,mfc='white',color=col[M])
for r in R:
    for s in r['sh']:
        if s[2] is not None: ax[0].plot(s[1],s[3],'x' if r['t']>.1 else '+',color=col[r['M']],ms=6,mew=1.3)
ax[0].plot([],[],'k+',label='simulación, t/c = 6 %');ax[0].plot([],[],'kx',label='simulación, t/c = 12 %')
ax[0].set_xlim(0,36);ax[0].set_ylim(15,95);ax[0].set_xlabel('deflexión θ (grados)');ax[0].set_ylabel('ángulo del choque β (grados)')
ax[0].legend(fontsize=7,loc='upper center',bbox_to_anchor=(.5,-.2),ncol=3);ax[0].set_title('(a) Diagrama θ-β-M',fontsize=9)
for M in [2,3]:
    rr=sorted([r for r in R if r['t']==.06 and r['M']==M],key=lambda r:r['a']);a=np.array([r['a'] for r in rr]);aa=np.linspace(0,10.5,100);ar=np.radians(aa)
    ax[1].plot(a,[r['Cl'] for r in rr],'o',color=col[M],ms=4,label=f'simulación, M = {M}')
    ax[1].plot(aa,[diamond(M,.06,x)['Cl'] for x in ar],'-',color=col[M],lw=1);ax[1].plot(aa,[ackeret(M,.06,x)['Cl'] for x in ar],'--',color=col[M],lw=1)
    ax[2].plot(a,[r['Cd'] for r in rr],'o',color=col[M],ms=4)
    ax[2].plot(aa,[diamond(M,.06,x)['Cd'] for x in ar],'-',color=col[M],lw=1);ax[2].plot(aa,[ackeret(M,.06,x)['Cd'] for x in ar],'--',color=col[M],lw=1)
for k in (1,2): ax[k].plot([],[],'k-',lw=1,label='choque-expansión (exacta)');ax[k].plot([],[],'k--',lw=1,label='Ackeret (lineal)')
ax[1].set_xlabel('α (grados)');ax[1].set_ylabel('Cl');ax[1].legend(fontsize=7);ax[1].set_title('(b) Sustentación, diamante 6 %',fontsize=9)
ax[2].set_xlabel('α (grados)');ax[2].set_ylabel('Cd (arrastre de onda)');ax[2].legend(fontsize=7,handles=ax[2].get_legend_handles_labels()[0][-2:]);ax[2].set_title('(c) Arrastre de onda, diamante 6 %',fontsize=9)
for a_ in ax: a_.xaxis.set_major_formatter(coma);a_.yaxis.set_major_formatter(coma)
fig.savefig('docs/img/diamante_validacion.png',bbox_inches='tight')
# ---- proyectil
P=D['proyectil'];fig,ax=plt.subplots(1,3,figsize=(12,3.5))
for M in [1.5,2,3]:
    q=P[f'p_m{M:g}_r3'];W=np.array(q['W']);ni=len(W);up=np.arange(ni)<ni//2;i=np.argsort(W[up,0])
    ax[0].plot(W[up,0][i],W[up,2][i],color=col[M],lw=1.2,label=f'M = {M:g}'.replace('.',','));ax[0].plot(0,cp0(M),'o',mfc='white',color=col[M],ms=5)
ax[0].plot([],[],'ko',mfc='white',label='Rayleigh-Pitot (exacto)');ax[0].set_xlim(-.02,1.02)
ax[0].set_xlabel('x/L');ax[0].set_ylabel('Cp en la pared');ax[0].legend(fontsize=7);ax[0].set_title('(a) Presión en la pared, malla 160 × 59',fontsize=9)
Ms=np.linspace(1.3,3.2,100)
ax[1].plot(Ms,billig(Ms,.06),'--',color='#555',lw=1,label='Billig, R = radio de la nariz');ax[1].plot(Ms,billig(Ms,.1),':',color='#555',lw=1,label='Billig, R = semidiámetro')
ax[1].plot([1.5,2,3],[P[f'p_m{M:g}_r3']['delta'] for M in [1.5,2,3]],'o',color='#0a5fc0',ms=5,label='simulación')
ax[1].set_xlabel('M∞');ax[1].set_ylabel('distancia de separación Δ / L');ax[1].legend(fontsize=7);ax[1].set_title('(b) Separación de la onda de proa',fontsize=9)
p02=(1/G)*(1+cp0(2)*G*4/2)
for k,lab,c in [('p_m2_r1','96 × 42','#e08a00'),('p_m2_r3','160 × 59','#0a5fc0'),('p_m2_r4','192 × 68','#d0103a')]:
    q=P[k];W=np.array(q['W']);ni=len(W);p=np.array(q['p_pared'])+1/G;Ma=np.array(q['Ma_pared'])
    r=p*(1+.2*Ma**2)**3.5/p02;up=np.arange(ni)<ni//2;i=np.argsort(W[up,0]);ax[2].plot(W[up,0][i],r[up][i],color=c,lw=1.2,label=lab)
ax[2].axhline(1,color='#555',lw=1,ls='--',label='p₀ tras choque normal')
ax[2].set_ylim(.85,1.04);ax[2].set_xlim(-.02,.98);ax[2].set_xlabel('x/L');ax[2].set_ylabel('p₀ en la pared / p₀ de Pitot');ax[2].legend(fontsize=7,loc='lower right');ax[2].set_title('(c) Presión total en la pared, M = 2',fontsize=9)
for a_ in ax: a_.xaxis.set_major_formatter(coma);a_.yaxis.set_major_formatter(coma)
fig.savefig('docs/img/proyectil_validacion.png',bbox_inches='tight');print('figuras escritas')

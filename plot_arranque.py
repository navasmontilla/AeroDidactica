# AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
# SPDX-License-Identifier: GPL-3.0-only
import json, numpy as np, matplotlib
matplotlib.use('Agg'); import matplotlib.pyplot as plt
plt.rcParams.update({'font.size': 9, 'figure.dpi': 140, 'axes.grid': True,'grid.alpha': .25, 'axes.spines.top': False, 'axes.spines.right': False,'legend.frameon': False, 'figure.autolayout': True})
C = {'sim': '#0a5fc0', 'ref': '#555', 'alt': '#d0103a', 'third': '#e08a00'}
F={'r1':'datos/arranque_naca0012_30c_96x38.json','r3':'datos/arranque_naca0012_30c_160x54.json','r1_10c':'datos/arranque_naca0012_10c_96x38.json'}
W=lambda s:1-.165*np.exp(-.0455*s)-.335*np.exp(-.3*s)
d={k:json.load(open(F[k])) for k in ['r1','r3','r1_10c']}
arr=lambda k:np.array([[q[0],q[1],q[2],q[3]] for q in d[k]['H']])
fig,ax=plt.subplots(1,3,figsize=(11.5,3.3))
s=np.linspace(0,50,400); ax[0].plot(s,W(s),color=C['ref'],lw=1.6,label='Wagner (aprox. de Jones)')
for k,lab,st,col in [('r3','dominio 30 c, malla 160 × 54','-',C['sim']),('r1','dominio 30 c, malla 96 × 38','--',C['third']),('r1_10c','dominio 10 c, malla 96 × 38',':',C['alt'])]:
    a=arr(k); m=2*a[:,0]>=.2; ax[0].plot(2*a[m,0],a[m,1]/d[k]['A'],st,color=col,lw=1.3,label=lab)
ax[0].set_xlabel('s = 2Ut/c'); ax[0].set_ylabel('Cl / Cl∞'); ax[0].set_ylim(.4,1.08); ax[0].legend(fontsize=7.5,loc='lower right'); ax[0].set_title('(a) Sustentación tras el arranque',fontsize=9)
a=arr('r3'); ss=2*a[:,0]
ax[1].plot(ss,a[:,2],color=C['sim'],label='Γ cerca (cuerpo)'); ax[1].plot(ss,a[:,3]-a[:,2],color=C['alt'],label='Γ estela'); ax[1].plot(ss,a[:,3],color=C['ref'],label='Γ total (contorno lejano)')
ax[1].axvspan(22,50,color='#bbb',alpha=.18,lw=0); ax[1].text(23.5,.07,'la estela sale\ndel contorno lejano',fontsize=7,color='#555')
ax[1].set_xlabel('s = 2Ut/c'); ax[1].set_ylabel('Γ'); ax[1].legend(fontsize=7.5,loc='lower left'); ax[1].set_title('(b) Teorema de Kelvin, malla 160 × 54',fontsize=9)
for k,col,lab in [('r3',C['sim'],'malla 160 × 54'),('r1',C['third'],'malla 96 × 38')]:
    H=[q for q in d[k]['H'] if q[4] is not None and 2*q[0]<=22]; t=np.array([q[0] for q in H]); x=np.array([q[4] for q in H])
    ax[2].plot(t,x,color=col,label=lab)
t=np.linspace(0,11,50); ax[2].plot(t,t,'--',color=C['ref'],lw=1,label='U t'); ax[2].plot(t,.7*t,':',color=C['ref'],lw=1,label='0,7 U t')
ax[2].set_xlabel('t U/c'); ax[2].set_ylabel('distancia al borde de salida (c)'); ax[2].legend(fontsize=7.5); ax[2].set_title('(c) Centro de la vorticidad desprendida',fontsize=9)
fig.savefig('docs/img/arranque_wagner.png',bbox_inches='tight')
for k in d:
    a=arr(k); A=d[k]['A']
    for sv in [1,2,4,6,10,15,20,30]:
        i=np.argmin(abs(2*a[:,0]-sv)); print(k,sv,round(a[i,1]/A,3),round(W(sv),3),round(a[i,3]/a[i,2],4))

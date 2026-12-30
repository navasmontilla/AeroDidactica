# AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
# SPDX-License-Identifier: GPL-3.0-only
# Figura de validacion del disco actuador en flujo potencial: python3 plot_disco_pot.py
# (lee datos/disco_potencial/*.json y datos/disco/barrido_res3.json, escribe docs/img/disco_pot_validacion.png)
import json,os,numpy as np
import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
B=os.path.dirname(os.path.abspath(__file__));D=os.path.join(B,'datos','disco_potencial')
sw=json.load(open(os.path.join(D,'barrido.json')))
cv=json.load(open(os.path.join(D,'convergencia.json')))
eu=json.load(open(os.path.join(B,'datos','disco','barrido_res3.json')))
fig,ax=plt.subplots(1,3,figsize=(15,4.4),gridspec_kw={'width_ratios':[1,1,1.15]})
ct=np.linspace(0,0.97,200)
# (a) turbina: C_P frente a C_T
a=ax[0];a.plot(ct,ct*(1+np.sqrt(1-ct))/2,'k-',lw=1.6,label='teoría 1D (Rankine-Froude)')
a.axhline(16/27,color='#888',lw=.8,ls=':');a.text(0.03,16/27+.008,'Betz, 16/27',fontsize=8,color='#555')
a.axvline(8/9,color='#888',lw=.6,ls=':')
for r in sw:
    if r['c']['dm']=='t'and r['c']['tag']=='def':a.plot(r['CT'],r['CP'],'o',color='#0A6FB5',ms=6,label='potencial, láminas libres')
for r in eu:
    m=r['dskM']
    if not m['hel']:a.plot(m['CT'],m['CP'],'^',color='#D85A30',mfc='none',ms=7,label='Euler, M = 0,3, 160 × 59')
h,l=a.get_legend_handles_labels();u=dict(zip(l,h));a.legend(u.values(),u.keys(),fontsize=8,loc='lower right')
a.set_xlabel('$C_T$');a.set_ylabel('$C_P$');a.set_title('(a) Turbina: el máximo de Betz',fontsize=10);a.grid(alpha=.3);a.set_ylim(0,.66)
# (b) convergencia con la discretizacion de las laminas
a=ax[1]
def th(dm,c):
    k=np.sqrt(1+c) if dm=='h' else np.sqrt(1-c);return (1+k)/2
ref=json.load(open(os.path.join(D,'referencia_python.json')))
col={('t',0.8889):'#0A6FB5',('t',0.95):'#7F77DD',('t',0.6):'#1D9E75',('h',1):'#D85A30',('h',2):'#C0392B'}
for key,c in col.items():
    pts=[]
    for r in sw:
        cc=r['c']
        if (cc['dm'],cc['ct'])==key:
            gr=(cc['P'] or {}).get('gr',1.06);ctv=0.89 if key[1]==0.8889 else key[1]
            pts.append((gr-1,abs(r['ud']-th(key[0],ctv))))
    if len(pts)>1:
        pts.sort();x,y=zip(*pts);lab=('turbina' if key[0]=='t' else 'hélice')+', $C_T$ = '+('0,89' if key[1]==0.8889 else str(key[1]).replace('.',','))
        a.loglog(x,y,'o-',color=c,label=lab)
xx=np.array([0.015,0.06]);a.loglog(xx,6e-3*xx,'k--',lw=.8);a.text(0.02,1.6e-4,'pendiente 1',fontsize=8)
a.set_xlabel('crecimiento de los segmentos, $r-1$');a.set_ylabel('$|u_{disco}-u_{1D}|/U_\\infty$')
a.set_title('(b) Convergencia hacia la teoría 1D',fontsize=10);a.grid(alpha=.3,which='both');a.legend(fontsize=7.5,loc='lower right')
# (c) forma de las laminas (la superior; la inferior es simetrica)
a=ax[2];cs={('t',0.3):'#8FB8DA',('t',0.6):'#4A90C8',('t',0.8889):'#0A6FB5',('t',0.95):'#063F68',('h',1):'#E89070',('h',2):'#C0392B'}
for r in sw:
    cc=r['c'];k=(cc['dm'],cc['ct'])
    if cc['tag']!='def' or k not in cs:continue
    s_=np.array(r['shape']);m=s_[:,0]<=6;x,y=s_[m,0],s_[m,1]
    lab=('turbina' if cc['dm']=='t' else 'hélice')+', $C_T$ = '+('0,89' if cc['ct']==0.8889 else str(cc['ct']).replace('.',','))
    a.plot(np.r_[-.5,0,x],np.r_[np.nan,.5,y],'-',color=cs[k],lw=1.5,label=lab)
a.plot([0,0],[0,.5],color='#ffb000',lw=4,solid_capstyle='butt');a.text(.05,.05,'disco',fontsize=8,color='#b07800')
a.set_xlim(-.3,6);a.set_ylim(0,1.12);a.set_xlabel('$x/D$');a.set_ylabel('$y/D$ (lámina superior)')
a.set_title('(c) Láminas que limitan la estela',fontsize=10);a.grid(alpha=.3);a.legend(fontsize=7.5,loc='upper left',ncol=2)
plt.tight_layout();out=os.path.join(B,'docs','img','disco_pot_validacion.png');plt.savefig(out,dpi=150);print(out)

# AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
# SPDX-License-Identifier: GPL-3.0-only
# Figura de validacion del disco actuador: python3 plot_disco.py  (lee datos/disco/*.json, escribe docs/img/disco_validacion.png)
import json,os,sys,numpy as np
import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'validacion','disco'))
from teoria_comp import solve
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'datos','disco')
R=[]
for f in ['barrido_res1_2.json','barrido_res3.json']:
    if os.path.exists(os.path.join(D,f)):R+=json.load(open(os.path.join(D,f)))
M=0.3
fig,ax=plt.subplots(1,3,figsize=(14,4.2))
st={1:('o','#0A6FB5','malla 96 × 42'),2:('s','#D85A30','malla 128 × 51'),3:('^','#1D9E75','malla 160 × 59')}
ct=np.linspace(0.03,0.95,47);ctp=np.linspace(0.03,2.05,51)
cT=[solve(M,c,False)[0] for c in ct];cP=[solve(M,c,True)[0] for c in ctp]
# (a) turbina: C_P
a=ax[0];a.plot(ct,ct*np.array(cT),'k-',lw=1.6,label='teoría, M = 0,3');a.plot(ct,ct*(1+np.sqrt(1-ct))/2,'k--',lw=1,label='teoría incompresible')
a.axhline(16/27,color='#888',lw=.8,ls=':');a.text(0.05,16/27+.008,'Betz, 16/27',fontsize=8,color='#555')
for r in R:
    c=r['case'];m=r['dskM']
    if c['dm']=='t':k=st[c['res']];a.plot(m['CT'],m['CP'],k[0],color=k[1],mfc='none',ms=7,label=k[2])
h,l=a.get_legend_handles_labels();u=dict(zip(l,h));a.legend(u.values(),u.keys(),fontsize=8,loc='lower right')
a.set_xlabel('$C_T$');a.set_ylabel('$C_P$');a.set_title('(a) Turbina: potencia extraída',fontsize=10);a.grid(alpha=.3);a.set_ylim(0,.68)
# (b) velocidad en el disco
a=ax[1];a.plot(ct,cT,'k-',lw=1.6,label='teoría, M = 0,3');a.plot(ct,(1+np.sqrt(1-ct))/2,'k--',lw=1,label='teoría incompresible')
a.plot(ctp,cP,'k-',lw=1.6);a.plot(ctp,(1+np.sqrt(1+ctp))/2,'k--',lw=1)
for r in R:
    c=r['case'];m=r['dskM'];k=st[c['res']];a.plot(m['CT']*(1 if c['dm']=='h' else 1),m['ud'],k[0],color=k[1],mfc='none',ms=7,label=k[2])
a.text(1.3,1.33,'hélice',fontsize=9);a.text(0.35,0.70,'turbina',fontsize=9)
h,l=a.get_legend_handles_labels();u=dict(zip(l,h));a.legend(u.values(),u.keys(),fontsize=8,loc='lower right')
a.set_xlabel('$C_T$');a.set_ylabel('$u_{disco}/U_\\infty$');a.set_title('(b) Velocidad media en el disco',fontsize=10);a.grid(alpha=.3)
# (c) helice: rendimiento propulsivo
a=ax[2];a.plot(ctp,1/np.array(cP),'k-',lw=1.6,label='teoría, M = 0,3');a.plot(ctp,2/(1+np.sqrt(1+ctp)),'k--',lw=1,label='teoría incompresible')
for r in R:
    c=r['case'];m=r['dskM']
    if c['dm']=='h':k=st[c['res']];a.plot(m['CT'],m['eta'],k[0],color=k[1],mfc='none',ms=7,label=k[2])
h,l=a.get_legend_handles_labels();u=dict(zip(l,h));a.legend(u.values(),u.keys(),fontsize=8,loc='upper right')
a.set_xlabel('$C_T$');a.set_ylabel('$\\eta_p = T U_\\infty / P$');a.set_title('(c) Hélice: rendimiento propulsivo ideal',fontsize=10);a.grid(alpha=.3)
plt.tight_layout();out=os.path.join(os.path.dirname(os.path.abspath(__file__)),'docs','img','disco_validacion.png');plt.savefig(out,dpi=150);print(out)

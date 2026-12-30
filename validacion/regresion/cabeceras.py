# AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
# SPDX-License-Identifier: GPL-3.0-only
# compara solo las magnitudes que se publican (coeficientes, Strouhal, separacion, choque...), no las historias.
# uso: python3 cabeceras.py nuevos/ guardados/ [umbral absoluto]
import json,sys,os,glob
K=['Cd','Cl','Cm','Cmz','St','sep','Lr','ClAmp','CdAmp','cpStag','Mmax','standoff2','xShockUp','xShockLo','gam','xcp']
n=w=0;m={}
for f in sorted(glob.glob(sys.argv[1]+'/*.json')):
    g=os.path.join(sys.argv[2],os.path.basename(f))
    if not os.path.exists(g):continue
    a=json.load(open(f));b=json.load(open(g))
    if not isinstance(a,dict):continue
    for k in K:
        if isinstance(a.get(k),(int,float)) and isinstance(b.get(k),(int,float)):
            d=abs(a[k]-b[k]);n+=1
            if d>m.get(k,(0,))[0]:m[k]=(d,os.path.basename(f),b[k],a[k])
            if d>float(sys.argv[3] if len(sys.argv)>3 else 5e-4)*max(1,abs(b[k])):w+=1;print(f'  {os.path.basename(f):28s} {k:9s} {b[k]} -> {a[k]}')
print(n,'magnitudes;',w,'por encima del umbral; diferencia maxima por magnitud:')
for k in m:print(f'  {k:9s} {m[k][0]:.1e}  {m[k][1]} ({m[k][2]} -> {m[k][3]})')

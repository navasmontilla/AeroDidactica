# AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
# SPDX-License-Identifier: GPL-3.0-only
# Comprueba los datos de la pagina (datos.js) con un calculo independiente: aritmetica compleja y cuadratura para Joukowski,
# y torbellinos de herradura discretos (no la serie de Fourier) para la linea sustentadora.
import json,sys,numpy as np
J=json.load(open(sys.argv[1]));W=json.load(open(sys.argv[2]));pi=np.pi
def zc(h,k):return -h+1j*k
def dW(z,h,k,a,R,b):                     # dW/dz en U∞, con Γ = 4πR sen(α+β) horaria
    d=z-zc(h,k);return np.exp(-1j*a)-R*R*np.exp(1j*a)/d**2+1j*4*pi*R*np.sin(a+b)/(2*pi*d)
print('== Joukowski: solucion exacta de la pagina frente a aritmetica compleja independiente')
M=dict(geo=0,V=0,campo=0,cl=0,cd=0,te=0,t=0,c=0)
for q in J['exacta']:
    h,k,a=q['h'],q['k'],np.radians(q['a']);R=abs(1-zc(h,k));b=np.arcsin(k/R)
    t=np.array([p[0] for p in q['pared']]);z=zc(h,k)+R*np.exp(1j*t);ze=z+1/z
    M['geo']=max(M['geo'],abs(ze-[p[1]+1j*p[2] for p in q['pared']]).max(),abs(R-q['R']),abs(b-q['be']))
    V=abs(dW(z,h,k,a,R,b)/(1-1/z**2));M['V']=max(M['V'],(abs(V-np.abs([p[3] for p in q['pared']]))/(1+V)).max())
    for x,y,u,v in q['campo']:M['campo']=max(M['campo'],abs(dW(x+1j*y,h,k,a,R,b)-(u+1j*v)))
    # fuerza por integracion de la presion: F = -∮ Cp n ds. Con h = 0 falta la succion del borde de ataque, y no se integra
    th=np.linspace(-b,2*pi-b,40001);tm=(th[1:]+th[:-1])/2
    Z=lambda s:(lambda w:w+1/w)(zc(h,k)+R*np.exp(1j*s))
    chord=2-Z(np.linspace(pi-1,pi+1,400001)).real.min();M['geo']=max(M['geo'],abs(chord-q['c']))
    if h>0:
        zm=zc(h,k)+R*np.exp(1j*tm);cp=1-abs(dW(zm,h,k,a,R,b)/(1-1/zm**2))**2;dz=np.diff(Z(th));F=(1j*dz*cp).sum()/chord   # normal exterior·ds = -i·dζ
        F*=np.exp(-1j*a);M['cl']=max(M['cl'],abs(F.imag-q['cl']));M['cd']=max(M['cd'],abs(F.real))
        s=np.linspace(0,1,20001)[1:-1];up=Z(-b+s*(pi+b));x=np.linspace(Z(pi).real,2,4001)
        up=Z(np.linspace(-b,2*pi-b,80001));i=up.real.argmin();xs=np.linspace(up.real.min(),2,6001)[1:-1]
        yu=np.interp(xs,up[:i+1].real[::-1],up[:i+1].imag[::-1]);yl=np.interp(xs,up[i:].real,up[i:].imag)
        M['t']=max(M['t'],abs((yu-yl).max()/chord-q['tm']));M['c']=max(M['c'],abs((yu+yl).max()/2/chord-q['cm']))
    M['te']=max(M['te'],abs(np.cos(a+b)/R-q['Vte']))
for n,x in zip(['geometria (contorno, R, beta, cuerda)','velocidad en la pared','velocidad en el campo','Cl por integracion de presiones','Cd por integracion (debe ser 0)','velocidad en el borde de fuga','espesor maximo','curvatura maxima'],M.values()):print(f'  {n:42s} dif. max. {x:.1e}')
assert max(M['geo'],M['V'],M['campo'],M['te'])<1e-7 and M['cl']<1e-4 and M['cd']<1e-4 and M['t']<1e-4 and M['c']<1e-4
print('\n== Solver potencial frente a la solucion exacta (error de Cl en %, error medio de Cp, Cd)')
S={}
for q in J['solver']:S.setdefault((q['h'],q['k'],q['a']),[]).append(q)
for c,L in S.items():
    o=np.log(L[1]['eCp']/L[4]['eCp'])/np.log(L[4]['ni']/L[1]['ni'])
    print(f"  h/b={c[0]:.2f} k/b={c[1]:.2f} a={c[2]:2d}  Cl ex. {L[0]['exacto']:.4f} | "+'  '.join(f"{q['ni']}x{q['nj']}: {100*(q['cl']/q['exacto']-1):+.2f} {q['eCp']:.4f} {q['cd']:.4f}" for q in L)+f" | orden Cp {o:.1f}")
print('\n== Ala: frente a torbellinos de herradura discretos (400 por ala)')
def herr(AR,pl,lam,tw,a0,al,aL0=-np.radians(2),n=400):
    t=np.linspace(0,pi,n+1);y=-np.cos(t);ym=-np.cos((t[1:]+t[:-1])/2);e=abs(ym)     # semienvergadura 1
    c=(4/(pi*AR)*np.sqrt(1-ym**2) if pl=='e' else 2/(AR*(1+lam))*(1-(1-lam)*e))*2       # cuerda en semienvergaduras
    # torbellino ligado Γ_j entre y_j e y_(j+1), con dos torbellinos libres hacia atras:  w_i/V = Σ Γ_j/4π·[1/(y_i-y_j) - 1/(y_i-y_(j+1))]
    K=(1/(ym[:,None]-y[None,:-1])-1/(ym[:,None]-y[None,1:]))/(4*pi)
    A=np.diag(2/(a0*c))+K                       # Γ = ½·V·c·a0·(α - w/V - αL0)
    G=np.linalg.solve(A,al+np.radians(tw)*e-aL0);w=K@G;dy=np.diff(y);Sw=(c*dy).sum()
    CL=2*(G*dy).sum()/Sw;CD=2*(G*w*dy).sum()/Sw;return CL,CD,CL*CL/(pi*AR*CD)
m=[0,0,0];el=[0,0,0]
for q in W['ala']:
    if 'libro' in q:continue
    r=herr(q['AR'],q['pl'],q['lam'],q['tw'],q['a0'],np.radians(5));d=[abs(q['CL']/r[0]-1),abs(q['CDi']/r[1]-1),abs(q['e']-r[2])];m=[max(x,y) for x,y in zip(m,d)]
    if q['pl']=='e' and q['tw']==0:
        a=q['a0']/(1+q['a0']/(pi*q['AR']));CL=a*np.radians(7);el=[max(el[0],abs(a-q['a'])),max(el[1],abs(CL**2/(pi*q['AR'])-q['CDi'])),max(el[2],abs(q['e']-1),max([abs(s[2]-CL/(pi*q['AR'])) for s in q['st']],default=0))]
print(f'  {len(W["ala"])-1} alas: dif. max. en C_L {100*m[0]:.3f} %, en C_D,i {100*m[1]:.3f} %, en e {m[2]:.5f}')
print(f'  ala eliptica frente a su solucion exacta: a {el[0]:.1e}, C_D,i {el[1]:.1e}, e y α_i {el[2]:.1e}')
L=[q for q in W['ala'] if 'libro' in q][0];print(f"  AR=8, λ=0,8, a0=2π, α=5°: a = {L['a']:.3f} 1/rad, C_L = {L['CL']:.4f}, C_D,i = {L['CDi']:.5f}, e = {L['e']:.4f}  (delta = {1/L['e']-1:.3f})")
print('     Anderson, ejemplo 5.1: lee delta = 0,055 en su figura 5.20 y toma tau = delta, lo que da a = %.3f y C_L = %.4f'%((lambda a:(a,a*np.radians(5)))(2*pi/(1+2*pi/(pi*8)*1.055))))
print('\n== Seccion: a0 y α_L=0 del solver potencial frente a 8πR/c y -β')
for q in W['seccion']:print(f"  h/b={q['h']:.2f} k/b={q['k']:.2f}: a0 {q['a0']:.4f} ({q['a0ex']:.4f}), αL0 {np.degrees(q['aL0']):.3f} ({np.degrees(q['aL0ex']):.3f}) | cambio del campo {q['cambio']:.0e}, de los coeficientes {q['dcoef']:.0e}")
n=W['ns'];P=np.array(n['pol']);i=abs(P[:,0])<=4;c=np.polyfit(np.radians(P[i,0]),P[i,1],1);st=np.array(n['st']);aL=-c[1]/c[0];r=herr(8,'r',.5,0,c[0],np.radians(5),aL)
yy=st[:,0];cd=np.interp(np.degrees(st[:,2]),P[:,0],P[:,2]);tr=lambda f:abs(((f[1:]+f[:-1])/2*np.diff(yy)).sum());CDp=tr(cd*st[:,1])/tr(st[:,1])
print(f"\n== Ala con la polar de Navier-Stokes (NACA 2412, Re = {n['Re']:.0f}, AR = 8, λ = 0,5, α = 5°; origen de los datos: {n['src']})")
print(f"  pagina: a0 {n['a0']:.4f}, αL0 {np.degrees(n['aL0']):.3f}°, C_L {n['CL']:.4f}, C_D,i {n['CDi']:.5f}, c_d {n['cd']:.5f}, a {n['a']:.3f}\n  aparte: a0 {c[0]:.4f}, αL0 {np.degrees(aL):.3f}°, C_L {r[0]:.4f}, C_D,i {r[1]:.5f}, c_d {CDp:.5f}")
assert abs(n['a0']-c[0])<1e-9 and abs(n['CL']/r[0]-1)<2e-3 and abs(n['cd']/CDp-1)<2e-3
assert m[0]<2e-3 and m[1]<5e-3 and max(el)<1e-6

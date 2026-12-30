# AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
# SPDX-License-Identifier: GPL-3.0-only
import numpy as np
from scipy.optimize import brentq
G=1.4
def tbm(M,b):   # theta from beta
    return np.arctan(2/np.tan(b)*(M**2*np.sin(b)**2-1)/(M**2*(G+np.cos(2*b))+2))
def bmax(M):
    bs=np.linspace(np.arcsin(1/M)+1e-6,np.pi/2-1e-6,4000); th=tbm(M,bs); return bs[np.argmax(th)],th.max()
def beta_weak(M,th):
    b1,tm=bmax(M)
    if th>tm: return None
    if th<=0: return np.arcsin(1/M)
    return brentq(lambda b:tbm(M,b)-th,np.arcsin(1/M)+1e-9,b1)
def oblique(M,th):
    b=beta_weak(M,th); Mn=M*np.sin(b)
    pr=1+2*G/(G+1)*(Mn**2-1)
    Mn2=np.sqrt((1+(G-1)/2*Mn**2)/(G*Mn**2-(G-1)/2)); M2=Mn2/np.sin(b-th)
    return b,pr,M2
def nu(M): return np.sqrt((G+1)/(G-1))*np.arctan(np.sqrt((G-1)/(G+1)*(M**2-1)))-np.arctan(np.sqrt(M**2-1))
def expand(M,dth):  # Prandtl-Meyer: returns p2/p1, M2
    n2=nu(M)+dth; M2=brentq(lambda m:nu(m)-n2,M*0.999999 if dth>0 else 1.0000001,50)
    f=lambda m:(1+(G-1)/2*m**2)**(-G/(G-1)); return f(M2)/f(M),M2
def turn(M,th):     # compresion (th>0) u expansion (th<0)
    if th>0: b,pr,M2=oblique(M,th); return pr,M2
    if th<0: return expand(M,-th)
    return 1.0,M
def cp(pr,M): return (pr-1)/(G*M**2/2)
def diamond(M,t,a):
    """teoria de choque-expansion para el doble cuna simetrico (espesor t/c, max en x/c=0,5) a alfa (rad)"""
    d=np.arctan(t); out={}
    pu1,Mu1=turn(M,d-a); pu2,Mu2=turn(Mu1,-2*d); pu2*=pu1
    pl1,Ml1=turn(M,d+a); pl2,Ml2=turn(Ml1,-2*d); pl2*=pl1
    c=[cp(x,M) for x in (pu1,pu2,pl1,pl2)]
    # fuerzas en ejes cuerpo, por unidad de presion dinamica: cara de proyeccion 0,5 en x y t/2 en y
    h=t/2
    Fx=(c[0]*h - c[1]*h + c[2]*h - c[3]*h)     # caras delanteras empujan hacia atras
    Fy=(-c[0]*.5 - c[1]*.5 + c[2]*.5 + c[3]*.5)
    Cl=Fy*np.cos(a)-Fx*np.sin(a); Cd=Fx*np.cos(a)+Fy*np.sin(a)
    return dict(cp=c,Cl=Cl,Cd=Cd)
def ackeret(M,t,a):
    B=np.sqrt(M**2-1); return dict(Cl=4*a/B,Cd=4*(a**2+t**2)/B)
def cp0(M):   # remanso tras choque normal (Rayleigh-Pitot)
    p02=((G+1)**2*M**2/(4*G*M**2-2*(G-1)))**(G/(G-1))*(1-G+2*G*M**2)/(G+1); return (p02-1)/(G*M**2/2)
if __name__=='__main__':
    for M,t,a in [(2,.08,0),(2,.06,np.radians(4)),(3,.06,np.radians(8))]:
        print(M,t,round(np.degrees(a),1),diamond(M,t,a),ackeret(M,t,a))
    print('beta(2,10deg)',np.degrees(beta_weak(2,np.radians(10))),'thmax(2)',np.degrees(bmax(2)[1]), 'cp0(2)',cp0(2))

# AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
# SPDX-License-Identifier: GPL-3.0-only
# Teoria de cantidad de movimiento compresible del disco actuador ideal (tubo de corriente 1D).
# rho_inf = 1, a_inf = 1, p_inf = 1/gamma, U = M. El disco impone el salto J = +-C_T*1/2*U^2 en el flujo de cantidad de
# movimiento y J*u1 en el de energia (como el solver); fuera del disco el flujo es isentropico con entalpia de remanso constante.
import numpy as np
from scipy.optimize import brentq
g=1.4
def st(h0,s,u):
    h=h0-u*u/2;rho=((g-1)*h/(g*s))**(1/(g-1));return rho,s*rho**g
def wake(M,CT,hel,u1):
    pinf=1/g;h0=1/(g-1)+M*M/2;U=M;J=(1 if hel else -1)*CT*.5*U*U
    r1,p1=st(h0,pinf,u1);m=r1*u1;h02=h0+J/r1;Pm=m*u1+p1+J
    f=lambda r2:g/(g-1)*(Pm-m*m/r2)/r2+.5*(m/r2)**2-h02
    rr=np.linspace(.7*r1,1.3*r1,601);fv=[f(x) for x in rr];k=[i for i in range(600) if fv[i]*fv[i+1]<=0]
    r2=min((brentq(f,rr[i],rr[i+1]) for i in k),key=lambda x:abs(x-r1));u2=m/r2;p2=Pm-m*u2;s2=p2/r2**g
    rw=(pinf/s2)**(1/g);uw=np.sqrt(2*(h02-g/(g-1)*pinf/rw))
    return J-m*(uw-U),uw/U
def solve(M,CT,hel):
    U=M;us=np.linspace(U*(1.0002 if hel else .45),U*(1.8 if hel else .9998),240);v=[]
    for u in us:
        try:v.append(wake(M,CT,hel,u)[0])
        except Exception:v.append(np.nan)
    us=[u for u,x in zip(us,v) if x==x];v=[x for x in v if x==x]
    k=[i for i in range(len(v)-1) if v[i]*v[i+1]<=0];u1=brentq(lambda u:wake(M,CT,hel,u)[0],us[k[0]],us[k[0]+1])
    return u1/U,wake(M,CT,hel,u1)[1]
if __name__=='__main__':
    for M in [0.05,0.3,0.45,0.6]:
        print(M,'turbina CT .8724 (ud, uw)',np.round(solve(M,.8724,False),4),' helice CT 1',np.round(solve(M,1.0,True),4))
    print('incompresible: turbina',(1+np.sqrt(1-.8724))/2,np.sqrt(1-.8724),' helice',(1+np.sqrt(2))/2)

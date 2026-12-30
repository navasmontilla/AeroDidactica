# AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
# SPDX-License-Identifier: GPL-3.0-only
"""Referencia independiente del disco actuador potencial 2D (franja de anchura D = 1, carga uniforme).
Formulacion distinta de la de la herramienta: las laminas se describen por su ordenada y(x) en estaciones x
fijas (no por longitud de arco), la intensidad es constante por tramo y el caudal por el disco se obtiene de la
funcion de corriente analitica de los tramos (psi en las dos puntas), no por cuadratura de u.
uso: python3 ref_vortex.py  -> imprime u_disco/U frente a la teoria 1D y guarda ref_vortex.json"""
import numpy as np, json, sys
U=1.0
def seg_uv(px,py,ax,ay,bx,by,g):
    dx,dy=bx-ax,by-ay;L=np.hypot(dx,dy);tx,ty=dx/L,dy/L
    rx,ry=px[...,None]-ax,py[...,None]-ay;xi=rx*tx+ry*ty;et=-rx*ty+ry*tx;e2=et*et
    with np.errstate(divide='ignore',invalid='ignore'):
        vt=np.where(np.abs(et)<1e-13*L,0.0,-g/(2*np.pi)*(np.arctan((L-xi)/et)+np.arctan(xi/et)))
    vn=g/(4*np.pi)*np.log((xi*xi+e2+1e-300)/((L-xi)**2+e2+1e-300))
    return (vt*tx-vn*ty),(vt*ty+vn*tx)
def seg_psi(px,py,ax,ay,bx,by,g):
    dx,dy=bx-ax,by-ay;L=np.hypot(dx,dy);tx,ty=dx/L,dy/L
    rx,ry=px[...,None]-ax,py[...,None]-ay;xi=rx*tx+ry*ty;et=-rx*ty+ry*tx
    def I(s):
        d=s-xi
        with np.errstate(divide='ignore',invalid='ignore'):
            at=np.where(np.abs(et)<1e-300,0.0,2*et*np.arctan(d/et))
        return d*np.log(d*d+et*et+1e-300)-2*d+at
    return -g/(4*np.pi)*(I(L)-I(0.0))
def solve(J,nx=260,x1=2000.0,dx0=0.002,om=0.6,tol=1e-11):
    # estaciones x: geometricas desde la punta hasta x1
    r=(x1/dx0)**(1/(nx-1));xs=np.concatenate([[0.0],dx0*r**np.arange(nx)])
    uw=np.sqrt(U*U+2*J);yu=np.full(xs.size,0.5);g=np.full(xs.size-1,uw-U)
    for it in range(2000):
        # laminas: superior (yu, +g) e inferior (-yu, -g), mas colas rectas hasta 1e5
        AX=np.concatenate([xs[:-1],xs[:-1],[xs[-1],xs[-1]]]);AY=np.concatenate([yu[:-1],-yu[:-1],[yu[-1],-yu[-1]]])
        BX=np.concatenate([xs[1:],xs[1:],[xs[-1]+1e5,xs[-1]+1e5]]);BY=np.concatenate([yu[1:],-yu[1:],[yu[-1],-yu[-1]]])
        G=np.concatenate([g,-g,[g[-1],-g[-1]]])
        mx=(xs[:-1]+xs[1:])/2;my=(yu[:-1]+yu[1:])/2
        uu,vv=seg_uv(mx,my,AX,AY,BX,BY,G)
        n=xs.size-1;idx=np.arange(n);uu[idx,idx]=0;vv[idx,idx]=0   # el propio tramo no induce en su punto medio
        u=U+uu.sum(1);v=vv.sum(1);q=np.hypot(u,v)
        slope=v/u;yn=np.concatenate([[0.5],0.5+np.cumsum(slope*np.diff(xs))]);gn=J/q
        res=max(np.abs(yn-yu).max(),np.abs(gn-g).max()/max(abs(g).max(),1e-12))
        yu=yu+om*(yn-yu);g=g+om*(gn-g)
        if res<tol:break
    # caudal por el disco con la funcion de corriente en las dos puntas (justo dentro del disco)
    e=1e-9;P=np.array([[0.0,0.5-e],[0.0,-0.5+e]])
    AX=np.concatenate([xs[:-1],xs[:-1],[xs[-1],xs[-1]]]);AY=np.concatenate([yu[:-1],-yu[:-1],[yu[-1],-yu[-1]]])
    BX=np.concatenate([xs[1:],xs[1:],[xs[-1]+1e5,xs[-1]+1e5]]);BY=np.concatenate([yu[1:],-yu[1:],[yu[-1],-yu[-1]]])
    G=np.concatenate([g,-g,[g[-1],-g[-1]]])
    ps=U*P[:,1]+seg_psi(P[:,0],P[:,1],AX,AY,BX,BY,G).sum(1)
    Q=ps[0]-ps[1]
    return dict(it=it,res=float(res),Q=float(Q),ud=float(Q/U),yend=float(yu[-1]),x=xs[::10].tolist(),y=yu[::10].tolist())
if __name__=='__main__':
    out=[]
    for mode,cts in [('t',[0.2,0.6,0.8,0.8889,0.95]),('h',[0.5,1,2])]:
        for ct in cts:
            J=(1 if mode=='h' else -1)*ct*0.5*U*U;row={'dm':mode,'ct':ct}
            a=(np.sqrt(1+ct)-1)/2 if mode=='h' else (1-np.sqrt(1-ct))/2;th=1+a if mode=='h' else 1-a
            for nx in [130,260,520]:
                r=solve(J,nx=nx);row[f'ud_{nx}']=r['ud'];row[f'it_{nx}']=r['it']
            ud=row['ud_520'];ex=ud+(ud-row['ud_260'])/(2**1-1)  # Richardson suponiendo primer orden en el paso relativo
            row.update(teoria=th,rich=ex)
            print(mode,ct,' '.join('%.6f'%row[f'ud_{n}'] for n in [130,260,520]),'rich %.6f'%ex,'teoria %.6f'%th,'err rich %.1e'%(ex-th));sys.stdout.flush()
            out.append(row)
    json.dump(out,open('ref_vortex.json','w'),indent=1)

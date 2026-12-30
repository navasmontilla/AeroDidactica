// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// nucleo.c — nucleo de calculo de AeroDidactica en C, para compilar a WebAssembly (compila.sh).
// Traduce, sin cambiar el metodo numerico, los dos solvers iterativos escritos antes en JavaScript:
//   · Euler compresible: volumenes finitos, MUSCL con van Albada en variables primitivas, flujo HLL y Runge-Kutta de dos pasos
//     con paso de tiempo local. Con el disco actuador, flujo HLLC con correccion de bajo Mach e interfaz permeable.
//   · Navier-Stokes incompresible: proyeccion con BDF2, conveccion 90 % central-10 % upwind diferida y Poisson por gradiente conjugado.
// La idea de pasar el solver a C por filas (una matriz por variable, para que el compilador vectorice) viene del nucleo del tunel
// supersonico de VirtualLab. Malla en O: i alrededor del cuerpo (periodica), j hacia fuera. Doble precision.
typedef double T;
#define GM 1.4
#define MX 106000
#define MI 1032
#define R restrict
#ifdef __wasm__
#define EXP(n) __attribute__((export_name(#n))) n
#else
#define EXP(n) n
#endif
static inline T rq(T x){return __builtin_sqrt(x);}
static inline T ab(T x){return x<0?-x:x;}
#define mn(a,b) ((a)<(b)?(a):(b))
#define mx(a,b) ((a)>(b)?(a):(b))
#define VEC _Pragma("clang loop vectorize(enable) interleave(enable)")

// ============================================================ Euler
static T X[MX],Y[MX],QE[4*MX];                                  // nodos (ni x (nj+1)) y estado conservativo intercalado, para el intercambio
static T W[4][MX],Q[4][MX],Q1[4][MX],D[4][MX],LM[MX],SL_[MX];   // primitivas, conservativas, residuo, radio espectral, suma de areas
static T Sx[2][MX],Sy[2][MX],Fx[4][MI],Lf[4][MI],Rt[4][MI];
static int ni,nj,S,nd;static T ui,vi,J0,dk[4];                  // dk: empuje, potencia, area y caudal del disco
static int dU[MI],dD[MI];static T dA[MI],dSu[MI],dSd[MI],dW[MI],dM[MI];
#define E(i,j) ((j)*S+(i)+2)
T*EXP(ptr)(int k){switch(k){case 0:return X;case 1:return Y;case 2:return QE;case 3:return dA;case 4:return dSu;case 5:return dSd;case 6:return dW;case 7:return dk;case 8:return dM;}return 0;}
int*EXP(ptri)(int k){return k?dD:dU;}
int EXP(eu_malla)(int a,int b,int d){ni=a;nj=b;nd=d;S=ni+4;if((long)S*(nj+1)>MX)return 1;
  for(int j=0;j<=nj;j++)for(int i=0;i<ni;i++){int k=i+1<ni?i+1:0,o=E(i,j);
    if(j<nj){T ex=X[(j+1)*ni+i]-X[j*ni+i],ey=Y[(j+1)*ni+i]-Y[j*ni+i];Sx[0][o]=-ey;Sy[0][o]=ex;if(!i){Sx[0][o+ni]=-ey;Sy[0][o+ni]=ex;}}
    T fx=X[j*ni+k]-X[j*ni+i],fy=Y[j*ni+k]-Y[j*ni+i];Sx[1][o]=fy;Sy[1][o]=-fx;}
  #define LN(q,o) rq(Sx[q][o]*Sx[q][o]+Sy[q][o]*Sy[q][o])
  for(int j=0;j<nj;j++)for(int i=0;i<ni;i++){int o=E(i,j);SL_[o]=LN(0,o)+LN(0,o+1)+LN(1,o)+LN(1,o+S);}
  return 0;}
void EXP(eu_corriente)(T a,T b,T J){ui=a;vi=b;J0=J;}
static inline T va(T a,T b){T p=a*b;return p>0?p*(a+b)/(a*a+b*b+1e-300):0;}
static void prim(T (*R q)[MX]){for(int j=0;j<nj;j++){int o=E(0,j);const T*R a=q[0]+o,*R b=q[1]+o,*R c=q[2]+o,*R d=q[3]+o;T*R r=W[0]+o,*R u=W[1]+o,*R v=W[2]+o,*R p=W[3]+o;
    VEC for(int i=0;i<ni;i++){T e=mx(a[i],.05),z=1/e,x=b[i]*z,y=c[i]*z,t=(GM-1)*(d[i]-.5*e*(x*x+y*y));r[i]=e;u[i]=x;v[i]=y;p[i]=mx(t,.02);}
    for(int k=0;k<4;k++){T*w=W[k]+o;w[-2]=w[ni-2];w[-1]=w[ni-1];w[ni]=w[0];w[ni+1]=w[1];}}}
// flujo HLL (Harten, Lax y van Leer) en una tira de n caras
static void hll(int n,const T*R nx_,const T*R ny_){
  const T*R l0=Lf[0],*R l1=Lf[1],*R l2=Lf[2],*R l3=Lf[3],*R r0=Rt[0],*R r1=Rt[1],*R r2=Rt[2],*R r3=Rt[3];T*R f0=Fx[0],*R f1=Fx[1],*R f2=Fx[2],*R f3=Fx[3];
  VEC for(int i=0;i<n;i++){T sx=nx_[i],sy=ny_[i],s=rq(sx*sx+sy*sy),x=sx/s,y=sy/s,
      dl=l0[i],ul=l1[i],vl=l2[i],pl=l3[i],nl=ul*x+vl*y,el=pl/(GM-1)+.5*dl*(ul*ul+vl*vl),cl=rq(GM*pl/dl),
      dr=r0[i],ur=r1[i],vr=r2[i],pr=r3[i],nr=ur*x+vr*y,er=pr/(GM-1)+.5*dr*(ur*ur+vr*vr),cr=rq(GM*pr/dr);
    T a=mn(nl-cl,nr-cr),b=mx(nl+cl,nr+cr);a=mn(a,0);b=mx(b,0);T z=s/(b-a),fl=b*z,fr=-a*z,k=a*b*z,ml=dl*nl,mr=dr*nr;
    f0[i]=fl*ml+fr*mr+k*(dr-dl);
    f1[i]=fl*(ml*ul+pl*x)+fr*(mr*ur+pr*x)+k*(dr*ur-dl*ul);
    f2[i]=fl*(ml*vl+pl*y)+fr*(mr*vr+pr*y)+k*(dr*vr-dl*vl);
    f3[i]=fl*(el+pl)*nl+fr*(er+pr)*nr+k*(er-el);}}
// flujo HLLC (Toro) con el salto de velocidad reducido por el Mach local (Thornber et al., 2008): solo con el disco actuador
static void hllc(int n,const T*R nx_,const T*R ny_){
  T*R l0=Lf[0],*R l1=Lf[1],*R l2=Lf[2],*R l3=Lf[3],*R r0=Rt[0],*R r1=Rt[1],*R r2=Rt[2],*R r3=Rt[3],*R f0=Fx[0],*R f1=Fx[1],*R f2=Fx[2],*R f3=Fx[3];
  VEC for(int i=0;i<n;i++){T sx=nx_[i],sy=ny_[i],s=rq(sx*sx+sy*sy),x=sx/s,y=sy/s,rl=l0[i],pl=l3[i],rr=r0[i],pr=r3[i],
      c2l=GM*pl/rl,c2r=GM*pr/rr,m2=mx((l1[i]*l1[i]+l2[i]*l2[i])/c2l,(r1[i]*r1[i]+r2[i]*r2[i])/c2r),z=mn(1,rq(m2)),
      mu=.5*(l1[i]+r1[i]),du=.5*z*(l1[i]-r1[i]),mv=.5*(l2[i]+r2[i]),dv=.5*z*(l2[i]-r2[i]),
      a1=mu+du,b1=mv+dv,a2=mu-du,b2=mv-dv,cl=rq(c2l),cr=rq(c2r),
      ul=a1*x+b1*y,tl=b1*x-a1*y,El=pl/(GM-1)+.5*rl*(a1*a1+b1*b1),ur=a2*x+b2*y,tr=b2*x-a2*y,Er=pr/(GM-1)+.5*rr*(a2*a2+b2*b2),
      SL=mn(ul-cl,ur-cr),SR=mx(ul+cl,ur+cr),dl=rl*(SL-ul),dr=rr*(SR-ur),Ss=(pr-pl+dl*ul-dr*ur)/(dl-dr);
    int k=SL>=0||(SR>0&&Ss>=0);T r=k?rl:rr,p=k?pl:pr,u=k?ul:ur,t=k?tl:tr,En=k?El:Er,Sk=k?SL:SR,dq=k?dl:dr,
      m0=r*u,w=1/(Sk-Ss),rs=dq*w,es=rs*(En/r+(Ss-u)*(Ss+p/dq)),on=k?mn(SL,0):mx(SR,0),
      g0=m0+on*(rs-r),g1=m0*u+p+on*(rs*Ss-m0),g2=m0*t+on*(rs*t-r*t),g3=(En+p)*u+on*(es-En);
    f0[i]=s*g0;f1[i]=s*(g1*x-g2*y);f2[i]=s*(g1*y+g2*x);f3[i]=s*g3;}}
// estado de aguas abajo del disco llevado a aguas arriba con las condiciones de salto del disco ideal
static void lleva(int c,T J,T*R o){T r=W[0][c],u=W[1][c],v=W[2][c],p=W[3][c],M2=u*u*r/(GM*p),Dp=J/(1-mn(.8,M2)),ps=mx(.1*p,p-Dp),z=ps/p,   // la presion llevada aguas arriba no puede ser negativa
  // z^(1/1.4) por Newton: y^7 = z^5
  y=1+(z-1)/GM;T z5=z*z*z*z*z;for(int q=0;q<30;q++){T y2=y*y,y6=y2*y2*y2,h=(y6*y-z5)/(7*y6);y-=h;if(ab(h)<1e-16)break;}
  T rs=r*y;o[0]=rs;o[1]=u*r/rs;o[2]=v;o[3]=ps;}
static void resE(int espec){void(*fl)(int,const T*,const T*)=nd?hllc:hll;
  for(int q=0;q<4;q++)for(int j=0;j<nj;j++){T*R d=D[q]+E(0,j);for(int i=0;i<ni;i++)d[i]=0;}
  if(espec)for(int j=0;j<nj;j++){int o=E(0,j);T*R lm=LM+o;const T*R r=W[0]+o,*R u=W[1]+o,*R v=W[2]+o,*R p=W[3]+o,*R a=Sx[0]+o,*R b=Sy[0]+o,*R c=Sx[1]+o,*R d=Sy[1]+o,*R e=Sx[1]+o+S,*R f=Sy[1]+o+S,*R sl=SL_+o;
    VEC for(int i=0;i<ni;i++)lm[i]=ab(u[i]*a[i]+v[i]*b[i])+ab(u[i]*a[i+1]+v[i]*b[i+1])+ab(u[i]*c[i]+v[i]*d[i])+ab(u[i]*e[i]+v[i]*f[i])+rq(GM*p[i]/r[i])*sl[i];}
  for(int j=0;j<nj;j++){int o=E(0,j);                             // caras i
    for(int q=0;q<4;q++){const T*R w=W[q]+o;T*R l=Lf[q],*R r=Rt[q];VEC for(int i=0;i<ni;i++){T a=w[i-2],b=w[i-1],c=w[i],d=w[i+1],e=c-b;l[i]=b+.5*va(b-a,e);r[i]=c-.5*va(d-c,e);}}
    fl(ni,Sx[0]+o,Sy[0]+o);
    for(int q=0;q<4;q++){T*R d=D[q]+o;T*R f=Fx[q];f[ni]=f[0];VEC for(int i=0;i<ni;i++)d[i]+=f[i+1]-f[i];}}
  for(int j=1;j<nj;j++){int o=E(0,j);                             // caras j interiores
    for(int q=0;q<4;q++){const T*R wb=W[q]+o-S,*R wa=j>1?wb-S:wb,*R wc=W[q]+o,*R wd=j<nj-1?wc+S:wc;T*R l=Lf[q],*R r=Rt[q];
      VEC for(int i=0;i<ni;i++){T a=wa[i],b=wb[i],c=wc[i],d=wd[i],e=c-b;l[i]=b+.5*va(b-a,e);r[i]=c-.5*va(d-c,e);}}
    fl(ni,Sx[1]+o,Sy[1]+o);
    for(int q=0;q<4;q++){const T*R f=Fx[q];T*R d=D[q]+o-S,*R e=D[q]+o;VEC for(int i=0;i<ni;i++)d[i]+=f[i];VEC for(int i=0;i<ni;i++)e[i]-=f[i];}}
  if(nd){dk[0]=dk[1]=dk[2]=dk[3]=0;static T sx[MI],sy[MI];
    for(int k=0;k<nd;k++){int a=E(dU[k],0),b=E(dD[k],0);T J=J0*dW[k],B0[4],B1[4];lleva(b,J,B0);lleva(b+S,J,B1);
      for(int q=0;q<4;q++){T A0=W[q][a],A1=W[q][a+S],d=B0[q]-A0;Lf[q][k]=A0+.5*va(A0-A1,d);Rt[q][k]=B0[q]-.5*va(B1[q]-B0[q],d);}sx[k]=dA[k];sy[k]=0;}
    hllc(nd,sx,sy);
    for(int k=0;k<nd;k++){int a=E(dU[k],0),b=E(dD[k],0);T J=J0*dW[k],un=Fx[0][k]/(dA[k]*.5*(Lf[0][k]+Rt[0][k]));
      for(int q=0;q<4;q++){D[q][a]+=Fx[q][k];D[q][b]-=Fx[q][k];}D[1][b]-=J*dA[k];D[3][b]-=J*dA[k]*un;
      D[2][a]-=W[3][a]*dSu[k];D[2][b]-=W[3][b]*dSd[k];dM[k]=Fx[0][k];dk[0]+=J*dA[k];dk[1]+=J*dA[k]*un;dk[2]+=dA[k];dk[3]+=un*dA[k];}}
  else for(int i=0;i<ni;i++){int c=E(i,0);T p=W[3][c];D[1][c]-=p*Sx[1][c];D[2][c]-=p*Sy[1][c];}
  for(int i=0;i<ni;i++){int c=E(i,nj-1),f=c+S;                    // contorno exterior caracteristico
    T sx=Sx[1][f],sy=Sy[1][f],s=rq(sx*sx+sy*sy),x=sx/s,y=sy/s,r=W[0][c],u=W[1][c],v=W[2][c],p=W[3][c],ci=rq(GM*p/r),qi=u*x+v*y,qo=ui*x+vi*y,B[4]={1,ui,vi,1/GM};
    if(qi>0){B[0]=r;B[1]=u;B[2]=v;B[3]=p;}
    if(ab(qi)<ci){T rp=qi+2*ci/(GM-1),rm=qo-2/(GM-1),qb=(rp+rm)/2,cb=(GM-1)*(rp-rm)/4,qt;
      if(qb>0){T z=cb/ci,z2=z*z;B[0]=r*z2*z2*z;B[1]=u;B[2]=v;qt=qi;}else{T z2=cb*cb;B[0]=z2*z2*cb;B[1]=ui;B[2]=vi;qt=qo;}  // rho = rho_t (c/c_t)^5, isentropico
      B[1]+=(qb-qt)*x;B[2]+=(qb-qt)*y;B[3]=B[0]*cb*cb/GM;}
    for(int q=0;q<4;q++)Lf[q][i]=Rt[q][i]=B[q];}
  {int o=E(0,nj-1);hll(ni,Sx[1]+o+S,Sy[1]+o+S);for(int q=0;q<4;q++){T*R d=D[q]+o;const T*R f=Fx[q];VEC for(int i=0;i<ni;i++)d[i]+=f[i];}}}
static T res_;T EXP(eu_residuo)(void){return res_;}
void EXP(eu_lee)(void){for(int j=0;j<nj;j++)for(int i=0;i<ni;i++){int o=E(i,j),c=4*(j*ni+i);for(int q=0;q<4;q++)Q[q][o]=QE[c+q];}}
void EXP(eu_escribe)(void){for(int j=0;j<nj;j++)for(int i=0;i<ni;i++){int o=E(i,j),c=4*(j*ni+i);for(int q=0;q<4;q++)QE[c+q]=Q[q][o];}}
void EXP(eu_pasos)(int n,T cfl){for(int s=0;s<n;s++){prim(Q);resE(1);
    for(int q=0;q<4;q++)for(int j=0;j<nj;j++){int o=E(0,j);const T*R a=Q[q]+o,*R d=D[q]+o,*R lm=LM+o;T*R b=Q1[q]+o;VEC for(int i=0;i<ni;i++)b[i]=a[i]-cfl/lm[i]*d[i];}
    prim(Q1);resE(0);T z=0;
    for(int q=0;q<4;q++)for(int j=0;j<nj;j++){int o=E(0,j);T*R a=Q[q]+o;const T*R d=D[q]+o,*R lm=LM+o,*R b=Q1[q]+o;
      if(q==0&&s==n-1)for(int i=0;i<ni;i++){T w=.5*(a[i]+b[i]-cfl/lm[i]*d[i]);z+=ab(w-a[i]);a[i]=w;}
      else VEC for(int i=0;i<ni;i++)a[i]=.5*(a[i]+b[i]-cfl/lm[i]*d[i]);}
    if(s==n-1)res_=z/(ni*nj);}}

// ============================================================ Navier-Stokes incompresible
#define NX_ 26000
// caras i (entre i-1 e i) y caras j (entre j-1 y j): normal, vector entre centros, coeficiente ortogonal, parte tangencial y caudal
enum{SX,SY,DX,DY,G_,TX,TY,FL,NF};
static T If[NF][NX_],Jf[NF][NX_],Vo[NX_],u[NX_],v[NX_],p[NX_],un[NX_],vn[NX_],us[NX_],vs[NX_];
static T Px[NX_],Py[NX_],Ux[NX_],Uy[NX_],Vx[NX_],Vy[NX_],Di[NX_],bu[NX_],bv[NX_],aL[NX_],aR[NX_],aB[NX_],aT[NX_],ci_[2][NX_],cj_[2][NX_];
static T Dp[NX_],iv[NX_],cp[NX_],x_[NX_],r_[NX_],z_[NX_],d_[NX_],q_[NX_];
static T wa_[12][MI],fa_[12][MI],gw[MI],gf[MI];static int mi,mj,P;     // pared: sx sy g ex ey kap dn ds arista uw vw; exterior: sx sy g salida FU FV
#define N_(i,j) ((j)*P+(i)+1)
T*EXP(ns_ptr)(int k){if(k<8)return If[k];if(k<16)return Jf[k-8];switch(k){case 16:return Vo;case 17:return u;case 18:return v;case 19:return p;case 20:return un;case 21:return vn;}
  if(k<44)return wa_[k-32];return fa_[k-44];}
int EXP(ns_malla)(int a,int b){mi=a;mj=b;P=mi+2;if(P*(mj+1)>NX_)return 1;return 0;}
static void halo(T*R a){for(int j=0;j<mj;j++){T*b=a+N_(0,j);b[-1]=b[mi-1];b[mi]=b[0];}}
// matriz de Poisson y factorizacion por lineas radiales
void EXP(ns_matriz)(void){for(int k=0;k<NF;k++)halo(If[k]);for(int i=0;i<mi;i++)for(int k=0;k<NF;k++)Jf[k][N_(i,0)]=Jf[k][N_(i,mj)]=0;
  for(int j=0;j<mj;j++)for(int i=0;i<mi;i++){int c=N_(i,j);T g=If[G_][c]+If[G_][c+1]+Jf[G_][c]+Jf[G_][c+P];if(j==mj-1&&fa_[3][i]>0)g+=fa_[2][i];Dp[c]=g;
    T b=Jf[G_][c];iv[c]=1/(g+(j?b*cp[c-P]:0));cp[c]=-Jf[G_][c+P]*iv[c];}}
static void grad(const T*R a,const T*R wl,const T*R fr,T*R gx,T*R gy){for(int j=0;j<mj;j++){int o=N_(0,j);
    const T*R sx=If[SX]+o,*R sy=If[SY]+o,*R tx=Jf[SX]+o,*R ty=Jf[SY]+o,*R ux=Jf[SX]+o+P,*R uy=Jf[SY]+o+P,*R b=a+o,*R lo=j?b-P:b,*R hi=j<mj-1?b+P:b,*R V=Vo+o;T*R p1=gx+o,*R p2=gy+o;
    VEC for(int i=0;i<mi;i++){T l=.5*(b[i-1]+b[i]),r=.5*(b[i]+b[i+1]),d=.5*(lo[i]+b[i]),t=.5*(b[i]+hi[i]);
      p1[i]=r*sx[i+1]-l*sx[i]+t*ux[i]-d*tx[i];p2[i]=r*sy[i+1]-l*sy[i]+t*uy[i]-d*ty[i];}
    if(!j)for(int i=0;i<mi;i++){p1[i]-=wl[i]*wa_[0][i];p2[i]-=wl[i]*wa_[1][i];}
    if(j==mj-1)for(int i=0;i<mi;i++){p1[i]+=fr[i]*fa_[0][i];p2[i]+=fr[i]*fa_[1][i];}
    VEC for(int i=0;i<mi;i++){p1[i]/=V[i];p2[i]/=V[i];}}}
static T dut(int i){if(wa_[8][i]>0)return 0;int a=(i+1)%mi,b=(i+mi-1)%mi,ca=N_(a,0),cb=N_(b,0);return(u[ca]*wa_[3][a]+v[ca]*wa_[4][a]-u[cb]*wa_[3][b]-v[cb]*wa_[4][b])/wa_[7][i];}
static T dot(const T*R a,const T*R b){T s=0;for(int j=0;j<mj;j++){const T*R x=a+N_(0,j),*R y=b+N_(0,j);VEC for(int i=0;i<mi;i++)s+=x[i]*y[i];}return s;}
static void pre(void){for(int j=0;j<mj;j++){int o=N_(0,j);const T*R r=r_+o,*R g=Jf[G_]+o,*R k=iv+o;T*R z=z_+o;const T*R w=j?z_+o-P:r_+o;VEC for(int i=0;i<mi;i++)z[i]=(r[i]+g[i]*w[i])*k[i];}
  for(int j=mj-2;j>=0;j--){int o=N_(0,j);T*R z=z_+o;const T*R w=z_+o+P,*R k=cp+o;VEC for(int i=0;i<mi;i++)z[i]-=k[i]*w[i];}}
static int itp;int EXP(ns_iter)(void){return itp;}
static void poisson(void){for(int k=0;k<P*mj;k++)x_[k]=0;pre();for(int k=0;k<P*mj;k++)d_[k]=z_[k];T rz=dot(r_,z_),r0=dot(r_,r_);itp=0;
  for(int it=0;it<60&&rz>0;it++){itp++;halo(d_);
    for(int j=0;j<mj;j++){int o=N_(0,j);const T*R d=d_+o,*R lo=j?d-P:d,*R hi=j<mj-1?d+P:d,*R gi=If[G_]+o,*R gb=Jf[G_]+o,*R gt=Jf[G_]+o+P,*R D0=Dp+o;T*R q=q_+o;
      VEC for(int i=0;i<mi;i++)q[i]=D0[i]*d[i]-gi[i]*d[i-1]-gi[i+1]*d[i+1]-gb[i]*lo[i]-gt[i]*hi[i];}
    T a=rz/dot(d_,q_);for(int k=0;k<P*mj;k++){x_[k]+=a*d_[k];r_[k]-=a*q_[k];}
    if(dot(r_,r_)<1e-4*r0)break;
    pre();T nz=dot(r_,z_),be=nz/rz;rz=nz;for(int k=0;k<P*mj;k++)d_[k]=z_[k]+be*d_[k];}
  halo(x_);}
// un paso de tiempo. desl: pared con deslizamiento. Deja en u, v, p, un, vn el estado nuevo y en F los caudales corregidos
void EXP(ns_paso)(T dt,T nu,T U2,int desl){const T tau=2*dt/3;const T*FU=fa_[4],*FV=fa_[5],*sal=fa_[3];
  halo(u);halo(v);halo(p);
  for(int i=0;i<mi;i++){int c=N_(i,0),f=N_(i,mj-1);gw[i]=p[c];gf[i]=sal[i]>0?.5*(U2-FU[i]*FU[i]-FV[i]*FV[i]):p[f];}
  grad(p,gw,gf,Px,Py);
  static T s1[MI],s2[MI];for(int i=0;i<mi;i++){int c=N_(i,0);if(desl){T e=wa_[5][i]*wa_[6][i],s=(u[c]*wa_[3][i]+v[c]*wa_[4][i])/(1+mx(e,-.5));s1[i]=s*wa_[3][i];s2[i]=s*wa_[4][i];}else{s1[i]=wa_[9][i];s2[i]=wa_[10][i];}}
  for(int i=0;i<mi;i++)gf[i]=sal[i]>0?u[N_(i,mj-1)]:FU[i];grad(u,s1,gf,Ux,Uy);
  for(int i=0;i<mi;i++)gf[i]=sal[i]>0?v[N_(i,mj-1)]:FV[i];grad(v,s2,gf,Vx,Vy);
  halo(Px);halo(Py);halo(Ux);halo(Uy);halo(Vx);halo(Vy);
  // correcciones diferidas de conveccion y difusion cruzada, por cara (a: lado anterior, b: lado posterior)
  for(int e=0;e<2;e++)for(int j=e;j<mj;j++){int o=N_(0,j),h=e?P:1;T(*K)[NX_]=e?Jf:If;const T*R F=K[FL]+o,*R dx=K[DX]+o,*R dy=K[DY]+o,*R tx=K[TX]+o,*R ty=K[TY]+o;
    for(int w=0;w<2;w++){const T*R gx=(w?Vx:Ux)+o,*R gy=(w?Vy:Uy)+o,*R hx=gx-h,*R hy=gy-h;T*R c=(e?cj_[w]:ci_[w])+o;
      VEC for(int i=0;i<mi;i++){T q=F[i],k=q>0?.45*q:-.45*q,X1=q>0?hx[i]:gx[i],Y1=q>0?hy[i]:gy[i];c[i]=k*(X1*dx[i]+Y1*dy[i])-.5*nu*(tx[i]*(gx[i]+hx[i])+ty[i]*(gy[i]+hy[i]));}}}
  for(int w=0;w<2;w++){halo(ci_[w]);for(int i=0;i<mi;i++)cj_[w][N_(i,0)]=cj_[w][N_(i,mj)]=0;}
  halo(If[FL]);for(int i=0;i<mi;i++)Jf[FL][N_(i,0)]=Jf[FL][N_(i,mj)]=0;
  for(int j=0;j<mj;j++){int o=N_(0,j);const T*R fi=If[FL]+o,*R fj=Jf[FL]+o,*R ft=Jf[FL]+o+P,*R gi=If[G_]+o,*R gb=Jf[G_]+o,*R gt=Jf[G_]+o+P,*R V=Vo+o;
    VEC for(int i=0;i<mi;i++){int c=o+i;T m=V[i]/dt,l=nu*gi[i],r=nu*gi[i+1],b=nu*gb[i],t=nu*gt[i];
      Di[c]=1.5*m+l+mx(-fi[i],0)+r+mx(fi[i+1],0)+b+mx(-fj[i],0)+t+mx(ft[i],0);
      aL[c]=l+mx(fi[i],0);aR[c]=r+mx(-fi[i+1],0);aB[c]=b+mx(fj[i],0);aT[c]=t+mx(-ft[i],0);
      bu[c]=m*(2*u[c]-.5*un[c])-V[i]*Px[c]+ci_[0][c]-ci_[0][c+1]+cj_[0][c]-cj_[0][c+P];
      bv[c]=m*(2*v[c]-.5*vn[c])-V[i]*Py[c]+ci_[1][c]-ci_[1][c+1]+cj_[1][c]-cj_[1][c+P];}}
  for(int i=0;i<mi;i++){int c=N_(i,0);T sx=wa_[0][i],sy=wa_[1][i],ex=wa_[3][i],ey=wa_[4][i];
    if(!desl){T d=nu*wa_[2][i];Di[c]+=d;bu[c]+=d*wa_[9][i];bv[c]+=d*wa_[10][i];}
    else{T L=rq(sx*sx+sy*sy),ut=u[c]*ex+v[c]*ey,k=nu*L*wa_[5][i]/(1+mx(wa_[5][i]*wa_[6][i],-.5)),tn=nu*dut(i);
      if(k>0){Di[c]+=k;bu[c]+=k*(u[c]-ut*ex);bv[c]+=k*(v[c]-ut*ey);}else{bu[c]-=k*ut*ex;bv[c]-=k*ut*ey;}bu[c]+=tn*sx;bv[c]+=tn*sy;}
    c=N_(i,mj-1);T q=fa_[0][i]*FU[i]+fa_[1][i]*FV[i];
    // salida: el caudal es el del paso anterior, ya proyectado, el mismo que cierra la masa de la celda (con el de la corriente
    // lejana quedaba una fuente ficticia (q - F) u que disparaba la velocidad en las ultimas capas). Si entra, se trata explicito
    if(sal[i]>0){T F=fa_[6][i];Di[c]+=mx(F,0);if(F<0){bu[c]-=F*u[c];bv[c]-=F*v[c];}}else{T d=nu*fa_[2][i];Di[c]+=d;bu[c]+=(d-q)*FU[i];bv[c]+=(d-q)*FV[i];}}
  for(int k=0;k<P*mj;k++){us[k]=u[k];vs[k]=v[k];Di[k]=1/Di[k];}
  static T cero[MI];
  for(int it=0;it<4;it++)for(int j=0;j<mj;j++){int o=N_(0,j);T*a=us+o,*b=vs+o;const T*al=j?a-P:cero,*bl=j?b-P:cero,*at=j<mj-1?a+P:cero,*bt=j<mj-1?b+P:cero;a[-1]=a[mi-1];b[-1]=b[mi-1];
    for(int i=0;i<mi;i++){int c=o+i;if(i==mi-1){a[mi]=a[0];b[mi]=b[0];}
      a[i]=(bu[c]+aL[c]*a[i-1]+aR[c]*a[i+1]+aB[c]*al[i]+aT[c]*at[i])*Di[c];b[i]=(bv[c]+aL[c]*b[i-1]+aR[c]*b[i+1]+aB[c]*bl[i]+aT[c]*bt[i])*Di[c];}}
  halo(us);halo(vs);
  for(int e=0;e<2;e++)for(int j=e;j<mj;j++){int o=N_(0,j),h=e?P:1;T(*K)[NX_]=e?Jf:If;T*R F=K[FL]+o;const T*R sx=K[SX]+o,*R sy=K[SY]+o,*R dx=K[DX]+o,*R dy=K[DY]+o,*R g=K[G_]+o,*R a=us+o,*R b=vs+o,*R pp=p+o,*R gx=Px+o,*R gy=Py+o;
    VEC for(int i=0;i<mi;i++)F[i]=.5*(sx[i]*(a[i-h]+a[i])+sy[i]*(b[i-h]+b[i]))-tau*g[i]*(pp[i]-pp[i-h]-.5*(dx[i]*(gx[i-h]+gx[i])+dy[i]*(gy[i-h]+gy[i])));}
  halo(If[FL]);
  for(int j=0;j<mj;j++){int o=N_(0,j);const T*R fi=If[FL]+o,*R fj=Jf[FL]+o,*R ft=Jf[FL]+o+P;T*R r=r_+o;VEC for(int i=0;i<mi;i++)r[i]=fi[i]-fi[i+1]+fj[i]-ft[i];}
  for(int i=0;i<mi;i++){int c=N_(i,mj-1);T f=sal[i]>0?fa_[0][i]*us[c]+fa_[1][i]*vs[c]:fa_[0][i]*FU[i]+fa_[1][i]*FV[i];fa_[6][i]=f;r_[c]-=f;}
  poisson();
  for(int e=0;e<2;e++)for(int j=e;j<mj;j++){int o=N_(0,j),h=e?P:1;T*R F=(e?Jf:If)[FL]+o;const T*R g=(e?Jf:If)[G_]+o,*R x=x_+o;VEC for(int i=0;i<mi;i++)F[i]-=g[i]*(x[i]-x[i-h]);}
  for(int i=0;i<mi;i++)if(sal[i]>0)fa_[6][i]+=fa_[2][i]*x_[N_(i,mj-1)];
  for(int k=0;k<P*mj;k++){x_[k]/=tau;p[k]+=x_[k];}
  for(int i=0;i<mi;i++){gw[i]=x_[N_(i,0)];gf[i]=sal[i]>0?0:x_[N_(i,mj-1)];}grad(x_,gw,gf,Px,Py);
  for(int k=0;k<P*mj;k++){un[k]=u[k];vn[k]=v[k];u[k]=us[k]-tau*Px[k];v[k]=vs[k]-tau*Py[k];}}

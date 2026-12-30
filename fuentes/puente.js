// ---- Nucleo en C compilado a WebAssembly (fuentes/nucleo.c) ----------------------------------------------------
// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Los dos solvers iterativos, Navier-Stokes y Euler, estan escritos en C y compilados a WebAssembly; el metodo numerico es el de
// las funciones en JavaScript de esta pagina (stepJS, residual y stepEJS), que se conservan como referencia y como reserva si el
// navegador no admite WebAssembly. nucleo(e) envuelve las funciones exportadas; lo usan la pagina y el hilo de Euler.
const nucleoBin=b64=>Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
function nucleo(e){const F64=(q,n)=>new Float64Array(e.memory.buffer,q,n),I32=(q,n)=>new Int32Array(e.memory.buffer,q,n);let ni=0,nj=0,nd=0;
 return{e,
  // malla de Euler: nodos por filas (ni x (nj+1)) y, con el disco, las parejas de caras. Devuelve false si no cabe
  euMalla(m){ni=m.ni;nj=m.nj;const n=ni*(nj+1);F64(e.ptr(0),n).set(m.x);F64(e.ptr(1),n).set(m.y);const k=nd=m.d?m.d.u.length:0;
   if(k){I32(e.ptri(0),k).set(m.d.u);I32(e.ptri(1),k).set(m.d.d);['A','syu','syd','w'].forEach((t,q)=>F64(e.ptr(3+q),k).set(m.d[t]))}
   return e.eu_malla(ni,nj,k)==0},
  euQ(Q){F64(e.ptr(2),4*ni*nj).set(Q);e.eu_lee()},
  euLee(){e.eu_escribe();return F64(e.ptr(2),4*ni*nj).slice()},
  euDisco(){const a=F64(e.ptr(7),4);return{m:[...F64(e.ptr(8),nd)],T:a[0],P:a[1],A:a[2],Q:a[3]}},
  F64}}
let NC=null;try{NC=nucleo(new WebAssembly.Instance(new WebAssembly.Module(nucleoBin(NUCLEO)),{}).exports)}
// algunos navegadores antiguos solo compilan de forma asincrona: mientras tanto se calcula en JavaScript
catch(e){try{WebAssembly.instantiate(nucleoBin(NUCLEO),{}).then(r=>{NC=nucleo(r.instance.exports);stepF=true},()=>{})}catch(e2){}}
let NCm=null,NCq=null,meshV=0;                     // mallas ya cargadas en el nucleo (Euler y Navier-Stokes) y numero de la malla actual
const euGeo=()=>{const x=new F(ni*(nj+1)),y=new F(ni*(nj+1));for(let j=0;j<=nj;j++)for(let i=0;i<ni;i++){x[j*ni+i]=X[j][i];y[j*ni+i]=Y[j][i]}
 return{ni,nj,x,y,d:DSK?{u:DSK.map(k=>k.u),d:DSK.map(k=>k.d),A:DSK.map(k=>k.A),syu:DSK.map(k=>k.syu),syd:DSK.map(k=>k.syd),w:DSK.map(k=>k.w)}:null}};
const euIni=()=>{Q=new F(4*N);for(let c=0;c<N;c++)Q.set([1,U*Math.cos(al),U*Math.sin(al),1/GM/(GM-1)+.5*U*U],4*c);iter=0;Ma=new F(N);rho=new F(N)};
// n iteraciones de Euler en este mismo hilo
function stepE(n=1){if(!NC||window.SOLOJS){for(let k=0;k<n;k++)stepEJS();return 0}
 if(!Q)euIni();if(NCm!=meshV){if(!NC.euMalla(euGeo())){for(let k=0;k<n;k++)stepEJS();return 0}NCm=meshV}
 NC.e.eu_corriente(U*Math.cos(al),U*Math.sin(al),DSK?dpJ():0);NC.euQ(Q);NC.e.eu_pasos(n,.9);Q=NC.euLee();if(DSK)dskR=NC.euDisco();iter+=n;
 euCampo();return 0}
// un paso de Navier-Stokes en el nucleo: u, v, p y los del paso anterior entran y salen, de modo que la pagina puede cambiarlos
function step(){const O=omg();if(!NC||window.SOLOJS||(ni+2)*(nj+1)>26000)return stepJS();
 const e=NC.e,P=ni+2,A=(k,n)=>NC.F64(e.ns_ptr(k),n);
 if(NCq!=meshV+'|'+matV){e.ns_malla(ni,nj);const K=['sx','sy','dx','dy','g','tx','ty'],I=K.map((_,k)=>A(k,P*(nj+1))),J=K.map((_,k)=>A(8+k,P*(nj+1))),Vo=A(16,P*nj);
  let q=0;for(let j=0;j<nj;j++)for(let i=0;i<ni;i++){const c=j*P+i+1;Vo[c]=V[j*ni+i];const f=faces[q++];K.forEach((t,k)=>I[k][c]=f[t]);if(j){const h=faces[q++];K.forEach((t,k)=>J[k][c]=h[t])}}
  M.wall.forEach((f,i)=>['sx','sy','g','ex','ey','kap','dn','ds'].forEach((t,k)=>A(32+k,ni)[i]=f[t]));M.wall.forEach((f,i)=>A(40,ni)[i]=f.sharp?1:0);
  M.far.forEach((f,i)=>{A(44,ni)[i]=f.sx;A(45,ni)[i]=f.sy;A(46,ni)[i]=f.g;A(47,ni)[i]=far[i]?1:0});e.ns_matriz();NCq=meshV+'|'+matV;stepF=true}
 const dt=.01,ui=U*Math.cos(al),vi=U*Math.sin(al),FU=A(48,ni).fill(ui),FV=A(49,ni).fill(vi),wu=A(41,ni),wv_=A(42,ni);
 if(O&&gamFar)for(let i=0;i<ni;i++){const k=(i+1)%ni,x=(X[nj][i]+X[nj][k])/2,y=(Y[nj][i]+Y[nj][k])/2,q=gamFar/(2*Math.PI*(x*x+y*y));FU[i]+=q*y;FV[i]-=q*x}
 for(let i=0;i<ni;i++){wu[i]=O?wv(M.wall[i],0,O):0;wv_[i]=O?wv(M.wall[i],1,O):0}
 const L=[u,v,p,un,vn];L.forEach((a,k)=>{const b=A(17+k,P*nj);for(let j=0;j<nj;j++)b.set(a.subarray(j*ni,j*ni+ni),j*P+1)});
 if(stepF){const a=A(7,P*(nj+1)),b=A(15,P*(nj+1));let q=0;for(let j=0;j<nj;j++)for(let i=0;i<ni;i++){const c=j*P+i+1;a[c]=faces[q++].F;if(j)b[c]=faces[q++].F}M.far.forEach((f,i)=>A(50,ni)[i]=f.F);stepF=false}
 e.ns_paso(dt,nu,U*U,slip?1:0);
 [u,v,p,un,vn]=L.map((_,k)=>{const b=A(17+k,P*nj),a=new F(N);for(let j=0;j<nj;j++)a.set(b.subarray(j*P+1,j*P+1+ni),j*ni);return a});time+=dt;
 // caudales por las caras: los usa el trazador
 if(tracerOn()){const a=A(7,P*(nj+1)),b=A(15,P*(nj+1)),h=A(50,ni);let q=0;for(let j=0;j<nj;j++)for(let i=0;i<ni;i++){const c=j*P+i+1;faces[q++].F=a[c];if(j)faces[q++].F=b[c]}M.far.forEach((f,i)=>f.F=h[i])}
 nsFuerzas(O,dt);return dt}
let stepF=true,matV=0;

// ---- Euler en un hilo aparte -----------------------------------------------------------------------------------
// El hilo (Web Worker) guarda su copia del estado e itera sin parar mientras la pagina dibuja; cada pocas decenas de milisegundos
// envia el campo. En las mallas finas empieza por las mas gruesas que estan contenidas en ella (una de cada 2 o 4 lineas) y va
// afinando: el campo grueso ya convergido es un punto de partida mucho mejor que la corriente uniforme.
function hiloEuler(){let nc=null,G=null,Q=null,sec=[],k=0,hechas=0,cred=0,v=0,ms=1,act=false,dentro=false,C=null;
 // malla formada por una de cada f lineas, con las parejas del disco agrupadas
 const una=f=>{if(f==1)return G;const n=G.ni/f,m=G.nj/f,x=new Float64Array(n*(m+1)),y=x.slice();
  for(let j=0;j<=m;j++)for(let i=0;i<n;i++){x[j*n+i]=G.x[j*f*G.ni+i*f];y[j*n+i]=G.y[j*f*G.ni+i*f]}
  let d=null;if(G.d){const t=new Map();G.d.u.forEach((u,q)=>{const a=Math.floor(u/f),o=t.get(a)||{u:a,d:Math.floor(G.d.d[q]/f),A:0,syu:0,syd:0,w:0};o.A+=G.d.A[q];o.syu+=G.d.syu[q];o.syd+=G.d.syd[q];o.w+=G.d.w[q]*G.d.A[q];t.set(a,o)});
   const L=[...t.values()];d={};for(const c of['u','d','A','syu','syd'])d[c]=L.map(o=>o[c]);d.w=L.map(o=>o.A?o.w/o.A:0)}
  return{ni:n,nj:m,x,y,d}};
 const areas=g=>{const a=new Float64Array(g.ni*g.nj),{x,y}=g;for(let j=0;j<g.nj;j++)for(let i=0;i<g.ni;i++){const q=(i+1)%g.ni,A=j*g.ni+i,B=j*g.ni+q,D=A+g.ni,E=B+g.ni;a[j*g.ni+i]=Math.abs((x[E]-x[A])*(y[D]-y[B])-(x[D]-x[B])*(y[E]-y[A]))}return a};
 // de fina a gruesa, media ponderada con el area; de gruesa a fina, interpolacion bilineal en los indices
 const junta=(q,a,n,m,f)=>{const N=n/f,J=m/f,o=new Float64Array(4*N*J),s=new Float64Array(N*J);for(let j=0;j<m;j++)for(let i=0;i<n;i++){const c=j*n+i,b=Math.floor(j/f)*N+Math.floor(i/f);s[b]+=a[c];for(let t=0;t<4;t++)o[4*b+t]+=a[c]*q[4*c+t]}for(let b=0;b<N*J;b++)for(let t=0;t<4;t++)o[4*b+t]/=s[b];return o};
 const parte=(q,n,m)=>{const o=new Float64Array(16*n*m);for(let j=0;j<2*m;j++)for(let i=0;i<2*n;i++){const a=i>>1,b=j>>1,a2=(a+(i&1?1:-1)+n)%n,b2=Math.min(m-1,Math.max(0,b+(j&1?1:-1))),c=4*(j*2*n+i);
  for(let t=0;t<4;t++)o[c+t]=(9*q[4*(b*n+a)+t]+3*q[4*(b*n+a2)+t]+3*q[4*(b2*n+a)+t]+q[4*(b2*n+a2)+t])/16}return o};
 const entra=q=>{const g=una(sec[k].f);nc.euMalla(g);nc.e.eu_corriente(C.ui,C.vi,C.J);nc.euQ(q);hechas=0;ms=0};
 const turno=()=>{act=false;if(!dentro||cred<=0)return;const s=sec[k],T=performance.now();let n=0,b=1;
  do{nc.e.eu_pasos(b,.9);n+=b;hechas+=b;ms=(performance.now()-T)/n;b=Math.max(1,Math.min(60,Math.floor((28-(performance.now()-T))/Math.max(ms,.02))))}while(performance.now()-T<26&&n<400&&!(s.n&&hechas>=s.n));
  const r=nc.e.eu_residuo();let q=nc.euLee();const d=C.J!=0||G.d?nc.euDisco():null,g=[G.ni/s.f,G.nj/s.f];
  if(s.n&&hechas>=s.n&&k<sec.length-1){const m=g;k++;q=parte(q,m[0],m[1]);entra(q);let f=sec[k].f,a=m[0]*2,b2=m[1]*2;while(f>1){q=parte(q,a,b2);a*=2;b2*=2;f/=2}}
  else{let f=s.f,a=g[0],b2=g[1];while(f>1){q=parte(q,a,b2);a*=2;b2*=2;f/=2}}
  cred--;postMessage({v,Q:q,n,r,d,g,fin:s.f==1},[q.buffer]);sigue()};
 const canal=new MessageChannel();canal.port1.onmessage=turno;
 const sigue=()=>{if(!act&&dentro&&cred>0){act=true;canal.port2.postMessage(0)}};
 onmessage=async e=>{const m=e.data;try{
  if(m.wasm){nc=nucleo((await WebAssembly.instantiate(m.wasm,{})).instance.exports);postMessage({listo:true});return}
  if(m.mas){if(m.v==v){cred+=m.mas;sigue()}return}
  v=m.v;if(m.geo){G=m.geo;G.a=null}C=m;sec=[{f:1,n:0}];
  if(m.sec)for(let f=2;G.ni/f>=96&&G.nj%f==0&&f<=4;f*=2)sec.unshift({f,n:3000});
  if(sec.length>1)sec[0].n=6000;
  k=0;cred=2;let q=m.Q;if(sec[0].f>1){G.a=G.a||areas(G);q=junta(q,G.a,G.ni,G.nj,sec[0].f)}
  dentro=false;const w=v,pon=()=>{if(w!=v)return;if(nc){entra(q);dentro=true;sigue()}else setTimeout(pon,10)};pon()   // espera a que el nucleo este compilado
 }catch(x){postMessage({error:String(x)})}}}
let hE=null,hV=0,hSig='',hMalla=-1,hQ=null,hCola=[],hNiv=null,euRes=0;     // hE: null sin crear, false si no se puede
function hiloCrea(){try{hE=new Worker(URL.createObjectURL(new Blob([nucleo.toString()+'\n('+hiloEuler.toString()+')()'],{type:'text/javascript'})));
  hE.onerror=()=>{hE=false};hE.onmessage=e=>{const m=e.data;if(m.error)hE=false;else if(!m.listo&&m.v==hV)hCola.push(m)};
  hE.postMessage({wasm:nucleoBin(NUCLEO)})}catch(e){hE=false}}
// recoge lo que haya calculado el hilo. Devuelve cuantas iteraciones, 0 si aun no hay nada nuevo y -1 si no hay hilo.
// Si algo ha cambiado (malla, Mach, angulo, disco o el propio campo), se envia el estado actual y lo pendiente se descarta
function eulerHilo(){if(hE===null)hiloCrea();if(!hE||window.SOLOJS||window.SINHILO)return -1;
 if(!Q){euIni();euCampo()}
 const J=DSK?dpJ():0,sig=[meshV,U,al,J].join();
 if(sig!=hSig||Q!==hQ){hV++;hCola=[];hSig=sig;hQ=Q;hNiv=null;hE.postMessage({v:hV,geo:meshV!=hMalla?euGeo():null,Q,ui:U*Math.cos(al),vi:U*Math.sin(al),J,sec:+$('res').value>4});hMalla=meshV;return 0}
 if(!hCola.length)return 0;
 const L=hCola,r=L[L.length-1];hCola=[];let n=0;for(const m of L)if(m.fin)n+=m.n;
 iter+=L.reduce((t,m)=>t+m.n,0);Q=hQ=r.Q;if(DSK&&r.d)dskR=r.d;euRes=r.r;hNiv=r.fin?null:r.g;hE.postMessage({v:hV,mas:L.length});
 euCampo();return n}

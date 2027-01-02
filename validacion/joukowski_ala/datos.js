// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Extrae de la pagina real la solucion exacta de Joukowski, la del solver potencial en las cinco mallas y los resultados del
// ala finita. Uso: node datos.js aerodidactica.html ../../datos/joukowski.json ../../datos/ala.json
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const[H,OJ,OA]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const pg=await b.newPage();const er=[];pg.on('pageerror',e=>er.push(e.message));
 await pg.goto('file://'+path.resolve(H)+'#shape=jouk&solver=p&al=5&k=');await pg.waitForTimeout(600);
 const J=await pg.evaluate(()=>{paused=true;const o={exacta:[],solver:[]};
  for(const[h,k]of[[0,0],[0,.1],[.05,0],[.1,.1],[.15,.05],[.25,.25]])for(const a of[-4,0,5,10]){const g=jkShape(jkGeo(h,k)),A=a*Math.PI/180,f=1,q=[];
   for(let i=0;i<64;i++){const t=jkTh(g,(i+.5)/64),z=jkZe(g,t);q.push([t,z[0],z[1],jkV(g,t,A,f)])}
   const c=[];for(const[x,y]of[[2.2,.7],[-1.9,1.1],[.3,-1.8],[-.4,2.5]])c.push([x,y,...jkUV(g,x,y,A,f)]);
   o.exacta.push({h,k,a,R:g.R,be:g.be,c:g.c,le:g.le,tm:g.tm,cm:g.cm,cl:jkCl(g,A,f),Vte:Math.abs(jkV(g,-g.be,A,f)),pared:q,campo:c})}
  for(const[h,k,a]of[[.05,.05,5],[.1,0,5],[.1,.1,5],[.1,.1,0],[.15,.05,8],[.2,.2,5]])for(const r of[0,1,2,3,4]){
   $('jh').value=h;$('jk').value=k;$('al').value=a;$('res').value=r;read();reset();stepPot();const g=jkBody();let e=0,m=0,L=0;
   for(let i=0;i<ni;i++){const t=(jkTh(g,i/ni)+jkTh(g,(i+1)/ni))/2,V=jkV(g,t,al,1),s=Math.hypot(X[0][(i+1)%ni]-X[0][i],Y[0][(i+1)%ni]-Y[0][i]),d=Math.abs(p[i]/(.5*U*U)-1+V*V);e+=d*s;L+=s;m=Math.max(m,d)}
   o.solver.push({h,k,a,res:r,ni,nj,cl,cd,exacto:jkCl(g,al,1),eCp:e/L,eMax:m})}
  return o});
 const A=await pg.evaluate(()=>{const o=[];for(const pl of['e','r'])for(const AR of[4,6,8,12,20])for(const lam of pl=='e'?[0]:[0,.4,.8,1])for(const tw of[0,-4])for(const a0 of[2*Math.PI,5]){
   const W={AR,pl,lam,tw:tw*Math.PI/180,a0,aL0:-2*Math.PI/180},R=llRun(W,5*Math.PI/180);o.push({AR,pl,lam,tw,a0,CL:R.CL,CDi:R.CDi,e:R.e,a:R.a,st:tw||a0<6?[]:R.st.filter((_,i)=>i%4==0).map(q=>[q.e,q.G,q.ai,q.cl,q.c].map(x=>+x.toPrecision(10)))})}
  // el ejemplo de libro: AR = 8, λ = 0,8, perfil delgado simetrico, α = 5 grados
  {const R=llRun({AR:8,pl:'r',lam:.8,tw:0,a0:2*Math.PI,aL0:0},5*Math.PI/180);o.push({libro:1,AR:8,pl:'r',lam:.8,tw:0,a0:2*Math.PI,CL:R.CL,CDi:R.CDi,e:R.e,a:R.a,st:[]})}
  return o});
 // datos de la seccion con el solver potencial: a₀ exacta = 8πR/c y α_L=0 = -β en los perfiles de Joukowski; y el campo no cambia
 const S_=await pg.evaluate(()=>{const o=[];for(const[h,k]of[[.05,0],[.1,.05],[.1,.1],[.2,.2]]){$('jh').value=h;$('jk').value=k;$('al').value=5;$('res').value=2;$('ala').checked=false;read();reset();stepPot();const u0=u.slice(),c0=[cl,cd,cm];
   $('ala').checked=true;secC={};const D=secData();let d=0;for(let i=0;i<N;i++)d=Math.max(d,Math.abs(u[i]-u0[i]));const g=jkBody();o.push({h,k,a0:D.a0,aL0:D.aL0,a0ex:8*Math.PI*g.R/g.c,aL0ex:-g.be,cambio:d,dcoef:Math.max(...[cl,cd,cm].map((x,i)=>Math.abs(x-c0[i])))})}return o});
 // ala con la polar de Navier-Stokes de la seccion: a₀, α_L=0 y c_d salen de la polar
 const ns=await pg.evaluate(()=>{$('ala').checked=false;$('shape').value='naca';$('naca').value=code='2412';$('solver').value='i';$('solver').dispatchEvent(new Event('change'));$('wall').value='no';slip=false;$('nu').value=-3;$('res').value=1;$('alaA').value=8;$('alaL').value=.5;$('alaT').value=0;$('alaP').value='r';
  geomUI();read();reset();$('sw').onclick();paused=true;let g=0;while(sw&&g++<20000){for(let i=0;i<10;i++)step();tick(10)}
  setA(5);$('ala').checked=true;alaUI();drawALA();const R=alaR;return{Re:U/nu,pol:pol.pts,a0:R.D.a0,aL0:R.D.aL0,src:R.D.src,CL:R.CL,CDi:R.CDi,e:R.e,a:R.a,cd:R.cd,st:R.st.map(q=>[q.e,q.c,q.ae])}});
 fs.writeFileSync(OJ,JSON.stringify(J));fs.writeFileSync(OA,JSON.stringify({ala:A,seccion:S_,ns}));console.log('errores de la pagina:',er.length,er.slice(0,2));await b.close()})()

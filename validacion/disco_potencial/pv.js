// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Disco actuador potencial: casos sobre la pagina real. uso: node pv.js casos.json salida.json
// cada caso: {dm, ct, P:{ds0,gr,Lw,...}} -> resuelve en frio y devuelve lecturas
const {chromium}=require('playwright');const fs=require('fs');
const C=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),OUT=process.argv[3];
const PAGE='file://'+require('path').resolve(__dirname,'../../aerodidactica.html')+'#shape=disk&solver=p&U=1&res=2&fld=v&k=&dm=h&dct=1';
(async()=>{const b=await chromium.launch();const pg=await b.newPage();const err=[];pg.on('pageerror',e=>err.push(e.message));
 await pg.goto(PAGE);await pg.waitForTimeout(1500);const res=[];
 for(const c of C){const r=await pg.evaluate(c=>{paused=true;const P0=Object.assign({},DSKP);Object.assign(DSKP,c.P||{});
   $('dm').value=c.dm;$('dct').value=c.ct;if(c.U)$('U').value=c.U;read();dskV=null;potKey='';stepPot();
   const o=[0,0],L=dskV.sh[0],K=L.x.length-1,m=dskM;
   const ax=[0.5,1,2,4,8,16,50,200].map(x=>{dskVel(x,0,o);return [x,o[0]/U]});
   // presion estatica a ambos lados de la lamina superior (comprobacion de que no soporta fuerza)
   const pj=[];for(const k of [5,20,40,60,80,100,120]){if(k>=K)continue;const xm=(L.x[k]+L.x[k+1])/2,ym=(L.y[k]+L.y[k+1])/2,tx=L.x[k+1]-L.x[k],ty=L.y[k+1]-L.y[k],l=Math.hypot(tx,ty),nx=-ty/l,ny=tx/l,e=1e-6;
     dskVel(xm-e*nx,ym-e*ny,o);const qi=Math.hypot(...o);dskVel(xm+e*nx,ym+e*ny,o);const qo=Math.hypot(...o);
     pj.push([xm,ym,(.5*U*U+dskV.J-.5*qi*qi)-(.5*U*U-.5*qo*qo)])}
   const shape=[];for(let k=0;k<=K;k+=Math.max(1,K/60|0))shape.push([L.x[k],L.y[k],L.g[k]]);
   const out={c,K,it:dskV.it,resid:dskV.res,ms:dskV.ms,CT:m.CT,ud:m.ud,udI:m.udI,uw:m.uw,uwT:m.uwT,eta:m.eta,etaI:m.etaI,CP:m.CP,CPI:m.CPI,Q:dskV.Q,ax,pj,yend:L.y[K],shape,udist:dskV.ud.filter((q,i)=>i%10==0)};
   Object.assign(DSKP,P0);return out},c);
  res.push(r);console.log(JSON.stringify(c),'K',r.K,'it',r.it,'ms',r.ms|0,'| ud',r.ud.toFixed(6),'/',r.udI.toFixed(6),'uw',r.uw.toFixed(5),'/',r.uwT.toFixed(5),r.CP!=null?'CP '+r.CP.toFixed(5)+'/'+r.CPI.toFixed(5):'eta '+r.eta.toFixed(5)+'/'+r.etaI.toFixed(5),'pj',Math.max(...r.pj.map(q=>Math.abs(q[2]))).toExponential(1));
  fs.writeFileSync(OUT,JSON.stringify(res))}
 console.log(err.slice(0,3));await b.close()})();

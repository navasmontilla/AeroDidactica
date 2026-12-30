// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Disco actuador: ejecuta casos sobre la pagina real. uso: node dk.js casos.json salida.json
const {chromium}=require('playwright');const fs=require('fs');
const CASES=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),OUT=process.argv[3];
const PAGE='file://'+require('path').resolve(__dirname,'../../aerodidactica.html')+'#';
const hash=o=>`shape=disk&solver=e&mach=${o.M||0.3}&al=0&res=${o.res??2}&fld=v&dm=${o.dm||'t'}&dct=${o.ct}&k=sl`;
const RUN=async o=>{paused=true;reset();const h=[];let k=0;
 // hilo: el mismo camino que en el uso normal, de malla gruesa a fina en el hilo de Euler; it cuenta en la malla pedida
 if(o.hilo){draw=()=>{};paused=false;await new Promise(ok=>{let i0=null;const f=()=>{if(hNiv===null&&iter>0){if(i0===null)i0=iter;k=iter-i0;if(k>=(h.length+1)*200)h.push([k,dskM.CT,dskM.ud,dskM.uw,dskM.hel?dskM.eta:dskM.CP]);if(k>=o.it){paused=true;return ok()}}requestAnimationFrame(f)};requestAnimationFrame(f)})}
 else while(k<o.it){stepE();k++;if(k%200==0&&dskM)h.push([k,dskM.CT,dskM.ud,dskM.uw,dskM.hel?dskM.eta:dskM.CP])}
 // perfiles en el eje: celdas mas cercanas a y = 0 en cada columna radial i = 3n/4 (x>0) e i = n/4 (x<0)
 const line=[];for(const i of [ni/4|0,3*ni/4|0])for(let j=0;j<nj;j++){const c=j*ni+i,x=(X[j][i]+X[j+1][i]+X[j][(i+1)%ni]+X[j+1][(i+1)%ni])/4,y=(Y[j][i]+Y[j+1][i]+Y[j][(i+1)%ni]+Y[j+1][(i+1)%ni])/4;
  const q=.5*U*U,p0=(p[c]*1.4+1)*Math.pow(1+.2*Ma[c]*Ma[c],3.5),p0i=Math.pow(1+.2*U*U,3.5);line.push([x,y,u[c]/U,p[c]/q,(p0-p0i)/(1.4*q),rho[c]])}
 line.sort((a,b)=>a[0]-b[0]);
 // reparto del caudal y del salto a lo largo del disco
 const span=DSK.map((d,n)=>({y:d.y,w:d.w,un:dskR.m[n]/(d.A),pu:p[d.u]/(.5*U*U),pd:p[d.d]/(.5*U*U)}));
 return {it:k,dskM,T:dskR.T,P:dskR.P,A:dskR.A,cd,hist:h,line,span,ni,nj}};
(async()=>{const b=await chromium.launch();const res=[];
 for(const o of CASES){const pg=await b.newPage();const err=[];pg.on('pageerror',e=>err.push(e.message));
  await pg.goto(PAGE+hash(o));await pg.waitForTimeout(600);if(o.v!=null)await pg.evaluate(v=>{window.DSKV=v},o.v);if(o.r)await pg.evaluate(v=>{window.DSKR=v;reset()},o.r);if(o.bl!=null)await pg.evaluate(v=>{window.DSKP=v;reset()},o.bl);if(o.fi||o.fj)await pg.evaluate(v=>{window.DSKI=v[0]||1;window.DSKJ=v[1]||1;reset()},[o.fi,o.fj]);if(o.rp)await pg.evaluate(rp=>{mesh=eval('('+mesh.toString().replace('euler?40:','euler?'+rp+':')+')');reset()},o.rp);const t0=Date.now();
  const r=await pg.evaluate(`(${RUN.toString()})(${JSON.stringify(o)})`);r.case=o;r.err=err;r.sec=(Date.now()-t0)/1000;res.push(r);
  const m=r.dskM;console.log(JSON.stringify(o),'| s',r.sec.toFixed(0),'| CT',m.CT.toFixed(4),'ud',m.ud.toFixed(4),'/',m.udT.toFixed(4),'uw',m.uw.toFixed(4),'/',m.uwT.toFixed(4),m.hel?'eta '+m.eta.toFixed(4)+'/'+m.etaT.toFixed(4):'CP '+m.CP.toFixed(4)+'/'+m.CPT.toFixed(4),err.slice(0,2));
  fs.writeFileSync(OUT,JSON.stringify(res));await pg.close()}
 await b.close()})();

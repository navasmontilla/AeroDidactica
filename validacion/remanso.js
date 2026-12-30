// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Presion a lo largo de la linea de remanso del cilindro a M = 3 en tres mallas (figura de la seccion 21). uso: node remanso.js salida.json
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch(),o={};for(const r of [2,5,7]){const p=await b.newPage();await p.goto('file://'+require('path').resolve(__dirname,'../aerodidactica.html')+'#shape=cyl&dc=0.4&al=0&solver=e&mach=3&k=&res='+r);
 const q=await p.evaluate(()=>new Promise(ok=>{draw=()=>{};let a=null;const f=()=>{if(hNiv===null&&iter>0){if(a===null)a=iter;if(iter-a>5000){paused=true;const i=ni/2,L=[],m=[];for(let j=0;j<nj;j++){const e=i,r=(Math.hypot(X[j][e],Y[j][e])+Math.hypot(X[j+1][e],Y[j+1][e])+Math.hypot(X[j][e+1],Y[j][e+1])+Math.hypot(X[j+1][e+1],Y[j+1][e+1]))/4/(LR/2);L.push(r);m.push((p[j*ni+i]+1/GM)*GM)}
  // carbunclo: asimetria y ondulacion de la presion en la capa que sigue al choque
  const s=[];for(let j=0;j<nj;j++)for(let k=1;k<ni/8;k++)s.push(Math.abs(p[j*ni+ni/2-1-k]-p[j*ni+ni/2+k])*GM);return ok({ni,nj,r:L,p:m,asim:Math.max(...s)})}}requestAnimationFrame(f)};f()}));o[q.ni+'x'+q.nj]={r:q.r,p:q.p,asimetria:q.asim};console.log(q.ni+'x'+q.nj,'p max',Math.max(...q.p).toFixed(3),'asimetria maxima de p/p∞',q.asim.toExponential(1));await p.close()}
 const M=3,G=1.4;o.p2=1+2*G/(G+1)*(M*M-1);o.p0=((G+1)/2*M*M)**3.5*(2*G/(G+1)*M*M-(G-1)/(G+1))**(-2.5);fs.writeFileSync(process.argv[2],JSON.stringify(o));await b.close()})();

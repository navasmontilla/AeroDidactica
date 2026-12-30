// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Pruebas de las correcciones hechas tras la revision externa (SCI-01 a SCI-08). uso: node revision.js [pagina.html]
const {chromium}=require('playwright');const path=require('path');const FILE=path.resolve(process.argv[2]||__dirname+'/../../aerodidactica.html');
let mal=0;const di=(ok,t,x)=>{if(!ok)mal++;console.log(ok?'bien ':'MAL  ',t,x===undefined?'':typeof x=='string'?x:JSON.stringify(x))};
(async()=>{const b=await chromium.launch();const er=[];
const abre=async h=>{const p=await b.newPage({viewport:{width:1300,height:800}});p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+FILE+'#'+h);await p.waitForTimeout(400);await p.evaluate(()=>{paused=true});return p};
// SCI-01: el disco no se rompe en todo el rango permitido, ni por encima de el
{const p=await abre('shape=disk&solver=e&mach=0.3&dm=h&dct=1&res=0');
 const r=await p.evaluate(()=>{const o=[];for(const res of [0,1])for(const t of ['h','t'])for(const M of [.3,.4,.5,.55,.6]){$('dm').value=t;$('res').value=res;$('mach').value=M;$('mach').oninput();$('dct').value=9;diskUI();read();reset();let nan=0;for(let k=0;k<200;k++){stepE(20);if(!Q||!isFinite(dskR.Q))nan++}o.push([res,t,M,+$('dct').value,nan,+(dskM.ud/dskM.udT-1).toFixed(3)])}return o});
 di(r.every(q=>q[4]==0),'SCI-01 sin NaN con el C_T maximo, Mach 0,3 a 0,6, malla 0 y 1',r.map(q=>q.join(' ')).join(' | '));
 di(r.every(q=>q[1]=='t'?q[3]==.95:q[2]<=.4?q[3]==2:q[3]<2),'SCI-01 el C_T de la helice se limita al subir el Mach');
 const f=await p.evaluate(()=>{$('dm').value='h';diskUI();$('res').value=0;$('mach').value=.6;read();$('dct').max=2;$('dct').value=2;reset();for(let k=0;k<300;k++)stepE(20);const a=!!Q&&Q.every(isFinite);Q[3]=NaN;for(let k=0;k<5&&Q;k++)stepE(20);const r=!Q||Q.every(isFinite);stepE(20);return[a,r,!!Q&&Q.every(isFinite)]});
 di(f.every(Boolean),'SCI-01 C_T por encima del limite y campo estropeado a proposito: la guarda reinicia',f);
 const t=await p.evaluate(()=>[[.5,.5,true],[.45,1,true],[.4,1.9,true],[.6,.5,true],[.6,1.2,true]].map(q=>{const w=rfTheory(...q);return w&&+w.ud.toFixed(3)}));
 di(t.slice(0,4).every(q=>q>1)&&t[4]===null,'SCI-01 la teoria tiene solucion hasta el bloqueo',t);await p.close()}
// los enlaces guardados conservan su C_T, y el limite solo actua con el disco
for(const [h,v] of [['dm=h&dct=1&mach=0.3',1],['dm=h&dct=2&mach=0.3',2],['dm=t&dct=0.87&mach=0.3',.87],['dm=h&dct=0.9&mach=0.6',.9],['dm=h&dct=2&mach=0.6',.93]]){const p=await abre('shape=disk&solver=e&res=0&'+h);
 const c=await p.evaluate(()=>{stepE(1);return[+$('dct').value,+$('mach').value,Math.abs(dskM.CT/.981-$('dct').value)]});di(c[0]==v&&c[2]<.01,'enlace del disco '+h,c);
 const q=await p.evaluate(()=>{$('rst').onclick();return[+$('dct').value,+$('mach').value,shape]});if(v==.93)di(q[1]==.8&&q[2]!='disk'&&q[0]==1,'valores iniciales tras el disco',q);await p.close()}
// SCI-02: divergencia en las celdas del disco y cierre de la energia
for(const h of ['dm=h&dct=1&res=1','dm=t&dct=0.87&res=1']){const p=await abre('shape=disk&solver=e&mach=0.3&'+h+'&k=sl.vc&vcr=57.6,29.4,249.6,240.6');
 const r=await p.evaluate(()=>{reset();stepE(8000);lookup();draw(0);const d=cellDiv(),m=[0,1,2].map(j=>{let a=0;for(let i=0;i<ni;i++)a=Math.max(a,Math.abs(d[j*ni+i]/V[j*ni+i]));return+a.toFixed(3)});vcCompute();const e=vcRes.en;return{m,cierre:e.resI/e.big,potencia:-e.resK/dskR.P,comp:e.comp,P:dskR.P}});
 di(r.m[0]<5*r.m[1]&&Math.abs(r.cierre)<.05&&Math.abs(r.potencia-1)<.08,'SCI-02 div u en las filas 0, 1 y 2, y energia interna '+h.slice(0,4),r);await p.close()}
// SCI-03: una sola formula de Cf y perfil que empieza en la velocidad de la pared
{const p=await abre('shape=cyl&dc=0.4&solver=i&nu=-2.4&om=1.5&res=1&wall=no&k=bc.sl');
 const r=await p.evaluate(()=>{reset();for(let k=0;k<400;k++)step();let e=0,m=0;for(let i=0;i<ni;i++){const f=M.wall[i],t=tangW(i),O=omg(),c=nu*f.g/Math.hypot(f.sx,f.sy)*((u[i]-wv(f,0,O))*t[0]+(v[i]-wv(f,1,O))*t[1])/(.5*U*U);e=Math.max(e,Math.abs(c-cfW(i)));m=Math.max(m,Math.abs(c))}sel=10;lookup();draw(0);drawBL();return{e,m,p0:lastBL.pts[0]}});
 di(r.e<1e-12&&Math.abs(Math.abs(r.p0[0])-1.5)<.01,'SCI-03 Cf relativo a la pared y velocidad de la pared en el perfil',r);await p.close()}
// SCI-04: el aviso de Euler sin converger aparece al principio y desaparece al final
{const p=await abre('shape=naca&naca=0012&solver=e&mach=0.8&al=1.25&res=0&k=br&brs=60,100');
 const r=await p.evaluate(()=>{reset();lookup();const o=[];for(let k=0;k<12000;k+=100){stepE(100);o.push([euSinConv(),cl])}const f=o[o.length-1][1];let peor=0;for(const [a,c] of o)if(!a)peor=Math.max(peor,Math.abs(c-f));return{ini:o[2][0],fin:o[o.length-1][0],dejaEn:o.findIndex(q=>!q[0])*100,peorSinAviso:peor}});
 di(r.ini&&!r.fin&&r.peorSinAviso<.01,'SCI-04 aviso de falta de convergencia en Euler',r);await p.close()}
// SCI-05: sin picos de velocidad en las ultimas capas
{const p=await abre('shape=cyl&dc=0.4&solver=i&nu=-2&res=2&wall=no');
 const r=await p.evaluate(()=>{reset();for(let k=0;k<4000;k++)step();const o=[1,2,3].map(q=>{let m=0;for(let i=0;i<ni;i++){const c=(nj-q)*ni+i;m=Math.max(m,Math.hypot(u[c],v[c])/U)}return+m.toFixed(3)});return o});
 di(Math.max(...r)<1.1,'SCI-05 velocidad maxima en las tres ultimas capas',r);await p.close()}
// SCI-08: una sola vorticidad, titulo de la polar
{const p=await abre('shape=cyl&dc=0.4&solver=i&nu=-2&res=0&wall=no');
 const r=await p.evaluate(()=>{for(let k=0;k<200;k++)step();const w=vort();return w.length==N&&w.every(isFinite)});di(r,'SCI-08 vorticidad comun');await p.close()}
di(!er.length,'sin errores de pagina',er);console.log(mal?mal+' fallos':'todo bien');await b.close()})()

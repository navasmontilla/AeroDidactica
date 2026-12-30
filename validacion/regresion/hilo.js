// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Prueba del hilo de Euler: mismo resultado que el calculo sincrono, cambios en marcha, pausa, reservas y limites de malla.
// uso: node hilo.js [pagina.html]
const {chromium}=require('playwright');const FILE=require('path').resolve(process.argv[2]||__dirname+'/../../aerodidactica.html');
let mal=0;const ok=(t,c,x='')=>{if(!c)mal++;console.log((c?'bien  ':'MAL   ')+t,x)};
(async()=>{const b=await chromium.launch();const err=[];
 const abre=async(h,ini)=>{const p=await b.newPage({viewport:{width:1300,height:800}});p.on('pageerror',e=>err.push(e.message));p.on('dialog',d=>{err.push('dialogo '+d.message());d.dismiss()});if(ini)await p.addInitScript(ini);await p.goto('file://'+FILE+'#'+h);return p};
 const espera=(p,f,t=60000)=>p.waitForFunction(f,null,{timeout:t}).then(()=>true,()=>false);
 // 1. mismo campo, bit a bit, que el calculo sincrono con las mismas iteraciones (mallas 0 a 4: arranque uniforme)
 for(const h of['shape=naca&naca=0012&solver=e&mach=0.8&al=1.25&res=1','shape=cyl&dc=0.4&solver=e&mach=3&res=2','shape=disk&solver=e&mach=0.3&dm=t&dct=0.87&res=1','shape=diam&solver=e&mach=2&al=4&res=4']){const p=await abre(h);await espera(p,'iter>600');
  const r=await p.evaluate(()=>{paused=true;const n=iter,A=Q.slice(),d=dskR&&dskR.T;reset();stepE(n);let m=0;for(let k=0;k<A.length;k++)m=Math.max(m,Math.abs(A[k]-Q[k]));return{n,m,hilo:!!hE,d:d==(dskR&&dskR.T)}});ok('hilo = sincrono  '+h.slice(0,40),r.hilo&&r.m===0&&r.d,`${r.n} iteraciones, dif ${r.m}`);await p.close()}
 // 2. cambios en marcha: el campo recibido es siempre el del caso actual y acaba en el mismo resultado que en frio
 {const p=await abre('shape=naca&naca=0012&solver=e&mach=0.5&al=0&res=0');await espera(p,'iter>300');
  const r=await p.evaluate(async()=>{const esp=ms=>new Promise(o=>setTimeout(o,ms));let malos=0;const set=(id,v)=>{$(id).value=v;$(id).oninput&&$(id).oninput({target:$(id)})};
   for(let k=0;k<60;k++){if(k%3==0)set('al',(k*7)%12);if(k%4==1)set('mach',.3+.1*(k%5));if(k%5==2)set('res',k%4);await esp(20+(k*13)%50);if(Q&&(Q.length!=4*N||u.length!=N||Ma.length!=N))malos++;if(!isFinite(cl+cd))malos++}
   set('res',0);set('mach',.5);set('al',2);return malos});ok('60 cambios de angulo, Mach y malla sin mezclar casos',r==0,r+' incoherencias');
  await p.waitForTimeout(12000);const c=await p.evaluate(()=>{paused=true;const a=[cl,cd];reset();stepE(20000);return[a,[cl,cd]]});ok('tras los cambios, mismo estado estacionario que en frio',Math.abs(c[0][0]-c[1][0])<2e-4&&Math.abs(c[0][1]-c[1][1])<1e-4,JSON.stringify(c));await p.close()}
 // 3. pausa y reanudacion
 {const p=await abre('shape=cyl&dc=0.4&solver=e&mach=2&res=1');await espera(p,'iter>300');const r=await p.evaluate(async()=>{const esp=ms=>new Promise(o=>setTimeout(o,ms));$('pa').onclick();await esp(100);const a=iter;await esp(600);const b=iter;$('pa').onclick();await esp(800);return[a,b,iter]});ok('la pausa detiene las iteraciones y se reanuda',r[0]==r[1]&&r[2]>r[1],r.join(' '));await p.close()}
 // 4. reservas: sin Worker, sin WebAssembly y con el hilo que falla al arrancar
 for(const [t,i] of [['sin Worker',()=>{delete window.Worker;window.Worker=undefined}],['sin WebAssembly',()=>{window.WebAssembly=undefined}],['hilo que falla',()=>{const W=window.Worker;window.Worker=function(){return new W(URL.createObjectURL(new Blob(['throw new Error("x")'])))}}]]){
  for(const h of['shape=naca&naca=0012&solver=e&mach=0.8&al=1.25&res=0','shape=cyl&dc=0.4&solver=i&nu=-2&res=0']){const p=await abre(h,i);const c=await espera(p,'(euler?iter>60:time>.5)&&isFinite(cl+cd)',30000);ok('reserva '+t+' '+h.slice(0,10)+(h.includes('=e')?' Euler':' NS'),c,await p.evaluate(()=>$('info').textContent.slice(0,70)));await p.close()}}
 // 5. mallas finas y limites del deslizador
 {const p=await abre('shape=naca&naca=0012&solver=e&mach=0.8&al=1.25&res=6');const v=await espera(p,"hNiv&&$('info').textContent.includes('de gruesa a fina')");const f=await espera(p,'iter>0&&!hNiv',120000);
  const r=await p.evaluate(()=>{const o=[ni,nj,$('res').max];const s=v=>{$('solver').value=v;$('solver').onchange({target:$('solver')});return[$('res').value,$('res').max,ni,nj].join('/')};return[o.join('/'),s('i'),s('p'),s('e')]});ok('malla fina: pasa por las gruesas y llega a la pedida',v&&f,r[0]);ok('el deslizador se limita al cambiar de solver',r[1]=='5/5/256/92'&&r[2]=='4/4/192/62'&&r[3]=='4/7/192/68',r.slice(1).join('  '));await p.close()}
 // 5b. el limite tambien vale al abrir la pagina, sin enlace o con un enlace que pide una malla de mas
 for(const [h,m] of [['','1/5'],['solver=i&res=7','5/5'],['solver=p&res=7','4/4'],['solver=e&res=7','7/7']]){const p=await abre(h);const r=await p.evaluate(()=>$('res').value+'/'+$('res').max);ok('limite de malla al abrir: '+(h||'sin enlace'),r==m,r);await p.close()}
 // 6. polar con el hilo
 {const p=await abre('shape=naca&naca=0012&solver=e&mach=0.5&res=0');await p.evaluate(()=>$('sw').onclick());const c=await espera(p,'pol&&pol.pts.length>=4',90000);const r=await p.evaluate(()=>pol.pts.map(q=>q.map(z=>+z.toFixed(4))));ok('polar',c&&Math.abs(r[2][1])<2e-3&&Math.abs(r[1][1]+r[3][1])<4e-3,JSON.stringify(r.slice(0,4)));await p.close()}
 // 7. trazador y herramientas con el hilo
 {const p=await abre('shape=cyl&dc=0.4&solver=e&mach=0.38&res=2&fld=x&k=sl.vc.lc.br&vcr=60,60,400,210&lcs=100,60,300,200&brs=60,100');await espera(p,'iter>300');const r=await p.evaluate(()=>{srcPts=[[80,120]];return[!!vcRes,!!lcRes,brHist!==undefined]});await p.waitForTimeout(1500);const f=await p.evaluate(()=>phi?Math.max(...phi):-1);ok('trazador, volumen de control y corte con el hilo',r[0]&&r[1]&&f>.5,'phi max '+f);await p.close()}
 ok('sin errores de pagina',err.filter(e=>e!='x'&&!/Error: x/.test(e)).length==0,err.slice(0,3).join(' | '));console.log(mal?mal+' FALLOS':'todo bien');await b.close()})();

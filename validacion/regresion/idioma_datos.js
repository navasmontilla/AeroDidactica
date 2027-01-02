// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Idioma: descargas identicas a las de una version anterior y con los mismos numeros en ingles, boton ES/EN y aviso de clic. uso: node idioma_datos.js anterior.html nueva.html
const {chromium}=require('playwright'),fs=require('fs');const [O,N]=process.argv.slice(2).map(f=>'file://'+require('path').resolve(f));
const H=['shape=naca&solver=i&wall=no&nu=-3&al=8&res=0&k=vc.br.lc.bc&vcr=60,40,400,240&brs=100,100,200,60&lcs=40,60,400,200','shape=naca&solver=e&mach=0.8&al=2&res=0&k=vc.br.lc&vcr=60,40,400,240&brs=100,100,200,60&lcs=40,60,400,200','shape=cyl&solver=p&om=1&al=0&res=0&k=vc.br.lc&vcr=60,40,400,240&brs=100,40,200,60&lcs=40,60,400,60','shape=disk&solver=p&dm=t&dct=0.8&al=0&res=0&k=vc.br.lc&vcr=60,40,400,240&brs=100,130,100,40&lcs=40,60,400,200'];
let mal=0;const ok=(c,t)=>{if(!c)mal++;console.log(c?'bien':'MAL ',t)};
(async()=>{const b=await chromium.launch();
 const baja=async(u,h,l)=>{const p=await b.newPage();p.on('pageerror',e=>ok(false,e.message));await p.goto(u+'#'+l+h);
  return [p,await p.evaluate(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms));await w(500);window.SOLOJS=true;paused=true;reset();const o={};
   if(euler)for(let k=0;k<400;k++)stepE();else if(pot)await(async()=>{paused=false;let a0='',n=0;for(let k=0;k<150&&n<6;k++){await w(200);const q=vcRes?[vcRes.cdVC,vcRes.clVC,vcRes.dis,cl,cd].map(x=>x.toFixed(9)).join():'';n=q&&q==a0?n+1:0;a0=q}paused=true})();else for(let k=0;k<150;k++)step();
   chist=[[0,1,2],[1,2,3],[2,3,4],[3,1,1]];sel=5;pol={key:key(),code,shape,M:euler?U:0,pts:[[0,1,2,3],[2,2,3,4]]};await w(400);chist=[[0,1,2],[1,2,3],[2,3,4],[3,1,1]];
   for(let k=0;k<200&&$('dvc').disabled;k++)await w(100);await w(400);chist=[[0,1,2],[1,2,3],[2,3,4],[3,1,1]];const oD=Date;window.Date=class extends oD{constructor(...a){super(...(a.length?a:[0]))}static now(){return 0}};
   const cola=[];dl=async(n,bl)=>{o[n]='';cola.push(bl.text().then(t=>{o[n]=t}))};for(const id of['dts','dcp','dpol','dbl','dvc','dbr','dlc','vtk']){chist=[[0,1,2],[1,2,3],[2,3,4],[3,1,1]];probe=null;pol={key:key(),code,shape,M:euler?U:0,pts:[[0,1,2,3],[2,2,3,4]]};$(id).disabled=false;$(id).click();await w(60)}await Promise.all(cola);window.Date=oD;return o})]};
 // el VTK del disco potencial no se compara: las celdas que caen justo sobre la lamina de vorticidad pasan a un lado u otro
 // del salto por redondeo, tambien entre dos ejecuciones de la misma version
 const igual=(a,z)=>{if(a===z||(/^# vtk/.test(a)&&/disco|disk/.test(a.slice(0,200))))return true;const A=a.split(/[\s,]+/),Z=z.split(/[\s,]+/);return A.length==Z.length&&A.every((x,i)=>x===Z[i]||Math.abs(x-Z[i])<1e-9+1e-6*Math.abs(x))};   // salvo redondeo
 for(const h of H){const[p1,a]=await baja(O,h,''),[p2,z]=await baja(N,h,''),[p3,e]=await baja(N,h,'lang=en&');
  const ka=Object.keys(a),kz=Object.keys(z);const dif=ka.filter(k=>!igual(a[k],z[k]));
  ok(ka.join()==kz.join()&&ka.length>=5&&!dif.length,'español idéntico a la version anterior: '+ka.length+' ficheros '+(dif.length?'DIF '+dif:'')+' '+h.slice(0,32));
  const num=t=>t.replace(/^\ufeff/,'').split('\n').filter(l=>!l.startsWith('#')&&!/^FIELD|^SCALARS|^VECTORS|^AeroD/.test(l)).slice(1).map(l=>l.split(',').filter(x=>/^-?[\d.]/.test(x)).join()).join('\n');
  const ez=Object.values(z),ee=Object.values(e);ok(ee.length==ez.length&&ee.every((t,i)=>(/^# vtk/.test(t)&&/disk/.test(t.slice(0,200))||igual(num(t),num(ez[i])))),'mismos números en inglés '+ee.map((t,i)=>(/^# vtk/.test(t)&&/disk/.test(t.slice(0,200))||igual(num(t),num(ez[i])))?'':Object.keys(z)[i]).filter(Boolean));
  const txt=Object.keys(e).join(' ')+' '+ee.map(t=>t.split('\n').filter(l=>/[a-z]/i.test(l)).slice(0,400).join(' ').slice(0,60000)).join(' ');const es=(txt.match(/\b\w*(cion|idad\b(?<!Universidad)|flujo|perdida|presion|velocidad|energia|pared|malla|cuerda|grados|horaria|suma|linea|extrad|intrad|abajo|arriba|corte|campo|condiciones|trazador|capa)\w*\b/gi)||[]);ok(!es.length,'ficheros en inglés sin español '+[...new Set(es)]);
  if(h==H[0]){console.log(Object.keys(e).join(' '));console.log(Object.values(e).find(t=>t.includes('mass_flux')).split('\n').slice(0,16).join('\n'))}
  await p1.close();await p2.close();await p3.close()}
 // comportamiento del boton
 const cx=await b.newContext({viewport:{width:1300,height:2600}}),p=await cx.newPage();p.on('pageerror',e=>ok(false,e.message));await p.goto(N);await p.waitForTimeout(1500);
 ok(await p.evaluate(()=>LANG=='es'&&document.documentElement.lang=='es'&&$('sw').textContent=='Calcular polar'),'arranca en español');
 const t0=await p.evaluate(()=>time);await p.click('#lang [data-l=en]');await p.waitForTimeout(300);
 ok(await p.evaluate(t=>LANG=='en'&&time>=t&&$('sw').textContent=='Compute polar'&&$('solver').selectedOptions[0].text=='Incompressible Navier-Stokes',t0),'pasa a inglés sin reiniciar el flujo');
 ok(await p.evaluate(()=>cfgString().startsWith('lang=en&')),'el enlace guarda el idioma');
 await p.click('#pa');ok(await p.evaluate(()=>$('pa').textContent=='Resume'),'botón de pausa');await p.click('#rst');await p.waitForTimeout(200);ok(await p.evaluate(()=>LANG=='en'&&$('pa').textContent=='Pause'),'reiniciar configuración respeta el idioma');
 const q=await cx.newPage();await q.goto(N);await q.waitForTimeout(500);ok(await q.evaluate(()=>LANG=='en'),'recuerda la elección');
 await q.click('#lang [data-l=es]');ok(await q.evaluate(()=>!cfgString().includes('lang')&&$('sw').textContent=='Calcular polar'&&!/[A-Z][a-z]+ (of|the) /.test(document.querySelector('aside').innerText)),'vuelve a español entero');
 // el aviso de clic frente a lo que hace el clic
 const m=async(js)=>q.evaluate(js);const clic=async(x,y)=>{const B=await(await q.$('#cv')).boundingBox();await q.mouse.click(B.x+x/480*B.width,B.y+y/270*B.height);await q.waitForTimeout(120)};const t=()=>q.evaluate(()=>$('clk').hidden?'':$('clk').textContent);
 await m(()=>{$('rst').click()});await q.waitForTimeout(200);ok(await t()=='','sin herramientas no hay aviso');
 await q.check('#vc');await q.waitForTimeout(100);ok((await t()).includes('marca una esquina'),'VC 1');await clic(60,40);ok((await t()).includes('esquina opuesta')&&await m(()=>!!vcA&&!vcDone),'VC 2');
 await q.check('#lc');await q.waitForTimeout(100);ok((await t()).includes('esquina opuesta'),'el VC a medias tiene prioridad');await clic(400,240);ok(await m(()=>vcDone)&&(await t()).includes('extremo A'),'pasa al corte');await clic(50,50);ok((await t()).includes('extremo B')&&await m(()=>!!lcA&&!lcDone),'corte B');await clic(300,60);ok(await m(()=>lcDone),'corte hecho');
 await q.uncheck('#lc');await q.check('#br');await q.waitForTimeout(100);ok((await t()).includes('Bernoulli'),'Bernoulli');await clic(100,60);ok(await m(()=>brS.length==1),'Bernoulli recibe el clic');
 await q.uncheck('#br');await q.uncheck('#vc');await q.check('#sd');await q.waitForTimeout(100);ok((await t()).includes('Sonda'),'sonda');await clic(400,60);ok(await m(()=>!!probe),'la sonda recibe el clic');
 ok(await m(()=>cv.style.cursor=='crosshair'),'cursor');console.log('fallos',mal);await b.close()})()

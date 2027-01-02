// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Descargas de datos: cada boton solo se habilita cuando su herramienta esta activa y tiene datos del caso actual.
// Comprueba estados, rotulos emergentes, que no aparece ningun dialogo de JavaScript y que las descargas habilitadas producen un CSV con datos.
// uso: node descargas.js aerodidactica.html
const {chromium}=require('playwright');const path=require('path');const FILE=process.argv[2];
const IDS=['dcp','dpol','dbl','dts','dai','dvc','dbr','dlc','djk','dal'];
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({acceptDownloads:true});let pg=null;
 let dialogs=0,errs=[];
 // cada caso se abre en una pagina nueva: cambiar solo el hash no recarga la aplicacion
 const open=async h=>{if(pg)await pg.close();pg=await ctx.newPage();pg.on('dialog',d=>{dialogs++;d.dismiss()});pg.on('pageerror',e=>errs.push(String(e)));
  await pg.goto('file://'+path.resolve(FILE)+'#'+h)};
 const fails=[],log=[];
 const st=()=>pg.evaluate(ids=>Object.fromEntries(ids.map(i=>[i,{off:$(i).disabled,t:$(i).title}])),IDS);
 const expect=async(lab,want)=>{await pg.waitForTimeout(250);const s=await st();
  for(const [id,on] of Object.entries(want)){if(s[id].off===!!on){fails.push(`${lab}: ${id} ${on?'deberia estar habilitado':'deberia estar deshabilitado'}`)}
   if(s[id].off&&!s[id].t)fails.push(`${lab}: ${id} deshabilitado sin rotulo`)}
  log.push(lab+'  '+IDS.map(i=>i+(s[i].off?'·':'✓')).join(' '))};
 const download=async(id,lab)=>{const [d]=await Promise.all([pg.waitForEvent('download',{timeout:8000}).catch(()=>null),pg.evaluate(i=>$(i).click(),id)]);
  if(!d){fails.push(`${lab}: ${id} no descargo`);return}const txt=require('fs').readFileSync(await d.path(),'utf8');const n=txt.trim().split('\n').length;
  if(n<3)fails.push(`${lab}: ${id} CSV casi vacio (${n} lineas)`);log.push(`   descarga ${id}: ${d.suggestedFilename()} (${n} lineas)`+(id=='dlc'?'  columnas: '+(txt.split('\n').find(l=>!l.replace(/^\uFEFF/,'').startsWith('#'))||''):''));return txt};
 const nodl=async(id,lab)=>{const [d]=await Promise.all([pg.waitForEvent('download',{timeout:1500}).catch(()=>null),pg.evaluate(i=>$(i).click(),id)]);
  if(d)fails.push(`${lab}: ${id} descargo estando deshabilitado`)};
 // clic real sobre la animacion, en coordenadas fisicas (x, y en cuerdas o diametros)
 const clickPhys=async(x,y)=>{const p=await pg.evaluate(([x,y])=>[OX+x*S,OY-y*S],[x,y]);const bb=await pg.locator('#cv').boundingBox();
  await pg.mouse.click(bb.x+p[0]/480*bb.width,bb.y+p[1]/270*bb.height)};
 const tick=async id=>{await pg.evaluate(i=>{const e=$(i);e.checked=!e.checked;e.dispatchEvent(new Event('change'))},id);await pg.waitForTimeout(300)};

 // 1. Navier-Stokes, NACA: al abrir solo superficie (y series, tras unos pasos)
 await open('shape=naca&solver=i&al=4&res=1&wall=no');
 await expect('NS inicio',{dcp:1,dpol:0,dbl:0,dai:0,dvc:0,dbr:0});
 await pg.waitForTimeout(1500);await expect('NS tras unos pasos',{dcp:1,dts:1,dpol:0,dbl:0,dai:0,dvc:0,dbr:0});
 for(const id of ['dpol','dbl','dai','dvc','dbr'])await nodl(id,'NS inicio');
 await download('dcp','NS');await download('dts','NS');
 // 2. volumen de control: casilla sin rectangulo, un clic, dos clics, desmarcar
 await tick('vc');await expect('VC marcado sin rectangulo',{dvc:0});
 await clickPhys(-.6,.6);await expect('VC un clic',{dvc:0});
 await clickPhys(1.7,-.6);await expect('VC dos clics',{dvc:1});await download('dvc','VC');
 await clickPhys(-.4,.6);await expect('VC nuevo primer clic',{dvc:0});await clickPhys(1.5,-.6);await expect('VC de nuevo completo',{dvc:1});
 await tick('vc');await expect('VC desmarcado',{dvc:0});await nodl('dvc','VC desmarcado');
 // 3. Bernoulli
 await tick('br');await expect('Bernoulli marcado sin linea',{dbr:0});
 await clickPhys(-.7,.35);await expect('Bernoulli con linea',{dbr:1});await download('dbr','Bernoulli');
 await tick('br');await expect('Bernoulli desmarcado',{dbr:0});
 // 3b. corte lineal: casilla sin segmento, un clic, dos clics; los clics van a la ultima herramienta activada
 await tick('lc');await expect('Corte marcado sin segmento',{dlc:0});
 await clickPhys(-.6,.45);await expect('Corte un clic',{dlc:0});
 await clickPhys(1.5,-.5);await expect('Corte dos clics',{dlc:1});await download('dlc','Corte NS');
 await tick('vc');await clickPhys(-.5,.5);await clickPhys(1.6,-.55);await expect('VC activado despues del corte: los clics van al VC',{dvc:1,dlc:1});
 {const segOk=await pg.evaluate(()=>lcDone&&vcDone);if(!segOk)fails.push('el corte o el VC perdieron su forma al repartir clics')}
 await tick('vc');await tick('lc');await expect('Corte desmarcado',{dlc:0});await nodl('dlc','Corte desmarcado');
 // 4. capa limite: clic junto al extrados
 await tick('bc');await expect('Capa limite marcada sin estacion',{dbl:0});
 await clickPhys(.5,.07);await expect('Capa limite con estacion',{dbl:1});await download('dbl','Capa limite');
 await tick('bc');await expect('Capa limite desmarcada',{dbl:0});
 await pg.evaluate(()=>{$('wall').value='slip';$('wall').dispatchEvent(new Event('change'))});await tick('bc');await clickPhys(.5,.07);
 await expect('Capa limite con deslizamiento',{dbl:0});await tick('bc');
 await pg.evaluate(()=>{$('wall').value='no';$('wall').dispatchEvent(new Event('change'))});
 // 5. arranque impulsivo
 await tick('ai');await pg.waitForTimeout(1200);await expect('Arranque activo',{dai:1});await download('dai','Arranque');
 await tick('ai');await expect('Arranque desactivado',{dai:0});
 // 6. polar en potencial (rapida); se invalida al cambiar de caso
 await open('shape=naca&solver=p&al=0&res=1');await pg.waitForTimeout(500);
 await expect('Potencial inicio',{dcp:1,dpol:0,dvc:0,dbr:0});
 await pg.evaluate(()=>$('sw').click());await pg.waitForFunction(()=>!sw,null,{timeout:60000});
 await expect('Polar calculada',{dpol:1});await download('dpol','Polar');
 await pg.evaluate(()=>{$('naca').value='0012';$('naca').dispatchEvent(new Event('input'));$('naca').dispatchEvent(new Event('change'))});
 await expect('Polar tras cambiar el perfil',{dpol:0});
 // 7. Euler: capa limite no disponible aunque se marque
 await open('shape=naca&solver=e&mach=0.5&res=1');await pg.waitForTimeout(600);
 await expect('Euler inicio',{dcp:1,dbl:0,dvc:0,dbr:0});
 // 8. disco actuador, Euler y potencial: sin superficie; VC y Bernoulli siguen la misma regla
 for(const s of ['e','p']){await open(`shape=disk&solver=${s}&res=1&dm=h&dct=1`);await pg.waitForTimeout(800);
  await expect('Disco '+s,{dcp:0,dpol:0,dbl:0,dai:0,dvc:0,dbr:0});await nodl('dcp','Disco '+s);
  await tick('vc');await clickPhys(-.8,.9);await clickPhys(1.5,-.9);await expect('Disco '+s+' con VC',{dvc:1});await download('dvc','Disco '+s);
  await tick('vc');await tick('br');await clickPhys(-1.1,.2);await expect('Disco '+s+' con Bernoulli',{dbr:1});await tick('br');
  await tick('lc');await clickPhys(-1.1,.3);await clickPhys(2.5,.3);await expect('Disco '+s+' con corte',{dlc:1});await download('dlc','Disco '+s);await tick('lc')}
 // 8a. Joukowski y ala finita
 await open('shape=jouk&solver=p&al=5&res=1&k=sl.jc');await pg.waitForTimeout(700);await expect('Joukowski',{dcp:1,djk:1,dal:0});
 {const t=await download('djk','Joukowski');if(t){const R=t.trim().split('\n').filter(l=>!l.replace(/^\uFEFF/,'').startsWith('#')),h=R[0].split(','),i=h.indexOf('Cp_exacta'),j=h.indexOf('Cp_solver'),d=R.slice(1).map(l=>l.split(',')).reduce((m,q)=>m+Math.abs(q[i]-q[j]),0)/(R.length-1);if(!(d<.02))fails.push('Joukowski: Cp exacta y del solver difieren '+d)}}
 await tick('jc');await expect('Joukowski sin planos',{djk:0});await nodl('djk','Joukowski sin planos');
 await tick('ala');await expect('Ala finita',{dal:1});await download('dal','Ala finita');await tick('ala');await expect('Ala desmarcada',{dal:0});
 await pg.evaluate(()=>{$('ala').checked=true;$('ala').onchange();$('solver').value='e';$('solver').dispatchEvent(new Event('change'))});await expect('Ala en Euler',{dal:0});
 // 8b. Euler: el corte descarga todas las variables del solver compresible
 await open('shape=diam&solver=e&mach=2&al=4&res=1&k=sl.lc&lcs=40,230,440,230');await pg.waitForTimeout(800);await expect('Euler con corte desde enlace',{dlc:1});
 {const t=await download('dlc','Corte Euler');const h=t?(t.split('\n').find(l=>!l.replace(/^\uFEFF/,'').startsWith('#'))||''):'';for(const c of['Mach','p_pinf','rho_rhoinf','T_Tinf','T0_T0inf','p0_isen_p0inf','s_menos_sinf_cv'])if(!h.includes(c))fails.push('Corte Euler: falta la columna '+c)}
 // 9. enlace con herramientas: al abrirlo, VC y Bernoulli quedan listos para descargar
 await open('shape=naca&solver=p&al=8&res=2&k=sl.br.vc&brs=60,100&vcr=57.6,29.4,249.6,240.6');await pg.waitForTimeout(900);
 await expect('Enlace con VC y Bernoulli',{dvc:1,dbr:1});
 console.log(log.join('\n'));console.log('dialogos de JavaScript:',dialogs,'| errores de pagina:',errs.length,errs.slice(0,3));
 console.log('fallos:',fails.length);fails.forEach(f=>console.log('  '+f));await b.close()})();

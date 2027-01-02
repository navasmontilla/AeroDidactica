// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Idioma: recorre la herramienta en ingles y busca texto en espanol, errores y rotulos que no caben. uso: node idioma.js pagina.html
// recorre solvers, geometrias y herramientas en ingles y recoge todo el texto visible: lienzos, DOM, rotulos y ficheros
const {chromium}=require('playwright'),fs=require('fs');const F='file://'+require('path').resolve(process.argv[2]);
const ES=/[áéíóúñ¿¡«»]|\b(el|la|los|las|del|de|con|sin|por|que|una|sobre|entre|flujo|clic|cuerda|malla|pared|perfil|disco|arrastre|energia|presion|velocidad|vorticidad|circulacion|disipacion|potencia|residuo|suma|lado|cara|horaria|abajo|arriba|derecha|izquierda|hasta|desde|punto|iteraci)\b/i,
 OK=/with sin β|·sin\(α|AeroDidáctica|Vallés|Kármán|Español|Politécnica|Universidad|EUPT/;
(async()=>{const b=await chromium.launch(),mal=new Map(),err=[],vis=new Set();let desb=new Map();
 const casos=[];const T='sl.pt.dp.fr.gp.ms.cp2.bc.gc.sd.fx';
 for(const g of['naca','jouk','plate','diam','cyl','proj'])for(const sv of'iep')casos.push([`shape=${g}&solver=${sv}&wall=no&mach=1.5&om=1&k=${T}`,700]);
 for(const f of['v','p','q','T','w','x','M','s','k','u','n'])casos.push([`solver=e&fld=${f}&k=sl`,400]);
 for(const f of['T','x'])casos.push([`solver=i&fld=${f}&k=sl`,300]);
 const vc='vcr=100,60,380,220',brs='brs=100,100,200,60',lcs='lcs=40,60,400,200';
 for(const sv of'iep')for(const v of'tas')casos.push([`solver=${sv}&wall=no&mach=1.2&k=vc.br.lc&vcv=${v}&${vc}&${brs}&${lcs}`,900]);
 for(const q of['20,20,90,90','200,100,260,140'])for(const sv of'iep')casos.push([`solver=${sv}&k=vc&vcv=t&vcr=${q}`,600]);
 for(const sv of'ep')for(const dm of'ht')for(const v of'tas')casos.push([`shape=disk&solver=${sv}&mach=0.3&dm=${dm}&dct=${dm=='h'?1:.8}&k=vc.br.lc.tc&vcv=${v}&${vc}&brs=100,130,100,40&${lcs}`,1100]);
 for(const sv of'ei')for(const q of['Cp','V','u','v','C0','w','M','pp','r','T','T0','P0','s'])casos.push([`solver=${sv}&k=lc&lcv=${q}&${lcs}`,250]);
 for(const sv of'iep')for(const q of['jh=0.1&jk=0.1','jh=0&jk=0.1&jg=0.5&jv=p','jh=0.2&jk=0&jv=v','jh=0.25&jk=0.2&jg=1.5&jv=e'])casos.push([`shape=jouk&solver=${sv}&wall=no&${q}&al=5&k=jc`,600]);
 for(const sv of'ip')for(const q of['alaP=e','alaP=r&alaL=0.4&alaT=-5','alaA=2&alaS=t','alaA=20&alaT=5'])casos.push([`naca=2412&solver=${sv}&wall=no&${q}&k=ala`,500]);
 casos.push(['k=vc.br.lc.bc.sd',400],['k=lc.vc',300],['k=br',300],['k=vc',300],['k=ai.gc&wall=no',2500],['shape=cyl&k=ai&wall=no',1500],['naca=9912&k=sl',300],['fld=x&k=sd',300],['shape=cyl&solver=e&om=2&k=sl',300],['shape=cyl&solver=p&om=2&k=sl',300],['k=bc&wall=no',300]);
 const pg=await b.newPage({viewport:{width:1300,height:1500}});pg.on('pageerror',e=>err.push(e.message));
 await pg.addInitScript(()=>{window.VIS=new Map();const p=CanvasRenderingContext2D.prototype,o=p.fillText;p.fillText=function(t,x,y){const m=this.getTransform(),w=this.measureText(t).width,al=this.textAlign,x0=al=='right'?x-w:al=='center'?x-w/2:x,W=this.canvas.width/m.a;VIS.set(String(t).replace(/-?\d+(\.\d+)?/g,'#'),[+(x0).toFixed(0),+(x0+w).toFixed(0),+W.toFixed(0),this.canvas.id]);return o.apply(this,arguments)}});
 for(const[h,t]of casos){await pg.goto('about:blank');await pg.goto(F+'#lang=en&'+h);await pg.waitForTimeout(t);
  const r=await pg.evaluate(()=>{const o=[...VIS].map(([k,v])=>[k,v]);const D=[];const w=document.createTreeWalker(document.body,4);for(let n;n=w.nextNode();)if(!/SCRIPT|STYLE/.test(n.parentElement.tagName)&&n.nodeValue.trim())D.push(n.nodeValue.trim());for(const e of document.querySelectorAll('[title],[aria-label]'))D.push(e.title,e.getAttribute('aria-label')||'');return{o,D,l:document.documentElement.lang}});
  if(r.l!='en')err.push('lang '+h);
  for(const[k,v]of r.o){vis.add(k);if(ES.test(k)&&!OK.test(k))mal.set(k,h);if(v[1]>v[2]+1||v[0]<-1)desb.set(k,[v,h])}
  for(const k of r.D)if(ES.test(k)&&!OK.test(k))mal.set('DOM '+k,h)}
 console.log('casos',casos.length,'textos de lienzo distintos',vis.size);console.log('errores',[...new Set(err)]);console.log('en español:',[...mal]);console.log('se salen del lienzo:',[...desb]);
 await b.close()})()

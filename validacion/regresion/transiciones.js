// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Prueba de transiciones: secuencia aleatoria (semilla fija) de cambios de solver, geometria, herramientas, vista y malla,
// con la animacion en marcha. Tras cada paso se comprueban errores de la pagina e invariantes de la interfaz.
// uso: node transiciones.js pagina.html [pasos] [semilla]
const {chromium}=require('playwright');const path=require('path');
const FILE=process.argv[2],NST=+(process.argv[3]||200),SEED=+(process.argv[4]||7);
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1500,height:1000}});const err=[];
 pg.on('pageerror',e=>err.push(e.message));pg.on('dialog',d=>d.dismiss());
 await pg.goto('file://'+path.resolve(FILE)+'#shape=naca&solver=i&res=1');await pg.waitForTimeout(800);
 let rnd=SEED;const R=n=>{rnd=(rnd*1103515245+12345)%2147483648;return Math.floor((rnd/2147483648)*n)};
 const ops=['solver','shape','shape','tool','tool','tool','zm','res','fld','disk','hash','dct','lcv'];
 const fails=[];const log=[];
 for(let k=0;k<NST;k++){const op=ops[R(ops.length)],a=R(1000);
  const r=await pg.evaluate(([op,a])=>{const ev=(id,t)=>{const e=$(id);(t=='change'?e.onchange:e.oninput)&&(t=='change'?e.onchange({target:e}):e.oninput({target:e}))};
   const pick=(id)=>{const o=[...$(id).options].filter(x=>!x.disabled);return o.length?o[a%o.length].value:null};
   let d='';
   if(op=='solver'){const v=['i','e','p'][a%3];$('solver').value=v;$('solver').onchange({target:$('solver')});d='solver '+v}
   else if(op=='shape'){const v=pick('shape');$('shape').value=v;$('shape').onchange();d='shape '+v}
   else if(op=='tool'){const ids=['vc','br','tc','cp2','gc','sd','ai','ms','fr','gp','sl','pt','dp','bc','fx','lc','lc','ala','ala','jc'];const id=ids[a%ids.length];const e=$(id);
    if(!e.disabled){e.checked=!e.checked;e.onchange&&e.onchange({target:e});
     const scr=(x,y)=>[OX+S*x,OY-S*y];
     if(id=='vc'&&e.checked){vcA=scr(-.5,.9);vcB=scr(1.6,-.9);vcDone=true;vcPrev=null}
     if(id=='br'&&e.checked){brS=[scr(-.6,.3),scr(-.6,-.6)];brHist=null}
     if(id=='sd'&&e.checked){probe={x:OX+S*1.5,y:OY,h:[],out:false}}
     if(id=='lc'&&e.checked&&a%2){lcA=scr(-.4,.5);lcB=scr(1.2,-.4);lcDone=true}}
    d='tool '+id+' '+(e.disabled?'(desactivada)':e.checked)}
   else if(op=='lcv'){const v=pick('lcv');$('lcv').value=v;d='lcv '+v}
   else if(op=='zm'){const v=['5','20','100'][a%3];$('zm').value=v;$('zm').onchange();d='zm '+v}
   else if(op=='res'){const q=a%(+$('res').max+1);$('res').value=q;ev('res','input');ev('res','change');d='res '+q}
   else if(op=='fld'){const v=pick('fld');$('fld').value=v;$('fld').onchange&&$('fld').onchange();d='fld '+v}
   else if(op=='disk'){$('dm').value=a%2?'h':'t';$('dm').onchange();$('tci').value=a%101;$('tco').value=(a*7)%101;$('tci').oninput();d='disk '+$('dm').value}
   else if(op=='dct'){$('dct').value=(a%200)/100;$('dct').oninput();d='dct '+$('dct').value}
   else if(op=='hash'){const H=['shape=jouk&solver=p&al=6&jh=0.05&jk=0.15&res=1&k=sl.jc.ala&alaA=6','shape=disk&solver=p&U=1&res=2&fld=u&dm=h&dct=1&k=sl.tc&zm=100&tci=55&tco=72','shape=disk&solver=e&mach=0.3&res=1&dm=t&dct=0.89&k=sl.vc&vcr=57.6,29.4,249.6,240.6','shape=cyl&solver=i&U=1&nu=-2.30&res=1&om=1&k=sl.pt','shape=naca&solver=p&al=8&res=2&k=sl.br&brs=60,100','shape=diam&solver=e&mach=2&al=4&res=1&k=sl','shape=proj&solver=e&mach=2&res=1&k=sl.lc&lcv=pp&lcs=30,220,450,220','shape=naca&solver=i&al=8&res=1&wall=no&k=sl.lc.br&lcv=w&lcs=200,20,200,250&brs=60,100'];
    location.hash=H[a%H.length];applyCfg(location.hash.slice(1));newGeom();d='hash '+(a%H.length)}
   return d},[op,a]);
  await pg.waitForTimeout(300);
  const st=await pg.evaluate(()=>{const vis=id=>!$(id).hidden&&!$(id).closest('[hidden]');
   const info=$('info').textContent;const bad=[];
   if(/NaN|undefined|Infinity/.test(info))bad.push('info: '+info.slice(0,80));
   if(vis('jkp')!=(shape=='jouk'&&$('jc').checked))bad.push('panel de Joukowski fuera de lugar');
   if(vis('alap')!=($('ala').checked&&!euler&&['naca','plate','diam','jouk'].includes(shape)))bad.push('panel del ala fuera de lugar');
   if($('ala').checked&&$('ala').disabled)bad.push('ala marcada y desactivada');
   if(vis('alabox')!=$('ala').checked)bad.push('controles del ala fuera de lugar');
   if(shape!='jouk'&&vis('gjouk'))bad.push('controles de Joukowski visibles sin el perfil');
   if(shape!='disk'&&vis('gdisk'))bad.push('controles del disco visibles sin disco');
   if(vis('tcp')&&!(pot&&shape=='disk'&&$('tc').checked))bad.push('panel del tubo visible fuera de lugar');
   if($('tc').checked&&!pot)bad.push('tubo marcado sin potencial');
   if(shape=='disk'&&!euler&&!pot)bad.push('disco con Navier-Stokes');
   if(vis('vcp')!=$('vc').checked)bad.push('panel VC no coincide con su casilla');
   if(vis('brp')!=$('br').checked)bad.push('panel Bernoulli no coincide');
   if(vis('lcp')!=$('lc').checked)bad.push('panel del corte no coincide con su casilla');
   if(vis('lcbox')!=$('lc').checked)bad.push('selector del corte no coincide con su casilla');
   {const o=[...$('lcv').options].find(x=>x.value==$('lcv').value);if(!o||o.disabled)bad.push('variable del corte no disponible: '+$('lcv').value)}
   if($('lc').checked&&lcDone&&lcRes){const k=$('lcv').value;if(lcRes.val.some(o=>o&&!isFinite(o[k])))bad.push('corte con valores no finitos en '+k)}
   if($('lc').checked&&lcDone&&!lcRes)bad.push('corte completo sin resultado');
   if(!$('lc').checked&&!$('dlc').disabled)bad.push('descarga del corte habilitada sin la herramienta');
   if($('bc').checked&&$('bc').disabled)bad.push('capa limite marcada y desactivada');
   if(shape!='disk'&&Math.abs(S-W/2.8)>1e-9)bad.push('vista ampliada fuera del disco');
   if(!isFinite(cl)||!isFinite(cd))bad.push('cl/cd no finitos');
   return {bad,s:[$('solver').value,shape,$('zm').value].join('/'),info:info.slice(0,60)}});
  log.push(r+' -> '+st.s);if(st.bad.length)fails.push([k,r,st.bad]);}
 const cov=new Set(log.map(l=>l.split(' -> ')[1]));console.log('combinaciones visitadas',cov.size,[...cov].join(' '));const opsN={};log.forEach(l=>{const o=l.split(' ')[0];opsN[o]=(opsN[o]||0)+1});console.log(JSON.stringify(opsN));console.log('pasos',NST,'fallos de invariantes',fails.length);for(const f of fails.slice(0,15))console.log('  ',JSON.stringify(f));
 console.log('errores de la pagina',err.length,err.slice(0,8));await b.close()})();

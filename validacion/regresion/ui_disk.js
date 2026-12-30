// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// No regresion de la interfaz: estados (oculto/desactivado/marcado/valor) tras secuencias de cambios de solver y geometria
const {chromium}=require('playwright');const path=require('path');const [OLD,NEW]=process.argv.slice(2);
const SEQ=[];for(const s1 of 'nep')for(const g of ['naca','plate','diam','cyl','proj'])for(const s2 of 'nep')SEQ.push([s1,g,s2]);
const snap=()=>{const o={};for(const e of document.querySelectorAll('input,select')){if(['dm','dct','zm','tc','tci','tco','lc','lcv'].includes(e.id))continue;
  o[e.id||e.name]=[e.disabled,e.type=='checkbox'?e.checked:e.value,!!e.closest('[hidden]')]}
 o.shapeOpts=[...$('shape').options].filter(x=>x.value!='disk').map(x=>x.disabled).join();o.fldOpts=[...$('fld').options].map(x=>x.disabled).join();return o};
(async()=>{const b=await chromium.launch();const R={};
 for(const [lab,f] of [['old',OLD],['new',NEW]]){const pg=await b.newPage();await pg.goto('file://'+path.resolve(f)+'#shape=naca&solver=n');await pg.waitForTimeout(700);if(lab=='new')await pg.evaluate(()=>{window.DSKSTEP=1});R[lab]=[];
  for(const [s1,g,s2] of SEQ){const r=await pg.evaluate(([s1,g,s2,snapS])=>{const snap=eval('('+snapS+')');paused=true;
    // marcar casillas para ver si los cambios las respetan
    for(const id of ['bc','fr','gp','sd','cp2'])if(!$(id).disabled)$(id).checked=true;
    $('solver').value=s1;$('solver').onchange({target:$('solver')});if(window.DSKSTEP&&s1!='n'){$('shape').value='disk';$('shape').onchange()}$('shape').value=g;$('shape').onchange();
    $('solver').value=s2;$('solver').onchange({target:$('solver')});return snap()},[s1,g,s2,snap.toString()]);R[lab].push(r)}
  await pg.close()}
 let nd=0;SEQ.forEach((q,i)=>{const a=R.old[i],z=R.new[i];const diffs=Object.keys({...a,...z}).filter(k=>JSON.stringify(a[k])!=JSON.stringify(z[k]));
  if(diffs.length){nd++;console.log(q.join('>'),diffs.map(k=>k+': '+JSON.stringify(a[k])+' -> '+JSON.stringify(z[k])).join(' | '))}});
 console.log('secuencias con diferencias:',nd,'de',SEQ.length);await b.close()})();

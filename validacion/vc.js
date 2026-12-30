// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Volumen de control, energia y Bernoulli sobre la pagina real.
// uso: node vc.js casos_vc.json salida.json
const {chromium}=require('playwright');const fs=require('fs');
const C=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),OUT=process.argv[3];const all={};
(async()=>{const b=await chromium.launch();
for(const o of C){const pg=await b.newPage();const err=[];pg.on('pageerror',e=>err.push(e.message));
 await pg.goto('file://'+require('path').resolve(__dirname,'../aerodidactica.html')+'#'+o.hash);await pg.waitForTimeout(800);
 const r=await pg.evaluate(o=>{paused=true;reset();
  if(euler)for(let k=0;k<o.it;k++)stepE();else if(!pot)for(let k=0;k<o.steps;k++)step();else solvePot();
  const adv=()=>{if(euler)for(let k=0;k<(o.adv||40);k++)stepE();else if(!pot)for(let k=0;k<(o.adv||30);k++)step()};
  const res={cl,cd,cm,mesh:ni+'x'+nj,rects:[],br:null};
  $('vc').checked=true;
  const bb=(()=>{const c_=Math.cos(al),s_=Math.sin(al),P=X[0].map((x,i)=>[OX+S*(x*c_+Y[0][i]*s_),OY-S*(-x*s_+Y[0][i]*c_)]);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const q of P){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}return[(x0+x1)/2,(y0+y1)/2]})();
  for(const q of (o.rects||[])){const [cx,cy]=q.c=='body'?bb:(q.c=='auto'?[Math.min(bb[0]+.134*q.s[0]*S,bb[0]-.5*S-.06*S+q.s[0]*S/2),bb[1]]:q.c),[w,h]=q.s;vcA=[cx-w*S/2,cy-h*S/2];vcB=[cx+w*S/2,cy+h*S/2];vcDone=true;vcPrev=null;
   // draw() ya llama a vcCompute(): la primera fija el instante previo y la segunda, tras avanzar, incluye el termino transitorio
   draw(0);adv();draw(0);const v=vcRes;const s=v.sum,e=v.en;
   res.rects.push({s:q.s,c:[cx,cy],bb,ancho:v.ancho,alto:v.alto,enc:v.enc,clVC:v.clVC,cdVC:v.cdVC,cl,cd,
    kj:-v.gam*U/(.5*U*U*LR),mom_y:-s('my')/(.5*U*U*LR),pres_y:-s('pry')/(.5*U*U*LR),visc_y:s('vyf')/(.5*U*U*LR),visc_x:s('vxf')/(.5*U*U*LR),pres_x:-s('prx')/(.5*U*U*LR),
    md:s('m'),ent:v.ent,mass_rel:s('m')/v.ent,trans_x:v.dPx/(.5*U*U*LR),trans_y:v.dPy/(.5*U*U*LR),dis:v.dis,DU:cd*.5*U*U*LR*U,vis:s('vis'),p0l:v.p0l,
    en:{inK:e.inK,Wp:e.Wp,Wv:e.Wv,Pdv:e.Pdv,Phi:e.Phi,PhiS:e.PhiS,fs:e.fs,TS:e.TS,resK:e.resK,outI:e.outI,resI:e.resI,big:e.big,mC:e.mC,dK:e.dK}})}
  if(o.br){$('br').checked=true;brS=o.br;brHist=null;draw(0);const R=brCompute();
   res.br=R.map(L=>L?{n:L.val.length,finA:L.finA,finB:L.finB,iS:L.iS,s:L.s,val:L.val}:null)}
  return res},o);
 all[o.tag]=r;console.log(o.tag,r.mesh,'Cl',r.cl.toFixed(4),'Cd',r.cd.toFixed(4),err.length?err:'');
 for(const q of r.rects)console.log('  ',q.s.join('x'),'enc',q.enc,'clVC',q.clVC.toFixed(4),'cl',q.cl.toFixed(4),'cdVC',q.cdVC.toFixed(4),'cd',q.cd.toFixed(4),'KJ',q.kj.toFixed(4),'mom',q.mom_y.toFixed(3),'pres',q.pres_y.toFixed(3),'mass',(100*q.mass_rel).toFixed(3)+'%','md',q.md.toExponential(2),'ent',q.ent.toFixed(3),'trans',q.trans_x.toExponential(2),'transy',(v=>v)(q.trans_y).toExponential(2),'dis',q.dis.toFixed(4),'DU',q.DU.toFixed(4),'vis',q.vis.toExponential(2),'p0l',(100*q.p0l).toFixed(3),
  'Phi',q.en.Phi.toExponential(3),'resK',q.en.resK.toExponential(3),'big',q.en.big.toExponential(2),'TS',q.en.TS.toExponential(3),'fs',q.en.fs.toFixed(3),'resI',q.en.resI.toExponential(2),'visx',q.visc_x.toFixed(4),'presx',q.pres_x.toFixed(4));
 await pg.close()}
fs.writeFileSync(OUT,JSON.stringify(all));await b.close()})()

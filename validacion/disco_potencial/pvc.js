// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Disco actuador potencial: volumen de control y Bernoulli sobre la pagina real. uso: node pvc.js casos.json salida.json
const {chromium}=require('playwright');const fs=require('fs');
const C=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),OUT=process.argv[3];const all={};
const PAGE='file://'+require('path').resolve(__dirname,'../../aerodidactica.html')+'#';
(async()=>{const b=await chromium.launch();
for(const o of C){const pg=await b.newPage();const err=[];pg.on('pageerror',e=>err.push(e.message));
 await pg.goto(PAGE+`shape=disk&solver=p&U=1&al=0&res=${o.res}&fld=v&dm=${o.dm}&dct=${o.ct}&k=sl`);await pg.waitForTimeout(1500);
 const r=await pg.evaluate(o=>{paused=true;potKey='';stepPot();
  const q=.5*U*U,res={dskM,T:dskR.T/q,P:dskR.P/(q*U),cd,rects:[],br:null};
  const scr=(x,y)=>[OX+S*x,OY-S*y];
  $('vc').checked=true;
  for(const R of o.rects){const[cx,cy]=R.c,[w,h]=R.s;vcA=scr(cx-w/2,cy+h/2);vcB=scr(cx+w/2,cy-h/2);vcDone=true;vcPrev=null;
   draw(0);draw(0);const v=vcRes,s=v.sum;
   res.rects.push({c:R.c,s:R.s,enc:v.enc,cdVC:v.cdVC,clVC:v.clVC,mass_rel:s('m')/v.ent,mom_x:(s('mx')-U*s('m'))/q,pres_x:-s('prx')/q,dis:v.dis/(q*U)})}
  $('vc').checked=false;
  if(o.br){$('br').checked=true;brS=o.br.map(p=>scr(p[0],p[1]));brHist=null;draw(0);const B=brCompute();
   res.br=B.map(L=>{if(!L)return null;const xs=L.pts.map(p=>(p[0]-OX)/S),ys=L.pts.map(p=>(OY-p[1])/S);
    return{finA:L.finA,finB:L.finB,x:xs,y:ys,C0:L.val.map(v=>v.C0),Cp:L.val.map(v=>v.Cp),V:L.val.map(v=>v.V)}})}
  return res},o);
 r.err=err;all[o.tag]=r;console.log(o.tag,'res',o.res,'CT',r.T.toFixed(4),'cd',r.cd.toFixed(4),'P',r.P.toFixed(4),err.length?err:'');
 for(const q of r.rects)console.log('   VC',q.c.join(','),q.s.join('x'),q.enc,'cdVC',q.cdVC.toFixed(4),'clVC',q.clVC.toFixed(4),'masa',(100*q.mass_rel).toFixed(3)+'%','pot',(-q.dis).toFixed(4));
 if(r.br)for(const L of r.br)if(L){const n=L.x.length,iu=L.x.findIndex(x=>x>0),c0=L.C0;console.log('   BR',L.finA,L.finB,'x',L.x[0].toFixed(2),'..',L.x[n-1].toFixed(2),'C0 A',c0[0].toFixed(4),'antes',c0[Math.max(0,iu-2)].toFixed(4),'despues',c0[Math.min(n-1,iu+2)].toFixed(4),'B',c0[n-1].toFixed(4))}
 fs.writeFileSync(OUT,JSON.stringify(all));await pg.close()}
await b.close()})()

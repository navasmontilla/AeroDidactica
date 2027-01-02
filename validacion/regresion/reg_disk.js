// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// No regresion: compara la version anterior al disco actuador con la actual, caso a caso, sobre la pagina real.
// uso: node reg.js vieja.html nueva.html salida.json
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const [OLD,NEW,OUT]=process.argv.slice(2);
const B='al=5&U=1&nu=-2.00&res=1&wall=noslip&tp=12&td=10&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&naca=2412&fld=v';
const D='al=0&U=1&nu=-3.00&res=1&wall=slip&tp=2&dc=0.4&dp2=0.2&ln=0.45&rc=0.4&sv=V&pk=l&om=0&fld=v';
const C=[['eu_disk_h1','shape=disk&solver=e&mach=0.3&dm=h&dct=1&'+D,'e',400],['eu_disk_t087','shape=disk&solver=e&mach=0.3&dm=t&dct=0.87&'+D,'e',400],
 ['eu_disk_h2_M05','shape=disk&solver=e&mach=0.5&dm=h&dct=2&'+D,'e',300],['eu_disk_t0','shape=disk&solver=e&mach=0.3&dm=t&dct=0&'+D,'e',200]];
const RUN=([tag,h,s,n])=>{paused=true;reset();for(let k=0;k<n;k++){s=='e'?stepE():s=='p'?stepPot():step()}
 const sm=a=>{let x=0,y=0;for(let i=0;i<a.length;i++){x+=a[i];y+=a[i]*a[i]*((i%7)+1)}return[x,y]};
 const o={cl,cd,cm,u:sm(u),v:sm(v),p:sm(p),N,dsk:typeof dskM!='undefined'&&dskM?[dskM.ud,dskM.uw,dskM.CT,dskM.hel]:null};
 // volumen de control y Bernoulli sobre el campo obtenido
 const scr=(x,y)=>[OX+S*x,OY-S*y];$('vc').checked=true;vcA=scr(-.6,.8);vcB=scr(1.8,-.8);vcDone=true;vcPrev=null;draw(0);
 const r=vcRes;o.vc=r?[r.cdVC,r.clVC,r.sum('m'),r.dis,r.gam]:null;$('vc').checked=false;
 $('br').checked=true;brS=[scr(-.6,.25),scr(-.6,-.5)];brHist=null;draw(0);const Bq=brCompute();
 o.br=Bq?Bq.map(L=>L?[L.val.length,L.val[L.val.length-1].C0,L.val[L.iS].Cp,L.finA,L.finB]:null):null;$('br').checked=false;
 $('cp2').checked=true;let ncr=null;const dc0=drawCrit;drawCrit=pts=>{ncr=pts.map(q=>q.t||q.type||'').join('');dc0(pts)};draw(0);draw(0);drawCrit=dc0;$('cp2').checked=false;o.crit=ncr;
 o.info=document.getElementById('info').textContent.replace(/iteración \d+|t U\/[cDL] = [\d.]+/g,'');return o};
(async()=>{const b=await chromium.launch();const res={};
 for(const [lab,file] of [['old',OLD],['new',NEW]]){res[lab]={};
  for(const c of C){const pg=await b.newPage();const err=[];pg.on('pageerror',e=>err.push(e.message));
   await pg.goto('file://'+path.resolve(file)+'#'+c[1]);await pg.waitForTimeout(700);
   let r;try{r=await pg.evaluate(`(${RUN.toString()})(${JSON.stringify(c)})`)}catch(e){r={error:String(e).slice(0,200)}}
   r.err=err;res[lab][c[0]]=r;await pg.close()}}
 await b.close();fs.writeFileSync(OUT,JSON.stringify(res));
 let nd=0;for(const c of C){const a=res.old[c[0]],z=res.new[c[0]];const A=JSON.stringify({...a,err:undefined,info:undefined}),Z=JSON.stringify({...z,err:undefined,info:undefined});
  // diferencia maxima, relativa a la magnitud (o absoluta si es menor que 1). REDONDEO: por debajo de 1e-8 (tolerancia con TOL=)
  const dm=(a,b)=>{const L=t=>(t.match(/-?\d+\.?\d*(e[-+]?\d+)?/g)||[]).map(Number),x=L(a),y=L(b);if(x.length!=y.length)return Infinity;return x.reduce((m,v,i)=>Math.max(m,Math.abs(v-y[i])/Math.max(1,Math.abs(v))),0)};
  const D_=dm(A,Z),same=A==Z||D_<+(process.env.TOL||1e-8);if(!same)nd++;console.log((A==Z?'IGUAL    ':same?'REDONDEO ':'DISTINTO ')+c[0]+(A==Z?'':' '+D_.toExponential(1)),same?'':'\n   old '+A.slice(0,400)+'\n   new '+Z.slice(0,400),a.err.length||z.err.length?['errores',a.err,z.err]:'')}
 console.log('casos distintos:',nd,'de',C.length)})();

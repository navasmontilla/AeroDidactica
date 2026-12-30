// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Validacion de la herramienta de corte lineal frente a soluciones exactas.
// uso: node corte.js aerodidactica.html salida.json
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
const FILE=path.resolve(process.argv[2]),OUT=process.argv[3]||'corte.json',G=1.4;
// choque oblicuo debil: beta para M1 y theta
function beta(M,th){let lo=Math.asin(1/M)+1e-9,hi=Math.PI/2;const f=b=>Math.tan(th)-2/Math.tan(b)*(M*M*Math.sin(b)**2-1)/(M*M*(G+Math.cos(2*b))+2);
 // maximo de theta para separar la rama debil
 let bm=lo,tm=-1;for(let b=lo;b<hi;b+=1e-4){const t=Math.atan(2/Math.tan(b)*(M*M*Math.sin(b)**2-1)/(M*M*(G+Math.cos(2*b))+2));if(t>tm){tm=t;bm=b}}
 hi=bm;for(let i=0;i<200;i++){const m=(lo+hi)/2;f(lo)*f(m)<=0?hi=m:lo=m}return(lo+hi)/2}
function shock(M,th){const b=beta(M,th),Mn=M*Math.sin(b),pr=1+2*G/(G+1)*(Mn*Mn-1),rr=(G+1)*Mn*Mn/((G-1)*Mn*Mn+2),Tr=pr/rr,
 Mn2=Math.sqrt((1+(G-1)/2*Mn*Mn)/(G*Mn*Mn-(G-1)/2)),M2=Mn2/Math.sin(b-th),
 p0r=pr*Math.pow((1+(G-1)/2*M2*M2)/(1+(G-1)/2*M*M),G/(G-1));
 return{beta:b*180/Math.PI,pp:pr,r:rr,T:Tr,M:M2,s:Math.log(pr/Math.pow(rr,G)),P0:p0r,T0:1}}
(async()=>{const br=await chromium.launch();const R={};
 const open=async h=>{const pg=await br.newPage();const errs=[];pg.on('pageerror',e=>errs.push(String(e)));await pg.goto('file://'+FILE+'#'+h);await pg.waitForTimeout(1500);pg.errs=errs;return pg};
 // fija el segmento en coordenadas fisicas (ejes de la corriente) y devuelve las muestras
 const seg=(pg,a,b)=>pg.evaluate(([a,b])=>{lcA=[OX+a[0]*S,OY-a[1]*S];lcB=[OX+b[0]*S,OY-b[1]*S];lcDone=true;if(!$('lc').checked){$('lc').checked=true;$('lc').dispatchEvent(new Event('change'))}},[a,b]);
 const read=pg=>pg.evaluate(()=>lcRes&&{s:lcRes.s,len:lcRes.len,pts:lcRes.pts.map(q=>[(q[0]-OX)/S,(OY-q[1])/S]),val:lcRes.val,LR,U});
 // 1. cilindro en potencial, D = 0,6: vertical sobre el cilindro y horizontal aguas arriba
 for(const res of[2,3]){const pg=await open(`shape=cyl&solver=p&dc=0.6&res=${res}&om=0&k=sl`);const Rr=.3;
  for(const [tag,a,b,fx] of [['vertical',[0,1.04*Rr],[0,.75],(x,y)=>{const r2=x*x+y*y,t=Math.atan2(y,x);return[1-Rr*Rr/r2*Math.cos(2*t),-Rr*Rr/r2*Math.sin(2*t)]}],
    ['horizontal',[-1.15,0],[-1.04*Rr,0],(x,y)=>{const r2=x*x+y*y,t=Math.atan2(y,x);return[1-Rr*Rr/r2*Math.cos(2*t),-Rr*Rr/r2*Math.sin(2*t)]}],
    ['oblicuo',[-.6,.6],[.7,-.15],(x,y)=>{const r2=x*x+y*y,t=Math.atan2(y,x);return[1-Rr*Rr/r2*Math.cos(2*t),-Rr*Rr/r2*Math.sin(2*t)]}]]){
   await seg(pg,a,b);await pg.waitForTimeout(400);const d=await read(pg);let eu=0,ev=0,ec=0,n=0,cmx=0;
   d.val.forEach((o,i)=>{if(!o)return;const [x,y]=d.pts[i];if(x*x+y*y<(1.03*Rr)**2)return;const [u,v]=fx(x,y),cp=1-u*u-v*v;
    eu=Math.max(eu,Math.abs(o.u-u));ev=Math.max(ev,Math.abs(o.v-v));ec=Math.max(ec,Math.abs(o.Cp-cp));cmx=Math.max(cmx,Math.abs(cp));n++});
   R[`cil_pot_res${res}_${tag}`]={n,err_u:eu,err_v:ev,err_Cp:ec,Cp_max_abs:cmx};
   if(tag=='vertical')R[`cil_pot_res${res}_curva`]=d.val.map((o,i)=>o&&{y_R:d.pts[i][1]/Rr,u:o.u,Cp:o.Cp,u_ex:fx(...d.pts[i])[0]}).filter(Boolean);console.log(`cilindro res${res} ${tag}: n=${n} |Δu|=${eu.toExponential(2)} |Δv|=${ev.toExponential(2)} |ΔCp|=${ec.toExponential(2)} (|Cp| hasta ${cmx.toFixed(2)})`)}
  if(pg.errs.length)console.log('errores',pg.errs);await pg.close()}
 // 2. disco actuador en potencial (exacto), helice C_T = 1: Cp0 = 1 delante y 1 + C_T detras, dentro de la estela
 {const pg=await open('shape=disk&solver=p&res=2&dm=h&dct=1&k=sl');await pg.waitForTimeout(2500);await seg(pg,[-1.3,.2],[3.4,.2]);await pg.waitForTimeout(400);const d=await read(pg);
  const up=[],dn=[];d.val.forEach((o,i)=>{if(!o)return;const x=d.pts[i][0];if(x<-.02)up.push(o.C0);else if(x>.02)dn.push(o.C0)});
  const ct=await pg.evaluate(()=>dskV&&dskV.J/(.5*U*U));
  const r={delante_min:Math.min(...up),delante_max:Math.max(...up),detras_min:Math.min(...dn),detras_max:Math.max(...dn),CT:ct};R.disco_pot_C0=r;
  console.log('disco potencial: Cp0 delante',r.delante_min.toFixed(6),r.delante_max.toFixed(6),'detras',r.detras_min.toFixed(6),r.detras_max.toFixed(6),'C_T',ct);await pg.close()}
 // 3. diamante en Euler, M = 2, alfa = 0, t/c = 6 %: vertical a x/c = 0,25 cruzando el choque de proa
 {const pg=await open('shape=diam&solver=e&mach=2&al=0&res=2&td=6&wall=slip&fld=M&k=sl');await seg(pg,[0,.02],[0,.5]);
  let prev=null,d=null;for(let k=0;k<60;k++){await pg.waitForTimeout(2000);d=await read(pg);const m=d.val.filter(Boolean).reduce((a,o)=>a+o.pp,0);if(prev!=null&&Math.abs(m-prev)/Math.abs(m)<2e-6)break;prev=m}
  const th=Math.atan(.06),T=shock(2,th),ys=.25*Math.tan(T.beta*Math.PI/180);
  const avg=(k,y0,y1)=>{const a=d.val.map((o,i)=>[o,d.pts[i][1]]).filter(q=>q[0]&&q[1]>y0&&q[1]<y1).map(q=>q[0][k]);return a.reduce((x,y)=>x+y,0)/a.length};
  const r={teoria:T,y_choque_teoria:ys};for(const k of['pp','r','T','M','s','P0','T0'])r[k]={entre_pared_y_choque:avg(k,.03,ys-.04),aguas_arriba:avg(k,ys+.06,.5)};
  // posicion del choque: donde p/p_inf cruza la media entre los dos niveles
  const mid=(r.pp.entre_pared_y_choque+1)/2;let yc=null;for(let i=1;i<d.val.length;i++){const a=d.val[i-1],b=d.val[i];if(a&&b&&(a.pp-mid)*(b.pp-mid)<=0){yc=d.pts[i][1];break}}
  r.y_choque_corte=yc;r.curva=d.val.map((o,i)=>o&&{y:d.pts[i][1],pp:o.pp,r:o.r,T:o.T,s:o.s,P0:o.P0,T0:o.T0,M:o.M}).filter(Boolean);R.diamante_choque=r;
  console.log(`diamante M=2: beta teoría ${T.beta.toFixed(2)}°, choque a y=${ys.toFixed(4)} (corte: ${yc&&yc.toFixed(4)})`);
  for(const k of['pp','r','T','M','s','P0','T0'])console.log(`  ${k}: corte ${r[k].entre_pared_y_choque.toFixed(4)} teoría ${T[k].toFixed(4)} | aguas arriba ${r[k].aguas_arriba.toFixed(5)}`);
  if(pg.errs.length)console.log('errores',pg.errs);await pg.close()}
 fs.writeFileSync(OUT,JSON.stringify(R,null,1));await br.close()})();

// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Ejecuta casos de validacion sobre la pagina real (el mismo codigo que corre en el navegador).
// uso: node run.js casos.json [salida=res]
const {chromium}=require('playwright');const fs=require('fs');
const CASES=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),OUT=process.argv[3]||'res';
const PAGE='file://'+require('path').resolve(__dirname,'../aerodidactica.html')+'#';
function hash(o){const q={shape:o.shape||'naca',naca:o.code||'0012',solver:o.M?'e':(o.pot?'p':'i'),mach:o.M||0.8,al:o.al||0,U:1,
  nu:(Math.log10(o.nu||.01)).toFixed(4),res:o.res,wall:(o.M||o.pot||o.slip)?'slip':'no',fld:'v',tp:o.tp||2,td:o.td||6,dc:o.D||.4,dp2:.2,ln:.45,rc:.4,sv:'V',pk:'l',om:o.om||0};
 return Object.entries(q).map(([k,v])=>k+'='+v).join('&')+'&k='+(o.k||'sl')}
const LIB=`
window.V_wallX=()=>M.wall.map((f,i)=>xc((X[0][i]+X[0][(i+1)%ni])/2));
window.V_wallTh=()=>M.wall.map((f,i)=>180-360*(i+.5)/ni);
window.V_wallCp=()=>{const q=.5*U*U;return M.wall.map(f=>p[f.a]/q)};
window.V_wallCf=()=>{const q=.5*U*U;return M.wall.map((f,i)=>{const k=(i+1)%ni,s=i<ni/2?-1:1,x=s*(X[0][k]-X[0][i]),y=s*(Y[0][k]-Y[0][i]),l=Math.hypot(x,y);
 const O=omg();return nu*f.g/Math.hypot(f.sx,f.sy)*((u[i]-wv(f,0,O))*x/l+(v[i]-wv(f,1,O))*y/l)/q})};
window.V_profile=i=>{const f=M.wall[i],L=Math.hypot(f.sx,f.sy),nx=f.sx/L,ny=f.sy/L,k=(i+1)%ni,s=i<ni/2?-1:1;
 const tx=s*(X[0][k]-X[0][i]),ty=s*(Y[0][k]-Y[0][i]),tl=Math.hypot(tx,ty),ex=tx/tl,ey=ty/tl;
 const mx=(X[0][i]+X[0][k])/2,my=(Y[0][i]+Y[0][k])/2,pr=[[0,0]];
 for(let j=0;j<nj;j++){const c=j*ni+i,cx=(X[j][i]+X[j][k]+X[j+1][i]+X[j+1][k])/4,cy=(Y[j][i]+Y[j][k]+Y[j+1][i]+Y[j+1][k])/4;
  const d=(cx-mx)*nx+(cy-my)*ny;if(d>.35)break;pr.push([d,(u[c]*ex+v[c]*ey)/U])}
 return pr};
window.V_faceAt=(xt,upper)=>{const X_=V_wallX();let b=-1,bd=9;for(let i=0;i<ni;i++){if((i<ni/2)!=upper)continue;const d=Math.abs(X_[i]-xt);if(d<bd){bd=d;b=i}}return b};
window.V_shock=upper=>{const X_=V_wallX(),cp=V_wallCp();let best=0,at=NaN,amp=0;const idx=[];for(let i=0;i<ni;i++)if((i<ni/2)==upper)idx.push(i);
 idx.sort((a,b)=>X_[a]-X_[b]);for(let k=1;k<idx.length;k++){const d=cp[idx[k]]-cp[idx[k-1]];if(d>best&&X_[idx[k]]>.15&&X_[idx[k]]<.95){best=d;at=(X_[idx[k]]+X_[idx[k-1]])/2;amp=d}}return[at,amp]};
// con el hilo de Euler de la propia pagina (como en el uso normal): en las mallas finas pasa antes por las gruesas. it cuenta
// solo las iteraciones en la malla pedida
window.V_hilo=(it,h)=>new Promise(ok=>{draw=()=>{};reset();paused=false;let i0=null,ult=0;const f=()=>{if(hNiv===null&&iter>0){if(i0===null)i0=iter;const k=iter-i0;
 if(k>=ult+100){h.push([k,cl,cd,cm]);ult=k}if(k>=it){paused=true;return ok(k)}}requestAnimationFrame(f)};requestAnimationFrame(f)});
// puntos criticos en coordenadas fisicas (alfa = 0)
window.V_crit=()=>{$('cp2').checked=true;draw(0);const pts=critPts(critU,critV,look.P);
 return pts.map(q=>({t:q.t,x:(q.x-OX)/S,y:(OY-q.y)/S}))};
`;
const RUN={
ns:o=>{paused=true;reset();if(shape=='cyl'&&!slip&&!o.noPert)for(let c=0;c<N/2;c++)v[c]+=.05*U;const L=LR,h=[];let k=0;
 while(time/L<o.T){step();k++;if(k%2==0)h.push([time/L,cl,cd,cm,cmz])}
 const w=h.filter(q=>q[0]>h[h.length-1][0]*.7),mean=j=>w.reduce((s,q)=>s+q[j],0)/w.length;
 const clm=mean(1),amp=(Math.max(...w.map(q=>q[1]))-Math.min(...w.map(q=>q[1])))/2,z=[];
 for(let i=1;i<w.length;i++)if(w[i-1][1]<clm&&w[i][1]>=clm)z.push(w[i][0]);
 const St=z.length>1&&amp>.02?(z.length-1)/(z[z.length-1]-z[0]):0;
 let th=0,Lr=0;
 if(shape=='cyl'&&!slip){for(let i=1;i<ni/2;i++){const a=2*Math.PI*(i+.5)/ni;if(-u[i]*Math.sin(a)+v[i]*Math.cos(a)>0)th=a*180/Math.PI;else break}
  for(let j=0;j<nj;j++){const c=j*ni;if((u[c]+u[c+ni-1])/2<0)Lr=((X[j][0]+X[j+1][0])/2-L/2)/L}}
 const profs={};for(const xt of (o.at||[])){const i=V_faceAt(xt,true);profs['x'+xt]={x:xt,i,p:V_profile(i)}}
 const cdA=(Math.max(...w.map(q=>q[2]))-Math.min(...w.map(q=>q[2])))/2;
 const r={tEnd:+(time/L).toFixed(1),steps:k,Cd:+mean(2).toFixed(5),Cl:+clm.toFixed(5),Cm:+mean(3).toFixed(5),Cmz:+mean(4).toFixed(5),CdAmp:+cdA.toFixed(4),om:omv(),ClAmp:+amp.toFixed(4),St:+St.toFixed(4),sep:+th.toFixed(1),Lr:+Lr.toFixed(3),
  hist:h.filter((_,i)=>i%4==0),x:V_wallX(),th:V_wallTh(),cp:V_wallCp(),cf:V_wallCf(),profs};
 if(o.crit)r.crit=V_crit();return r},
e:async o=>{paused=true;reset();const h=[];let k=0;
 if(o.hilo)k=await V_hilo(o.it,h);else while(k<o.it){stepE();k++;if(k%100==0)h.push([k,cl,cd,cm])}
 const w=h.slice(o.hilo?-Math.ceil(h.length/3):-6),cp=V_wallCp();let so=0;
 if(U>1&&shape=='cyl'){const p2=(2*1.4*U**2-.4)/2.4/1.4-1/1.4;for(let j=nj-1;j>=0;j--){const i=ni/2,c=j*ni+i;if(p[c]>.5*p2){so=(Math.hypot((X[j][i]+X[j+1][i])/2,(Y[j][i]+Y[j+1][i])/2)-LR/2)/(LR/2);break}}}
 const rc=(j,i)=>Math.hypot((X[j][i]+X[j+1][i]+X[j][i+1]+X[j+1][i+1])/4,(Y[j][i]+Y[j+1][i]+Y[j][i+1]+Y[j+1][i+1])/4);let so2=0;
 if(U>1&&shape=='cyl'){const p2=(2*1.4*U**2-.4)/2.4/1.4-1/1.4,i=ni/2,pt=.5*p2;for(let j=nj-2;j>=0;j--){const c=j*ni+i,c1=(j+1)*ni+i;if(p[c]>pt&&p[c1]<=pt){const r0=rc(j,i),r1=rc(j+1,i),f=(pt-p[c])/(p[c1]-p[c]);so2=(r0+f*(r1-r0)-LR/2)/(LR/2);break}}}
 const r={it:k,Cd:+(w.reduce((s,q)=>s+q[2],0)/w.length).toFixed(5),Cl:+(w.reduce((s,q)=>s+q[1],0)/w.length).toFixed(5),Cm:+cm.toFixed(5),
  spread:+(Math.max(...w.map(q=>q[1]))-Math.min(...w.map(q=>q[1]))).toFixed(5),cpStag:+cp[shape=='cyl'?ni/2:0].toFixed(4),cpMax:+Math.max(...cp).toFixed(4),Mmax:+Math.max(...Ma).toFixed(3),standoff:+so.toFixed(4),standoff2:+so2.toFixed(4),
  hist:h,x:V_wallX(),th:V_wallTh(),cp};
 if(shape=='naca'){const a=V_shock(true),b=V_shock(false);Object.assign(r,{xShockUp:+a[0].toFixed(4),dCpUp:+a[1].toFixed(3),xShockLo:+b[0].toFixed(4),dCpLo:+b[1].toFixed(3)})}
 return r},
p:o=>{paused=true;const t0=performance.now();solvePot();const ms=performance.now()-t0;
 return {Cl:cl,Cd:cd,Cm:cm,xcp:xcp(),gam:-gamPot,ms,crit:o.crit?V_crit():null,x:V_wallX(),th:V_wallTh(),cp:V_wallCp()}}};
(async()=>{const b=await chromium.launch();
 for(const o of CASES){const pg=await b.newPage();const err=[];pg.on('pageerror',e=>err.push(e.message));
  await pg.goto(PAGE+hash(o));await pg.waitForTimeout(700);await pg.evaluate(LIB);if(o.rpatch)await pg.evaluate(rp=>{mesh=eval('('+mesh.toString().replace('euler?40:','euler?'+rp+':')+')')},o.rpatch);if(o.rpns)await pg.evaluate(rp=>{mesh=eval('('+mesh.toString().split('aiOn()?30:10').join('aiOn()?30:'+rp)+')')},o.rpns);
  const t0=Date.now();const kind=o.M?'e':(o.pot?'p':'ns');
  const r=await pg.evaluate(`(${RUN[kind].toString()})(${JSON.stringify(o)})`);
  const meta=await pg.evaluate(()=>({mesh:ni+'x'+nj,cells:N,R:Math.max(...X[nj].map((x,i)=>Math.hypot(x,Y[nj][i])))/LR}));
  const obj={...o,...r,...meta,wall_s:(Date.now()-t0)/1000};fs.writeFileSync(OUT+'/'+o.tag+'.json',JSON.stringify(obj));
  console.log(o.tag,JSON.stringify(Object.fromEntries(Object.entries(obj).filter(([k,v])=>typeof v!='object'))),err.length?err:'');await pg.close()}
 await b.close()})()

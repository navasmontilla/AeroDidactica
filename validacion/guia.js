// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Cifras de la guia del estudiante: historias de convergencia, polares, sonda, signos y malla. node guia.js ../aerodidactica.html ../datos/guia.json
const {chromium}=require('playwright');const fs=require('fs');const F=require('path').resolve(process.argv[2]);
const H=(o)=>'#'+new URLSearchParams(Object.assign({shape:'naca',naca:'2412',solver:'i',mach:'0.8',al:'8',U:'1',nu:'-3.00',res:'2',wall:'no',fld:'v',dc:'0.4',k:'sl'},o));
(async()=>{const b=await chromium.launch(),R={};
const run=async(n,o,f,a)=>{const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',n,e.message));await p.goto('file://'+F+H(o));await p.waitForTimeout(400);const t=Date.now();R[n]=await p.evaluate(f,a);await p.close();console.log(n,Date.now()-t,JSON.stringify(R[n]).slice(0,700));fs.writeFileSync(process.argv[3],JSON.stringify(R))};
const ns=T=>{paused=true;reset();const h=[];let q=0;while(time*U/LR<T){step();if(time*U/LR>=q){h.push([+(time*U/LR).toFixed(2),+cl.toFixed(4),+cd.toFixed(4)]);q+=T/160}}return{ni,nj,h}};
await run('ns2412',{},ns,40);
await run('cil100',{shape:'cyl',al:'0',nu:'-2.40'},ns,150);
for(const res of ['0','1','2','3','4'])await run('malla'+res,{res},T=>{paused=true;reset();let s=[0,0,0];while(time<T){step();if(time>T*.6){s[0]+=cl;s[1]+=cd;s[2]++}}return{ni,nj,cl:s[0]/s[2],cd:s[1]/s[2],cm}},40);
await run('eu08',{solver:'e',naca:'0012',al:'1.25',wall:'slip',res:'2'},()=>{window.SOLOJS=false;paused=true;reset();const h=[];for(let k=1;k<=100;k++){stepE(100);h.push([k*100,+cl.toFixed(4),+cd.toFixed(5)])}return{ni,nj,h}});
for(const res of ['0','1','3'])await run('eum'+res,{solver:'e',naca:'0012',al:'1.25',wall:'slip',res},()=>{paused=true;reset();for(let k=0;k<100;k++)stepE(100);return{ni,nj,cl,cd}});
for(const al of [0,2,4,6,8,10])for(const [m,o] of [['no',{}],['slip',{wall:'slip'}],['pot',{solver:'p',wall:'slip'}]])
 await run('pol_'+m+al,{naca:'0012',al:''+al,...o},()=>{if(pot)return new Promise(r=>setTimeout(()=>r({cl,cd,cm}),2500));paused=true;reset();let s=[0,0,0];while(time<80){step();if(time>40){s[0]+=cl;s[1]+=cd;s[2]++}}return{cl:s[0]/s[2],cd:s[1]/s[2],cm}});
await run('cm0',{solver:'p',wall:'slip',al:'0'},()=>new Promise(r=>setTimeout(()=>r({cl,cd,cm,xcp:xcp()}),2500)));
// frecuencia en el eje de la estela y fuera de el, a 1,2 y 0,24 del centro del cilindro
await run('sonda',{shape:'cyl',al:'0',nu:'-2.40'},()=>{paused=true;reset();const cel=(x,y)=>{let m=1e9,q=0;for(let j=0;j<nj;j++)for(let i=0;i<ni;i++){const k=(i+1)%ni,a=(X[j][i]+X[j][k]+X[j+1][i]+X[j+1][k])/4,b=(Y[j][i]+Y[j][k]+Y[j+1][i]+Y[j+1][k])/4,d=Math.hypot(a-x,b-y);if(d<m){m=d;q=j*ni+i}}return q};
 const A=cel(1.2,0),B=cel(1.2,.24),h=[];while(time<100){step();if(time>60)h.push([time,cl,Math.hypot(u[A],v[A]),Math.hypot(u[B],v[B])])}
 const f=k=>{const m=h.reduce((a,q)=>a+q[k],0)/h.length,t=[];for(let i=1;i<h.length;i++)if(h[i-1][k]<m&&h[i][k]>=m)t.push(h[i][0]);return(t.length-1)/(t[t.length-1]-t[0])*LR/U};return{St_Cl:f(1),St_V_eje:f(2),St_V_fuera:f(3)}});
await b.close()})()

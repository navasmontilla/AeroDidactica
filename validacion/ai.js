// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Arranque impulsivo. uso: node ai.js "<hash>" TE salida.json [R10]
const {chromium}=require('playwright');
const [cfg,TE,out,R10]=[process.argv[2],+process.argv[3],process.argv[4],process.argv[5]];
(async()=>{const b=await chromium.launch(),p=await b.newPage();
await p.goto('file://'+require('path').resolve(__dirname,'../aerodidactica.html')+'#'+cfg);await p.waitForTimeout(700);
const r=await p.evaluate(([TE,R10])=>{
 if(R10)mesh=eval('('+mesh.toString().replace('aiOn()?30:10','10')+')');
 paused=true;reset();while(time<TE-1e-9){step();aiRec()}
 const te=aiTE(),R=Math.max(...X[nj].map((x,i)=>Math.hypot(x,Y[nj][i])));
 return{A:aiFit(),R,ni,nj,H:aiH.map(q=>[q[0],q[1],q[3],q[4],q[5]==null?null:(q[5]-te[0])*Math.cos(al)+(q[6]-te[1])*Math.sin(al)])}},[TE,R10]);
require('fs').writeFileSync(out,JSON.stringify(r));
const W=s=>1-.165*Math.exp(-.0455*s)-.335*Math.exp(-.3*s);
console.log(out,'R',r.R.toFixed(1),'A',r.A.toFixed(4),'malla',r.ni+'x'+r.nj);
for(const sv of [1,2,4,6,10,15,20,30,50]){const q=r.H.reduce((a,b)=>Math.abs(2*b[0]-sv)<Math.abs(2*a[0]-sv)?b:a);
 console.log(' s',sv,'Cl/A',(q[1]/r.A).toFixed(3),'W',W(sv).toFixed(3),'Gcer',(+q[2]).toFixed(4),'Gtot',(+q[3]).toFixed(4),'ratio%',(100*q[3]/q[2]).toFixed(2),'xv',q[4]==null?'-':(+q[4]).toFixed(3))}
await b.close()})()

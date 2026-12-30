// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Longitud de la burbuja de recirculacion del cilindro a Re = 40 y 20 (validacion, seccion 1)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();for(const nu of ['-2','-1.699'])for(const res of [0,2,4,5]){const p=await b.newPage();await p.goto('file://'+require('path').resolve(__dirname,'../aerodidactica.html')+'#shape=cyl&dc=0.4&al=0&solver=i&nu='+nu+'&res='+res+'&wall=no&k=sl');await p.waitForTimeout(400);
console.log(nu,await p.evaluate(()=>{paused=true;reset();while(time<48)step();const L=.4;let a=null,Lr=0,x0=0,h=0;for(let j=0;j<nj;j++){const c=j*ni,U_=(u[c]+u[c+ni-1])/2,x=((X[j][0]+X[j+1][0])/2-L/2)/L;if(U_<0)Lr=x;if(a&&a[1]<0&&U_>=0){x0=a[0]+(x-a[0])*(-a[1])/(U_-a[1]);h=x-a[0]}a=[x,U_]}return JSON.stringify({ni,nj,cd:+cd.toFixed(4),celda:+Lr.toFixed(3),interp:+x0.toFixed(3),tam:+h.toFixed(3)})}));await p.close()}await b.close()})()

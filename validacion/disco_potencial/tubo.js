// AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
// SPDX-License-Identifier: GPL-3.0-only
// Tubo de corriente del disco potencial: balances al alejar las caras. uso: node tubo.js salida.json
const {chromium}=require('playwright');const fs=require('fs');const OUT=process.argv[2]||'rtubo.json';
const PAGE='file://'+require('path').resolve(__dirname,'../../aerodidactica.html')+'#shape=disk&solver=p&U=1&res=2&fld=v&k=tc&dm=h&dct=1';
(async()=>{const b=await chromium.launch();const pg=await b.newPage();const err=[];pg.on('pageerror',e=>err.push(e.message));
 await pg.goto(PAGE);await pg.waitForTimeout(2000);const res=[];
 for(const [dm,ct] of [['h',1],['h',2],['t',0.6],['t',0.89]]){
  const r=await pg.evaluate(([dm,ct])=>{paused=true;$('dm').value=dm;$('dct').value=ct;read();potKey='';stepPot();const out=[];
   for(const s of [10,35,45,55,65,79,90,100]){$('tci').value=s;$('tco').value=s;tcRes=null;const r=tcCompute();const q=r.q,qU=q*U;
    out.push({d:-r.fi.x,Qin:r.fi.m,Qout:r.fo.m,pin:r.fi.pm/q,pout:r.fo.pm/q,P:r.P/qU,bal:(r.dEk+r.dPw)/qU,dEk:r.dEk/qU,dPw:r.dPw/qU,T:r.T/q,Td:r.Td/q,dMx:r.dMx/q,Ff:r.Ff/q,Fl:r.Fl/q,Yin:r.fi.Y,Yout:r.fo.Y})}
   return {dm,ct,ud:dskM.ud,out}},[dm,ct]);res.push(r);
  console.log(dm,ct);for(const o of r.out)console.log('  d',o.d.toFixed(1),'Q',o.Qin.toFixed(5),o.Qout.toFixed(5),'p',o.pin.toFixed(4),o.pout.toFixed(4),'| P',o.P.toFixed(4),'bal',o.bal.toFixed(4),'dEk',o.dEk.toFixed(4),'('+(100*o.dEk/o.P).toFixed(1)+'%)','| T',o.T.toFixed(4),'Td',o.Td.toFixed(4),'dMx',o.dMx.toFixed(4),'('+(100*o.dMx/o.T).toFixed(1)+'%) Ff',o.Ff.toFixed(4),'Fl',o.Fl.toFixed(5))}
 fs.writeFileSync(OUT,JSON.stringify(res));console.log(err);await b.close()})();

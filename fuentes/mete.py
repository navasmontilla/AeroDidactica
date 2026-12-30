# AeroDidactica. Autores: A. Navas Montilla y P. Valles Olivan
# SPDX-License-Identifier: GPL-3.0-only
# mete el nucleo compilado y el puente (puente.js) en la pagina
import base64,re
p='../aerodidactica.html';s=open(p).read();b=base64.b64encode(open('nucleo.wasm','rb').read()).decode()
s=re.sub(r"const NUCLEO='[^']*';",lambda m:"const NUCLEO='"+b+"';",s,count=1)
i=s.index('/*PUENTE-INI*/')+len('/*PUENTE-INI*/');j=s.index('/*PUENTE-FIN*/');s=s[:i]+'\n'+open('puente.js').read()+s[j:]
open(p,'w').write(s);print('pagina actualizada:',len(b)//1024,'kB de nucleo,',len(s)//1024,'kB en total')

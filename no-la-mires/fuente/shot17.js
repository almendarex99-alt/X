// node shot16.js t "[x,y,z]" zoom out.jpg  -> fotograma con DBGZ
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const [t,at,z,out]=process.argv.slice(2);const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log('LOG',m.text()));
await p.goto('file://'+path.join(__dirname,'index_x5.html')+'?v=s17');await p.evaluate(()=>window.ready);await p.evaluate(()=>document.fonts.load('64px VT'));
const d=await p.evaluate(([t,at,z])=>{if(at!=='-')window.DBGZ={at:JSON.parse(at),z:+z};render(+t,false);return document.getElementById('c').toDataURL('image/jpeg',.9)},[t,at,z]);
fs.writeFileSync(out,Buffer.from(d.split(',')[1],'base64'));await b.close()})();

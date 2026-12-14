// node dbg11.js "js expression returning a canvas" out.png
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const [expr,out]=process.argv.slice(2);const br=await chromium.launch({args:['--allow-file-access-from-files']});const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log('LOG',m.text()));
  await p.goto('file://'+path.join(__dirname,'index_x5.html')+'?v=s11');await p.evaluate(()=>window.ready);
  const d=await p.evaluate(e=>{const c=eval(e);return c.toDataURL('image/png')},expr);fs.writeFileSync(out,Buffer.from(d.split(',')[1],'base64'));await br.close()})();

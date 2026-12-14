// node dbgx.js out.jpg "js code using g (canvas ctx of #c)" -> runs code and saves canvas
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{const [out,code]=process.argv.slice(2);const br=await chromium.launch({args:['--allow-file-access-from-files']});
  const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{const s=m.text();if(!s.startsWith('LOG'))console.log(s)});
  await p.goto('file://'+path.join(__dirname,'index_x5.html')+'?v='+(process.env.V||'s7'));await p.evaluate(()=>window.ready);
  const d=await p.evaluate(code=>{const cv=document.getElementById('c'),g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);eval(code);return cv.toDataURL('image/jpeg',.9)},code);
  fs.writeFileSync(out,Buffer.from(d.split(',')[1],'base64'));await br.close()})();

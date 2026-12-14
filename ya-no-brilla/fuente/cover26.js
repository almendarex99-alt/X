// node frames.js preview v7 "t1,t2" | node frames.js video v7 out.mp4 | node frames.js cover v7 out.png
const {chromium}=require('playwright');const fs=require('fs');const {spawn}=require('child_process');const path=require('path');
(async()=>{
  const [mode,v,arg]=process.argv.slice(2);const b=await chromium.launch({args:['--allow-file-access-from-files']});
  const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>console.log('LOG',m.text()));
  await p.goto('file://'+path.join(__dirname,'index_x5.html')+'?v='+v);await p.evaluate(()=>window.ready);await p.evaluate(()=>Promise.all(['40px Hand','700 40px Hand','40px Kid','700 40px Inter','500 40px Inter','64px VT','100px Anton','700 40px EBG','italic 700 40px EBG','40px Bask','700 40px Bask','italic 40px Bask'].map(f=>document.fonts.load(f))));
  const DUR=await p.evaluate(()=>window.DUR);
  fs.writeFileSync(path.join(__dirname,v+'_cues.json'),JSON.stringify({dur:DUR,cues:await p.evaluate(()=>window.CUES)}));
  const grab=async(t,c,fmt='image/jpeg')=>Buffer.from((await p.evaluate(([t,c,f])=>{render(t,c);return document.getElementById('c').toDataURL(f,.93)},[t,c,fmt])).split(',')[1],'base64');
  await p.evaluate(()=>{window.FACE_DY=150});fs.writeFileSync(arg,await grab(await p.evaluate(()=>window.COVER_T),true,'image/png'));await b.close()})();

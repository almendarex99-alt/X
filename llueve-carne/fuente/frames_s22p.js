// render paralelo por tramos: node frames_nbp.js inicio fin salida.mp4
const {chromium}=require('playwright');const {spawn}=require('child_process');const path=require('path');
(async()=>{const [a,b,out]=process.argv.slice(2).map((v,i)=>i<2?+v:v);const br=await chromium.launch({args:['--allow-file-access-from-files']});
  const p=await br.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
  await p.goto('file://'+path.join(__dirname,'index_x5.html')+'?v=s22');await p.evaluate(()=>window.ready);await p.evaluate(()=>Promise.all(['40px Hand','700 40px Hand','40px Kid','700 40px Inter','500 40px Inter','64px VT','100px Anton','700 40px EBG','italic 700 40px EBG','700 40px Bask','italic 400 40px Bask','400 40px Bask'].map(f=>document.fonts.load(f))));
  const fps=30;const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',String(fps),'-i','-','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
  const t0=Date.now();for(let i=a;i<b;i++){const d=await p.evaluate(t=>{render(t,false);return document.getElementById('c').toDataURL('image/jpeg',.93)},i/fps);const buf=Buffer.from(d.split(',')[1],'base64');if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r));if((i-a)%600===0)console.log(out,i,((Date.now()-t0)/1000).toFixed(0)+'s')}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));await br.close();console.log('done',out)})();

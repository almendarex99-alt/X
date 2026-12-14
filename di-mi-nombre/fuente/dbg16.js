const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch({args:['--allow-file-access-from-files']});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+path.join(__dirname,'index_x5.html')+'?v=s16');await p.evaluate(()=>window.ready);
console.log(await p.evaluate(process.argv[2]));await b.close()})();

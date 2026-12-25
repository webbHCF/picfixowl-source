// Regression E2E: upload -> preview(filename/size) -> Done button -> download, all 12 tools.
import {createServer} from 'node:http';import {readFileSync,existsSync} from 'node:fs';import {join,extname} from 'node:path';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
let chromium;
try{({chromium}=require('playwright-core'));}catch{({chromium}=require('playwright-core'));}
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.xml':'text/xml','.txt':'text/plain','.webmanifest':'application/manifest+json','.ico':'image/x-icon'};
const server=createServer((req,res)=>{let p=decodeURIComponent(new URL(req.url,'http://x').pathname);
 let f=join('dist',p);if(p.endsWith('/'))f=join(f,'index.html');else if(!extname(p)&&existsSync(f+'.html'))f+='.html';
 if(!existsSync(f)){res.writeHead(404);return res.end('nf');}
 res.writeHead(200,{'content-type':types[extname(f)]||'application/octet-stream'});res.end(readFileSync(f));});
await new Promise(r=>server.listen(0,r));const base=`http://127.0.0.1:${server.address().port}`;
// 64x64 red PNG
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAl0lEQVR4nO3QMREAIAzAwOpkwb+KIuMHMvyey+y5+7PRAVoDdIDWAB2gNUAHaA3QAVoDdIDWAB2gNUAHaA3QAVoDdIDWAB2gNUAHaA3QAVoDdIDWAB2gNUAHaA3QAVoDdIDWAB2gNUAHaA3QAVoDdIDWAB2gNUAHaA3QAVoDdIDWAB2gNUAHaA/gcXKGetr30AAAAABJRU5ErkJggg==','base64');
const file={name:'test.png',mimeType:'image/png',buffer:png};
const tools=['compress','resize','crop','convert','rotate','add-text','blur','remove-exif','collage','id-photo','meme','colour-picker'];
const browser=await chromium.launch();let fail=0;
for(const tool of tools){
 const page=await browser.newPage({acceptDownloads:true});
 try{
  await page.goto(`${base}/tools/${tool}`,{waitUntil:'domcontentloaded'});
  await page.setInputFiles('#fileInput',tool==='collage'?[file,file]:file);
  await page.waitForSelector('.file-preview figcaption',{timeout:5000});
  const cap=await page.textContent('.file-preview figcaption');
  if(!cap.includes('test.png'))throw new Error('preview filename missing: '+cap);
  if(tool==='colour-picker'){
   await page.waitForSelector('.swatch',{timeout:5000});
  }else{
   const btn=page.locator('#actions button.primary');
   await btn.waitFor({state:'visible',timeout:5000}); // 🔴 regression: button vanished after upload
   if(tool==='blur'){const box=await page.locator('.preview-canvas').boundingBox();
    await page.mouse.move(box.x+10,box.y+10);await page.mouse.down();await page.mouse.move(box.x+40,box.y+40);await page.mouse.up();}
   const [dl]=await Promise.all([page.waitForEvent('download',{timeout:10000}),btn.click()]);
   const path=await dl.path();if(!path)throw new Error('no download file');
   console.log('OK',tool,'download',dl.suggestedFilename());
  }
  if(tool==='colour-picker')console.log('OK',tool,'palette');
 }catch(e){fail++;console.log('FAIL',tool,e.message);}
 await page.close();
}
// batch ZIP: compress 2 files -> zip download
try{const page=await browser.newPage({acceptDownloads:true});
 await page.goto(`${base}/tools/compress`,{waitUntil:'domcontentloaded'});
 await page.setInputFiles('#fileInput',[file,{...file,name:'test2.png'}]);
 const [dl]=await Promise.all([page.waitForEvent('download',{timeout:10000}),page.locator('#goBtn').click()]);
 if(dl.suggestedFilename()!=='picfixowl.zip')throw new Error('expected zip, got '+dl.suggestedFilename());
 console.log('OK batch ZIP');await page.close();
}catch(e){fail++;console.log('FAIL batch ZIP',e.message);}
await browser.close();server.close();
console.log(`E2E tools: ${tools.length+1-fail}/${tools.length+1} passed`);process.exit(fail?1:0);

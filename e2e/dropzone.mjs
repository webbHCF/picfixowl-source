// Regression E2E (指揮台 #2/#14): drop zone click opens file chooser;
// multi-file selection for batch + collage, including appending a second selection.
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
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAl0lEQVR4nO3QMREAIAzAwOpkwb+KIuMHMvyey+y5+7PRAVoDdIDWAB2gNUAHaA3QAVoDdIDWAB2gNUAHaA3QAVoDdIDWAB2gNUAHaA3QAVoDdIDWAB2gNUAHaA3QAVoDdIDWAB2gNUAHaA3QAVoDdIDWAB2gNUAHaA/gcXKGetr30AAAAABJRU5ErkJggg==','base64');
const mk=n=>({name:n,mimeType:'image/png',buffer:png});
const browser=await chromium.launch();let fail=0;
const check=async(name,fn)=>{try{await fn();console.log('OK',name);}catch(e){fail++;console.log('FAIL',name,e.message);}};
const previews=page=>page.locator('.file-preview').count();
// 1. Homepage drop zone click -> file chooser -> pick 2 -> choose tool -> files carried over
await check('homepage dropzone click opens chooser + carries 2 files to compress',async()=>{
 const page=await browser.newPage({acceptDownloads:true});
 await page.goto(base+'/',{waitUntil:'domcontentloaded'});
 const [chooser]=await Promise.all([page.waitForEvent('filechooser',{timeout:5000}),page.click('#homeDrop')]);
 if(!chooser.isMultiple())throw new Error('homepage chooser is not multiple');
 await chooser.setFiles([mk('a.png'),mk('b.png')]);
 await page.waitForSelector('#homePicked:not([hidden])',{timeout:5000});
 const title=await page.textContent('#homePickedTitle');
 if(!title.includes('2'))throw new Error('picked title missing count: '+title);
 await page.click('#homePickedTools a[href="/tools/compress"]');
 await page.waitForSelector('.file-preview',{timeout:5000});
 if(await previews(page)!==2)throw new Error('expected 2 previews after carry-over, got '+await previews(page));
 const [dl]=await Promise.all([page.waitForEvent('download',{timeout:10000}),page.click('#goBtn')]);
 if(dl.suggestedFilename()!=='picfixowl.zip')throw new Error('expected zip, got '+dl.suggestedFilename());
 await page.close();});
// 2. Batch (compress): static multiple attr, zone click chooser, 2 files, append 1 more -> ZIP
await check('compress multi-file via dropzone click + append',async()=>{
 const page=await browser.newPage({acceptDownloads:true});
 await page.goto(base+'/tools/compress',{waitUntil:'domcontentloaded'});
 if(await page.getAttribute('#fileInput','multiple')===null)throw new Error('fileInput missing multiple attribute');
 const [c1]=await Promise.all([page.waitForEvent('filechooser',{timeout:5000}),page.click('#dropzone b')]);
 if(!c1.isMultiple())throw new Error('compress chooser is not multiple');
 await c1.setFiles([mk('a.png'),mk('b.png')]);
 await page.waitForSelector('.file-preview',{timeout:5000});
 if(await previews(page)!==2)throw new Error('expected 2 previews, got '+await previews(page));
 const [c2]=await Promise.all([page.waitForEvent('filechooser',{timeout:5000}),page.click('#dropzone b')]);
 await c2.setFiles([mk('c.png')]);
 await page.waitForFunction(()=>document.querySelectorAll('.file-preview').length===3,{timeout:5000});
 const [dl]=await Promise.all([page.waitForEvent('download',{timeout:10000}),page.click('#goBtn')]);
 if(dl.suggestedFilename()!=='picfixowl.zip')throw new Error('expected zip, got '+dl.suggestedFilename());
 await page.close();});
// 3. Collage: multiple attr, zone click chooser, 2 files, append 1 -> collage download
await check('collage multi-file via dropzone click + append',async()=>{
 const page=await browser.newPage({acceptDownloads:true});
 await page.goto(base+'/tools/collage',{waitUntil:'domcontentloaded'});
 if(await page.getAttribute('#fileInput','multiple')===null)throw new Error('collage fileInput missing multiple attribute');
 const [c1]=await Promise.all([page.waitForEvent('filechooser',{timeout:5000}),page.click('#dropzone b')]);
 if(!c1.isMultiple())throw new Error('collage chooser is not multiple');
 await c1.setFiles([mk('a.png'),mk('b.png')]);
 await page.waitForSelector('.file-preview',{timeout:5000});
 if(await previews(page)!==2)throw new Error('expected 2 previews, got '+await previews(page));
 const [c2]=await Promise.all([page.waitForEvent('filechooser',{timeout:5000}),page.click('#dropzone b')]);
 await c2.setFiles([mk('c.png')]);
 await page.waitForFunction(()=>document.querySelectorAll('.file-preview').length===3,{timeout:5000});
 const [dl]=await Promise.all([page.waitForEvent('download',{timeout:10000}),page.click('#goBtn')]);
 if(dl.suggestedFilename()!=='collage.jpg')throw new Error('expected collage.jpg, got '+dl.suggestedFilename());
 await page.close();});
// 4. Single-file tool stays single
await check('crop stays single-file',async()=>{
 const page=await browser.newPage();
 await page.goto(base+'/tools/crop',{waitUntil:'domcontentloaded'});
 if(await page.getAttribute('#fileInput','multiple')!==null)throw new Error('crop should not be multiple');
 await page.close();});
await browser.close();server.close();
console.log(`E2E dropzone: ${4-fail}/4 passed`);process.exit(fail?1:0);

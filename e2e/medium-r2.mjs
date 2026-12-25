// Regression E2E R2 Medium M1-M4.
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
const file={name:'test.png',mimeType:'image/png',buffer:png};
const browser=await chromium.launch();let fail=0;
const check=async(name,fn)=>{try{await fn();console.log('OK',name);}catch(e){fail++;console.log('FAIL',name,e.message);}};
const noDownload=async(page,action)=>{let dl=false;const h=()=>dl=true;page.on('download',h);
 await action();await page.waitForTimeout(800);page.off('download',h);if(dl)throw new Error('unexpected silent download');};
// M1 resize Done no file -> message (chooser opens; dismiss via filechooser event)
await check('M1 resize empty Done message',async()=>{const page=await browser.newPage();
 await page.goto(`${base}/tools/resize`,{waitUntil:'domcontentloaded'});
 page.on('filechooser',async fc=>{/* leave unchosen */});
 await page.locator('#goBtn').click();await page.waitForTimeout(300);
 const st=await page.textContent('#status');if(!/choose an image first/i.test(st))throw new Error('status='+st);
 // empty width with file -> badSize, no download
 await page.setInputFiles('#fileInput',file);await page.waitForTimeout(300);
 await page.fill('#c-w','');
 await noDownload(page,()=>page.locator('#goBtn').click());
 const st2=await page.textContent('#status');if(!/above 0/i.test(st2))throw new Error('status2='+st2);
 await page.close();});
// M2 compress target 0 -> message, no download
await check('M2 compress 0 no silent download',async()=>{const page=await browser.newPage({acceptDownloads:true});
 await page.goto(`${base}/tools/compress`,{waitUntil:'domcontentloaded'});
 await page.setInputFiles('#fileInput',file);await page.waitForTimeout(300);
 await page.fill('#c-target','0');
 await noDownload(page,()=>page.locator('#goBtn').click());
 const st=await page.textContent('#status');if(!/target size between 10 and 20000/i.test(st))throw new Error('status='+st);
 await page.close();});
// M3 palette download button downloads PNG
await check('M3 palette download',async()=>{const page=await browser.newPage({acceptDownloads:true});
 await page.goto(`${base}/tools/colour-picker`,{waitUntil:'domcontentloaded'});
 await page.setInputFiles('#fileInput',file);
 await page.waitForSelector('#paletteDownload',{timeout:5000});
 const [dl]=await Promise.all([page.waitForEvent('download',{timeout:10000}),page.locator('#paletteDownload').click()]);
 if(dl.suggestedFilename()!=='picfixowl-palette.png')throw new Error('got '+dl.suggestedFilename());
 await page.close();});
// M4 search empty state + clear (EN + 繁)
for(const [path,txt] of [['/','No tools match'],['/zh-hant/','冇工具符合']])
 await check('M4 search empty '+path,async()=>{const page=await browser.newPage();
  await page.goto(base+path,{waitUntil:'domcontentloaded'});
  await page.fill('#search','zzzznope');await page.waitForTimeout(300);
  const vis=await page.locator('#searchEmpty').isVisible();if(!vis)throw new Error('empty state hidden');
  const t=await page.textContent('#searchEmpty');if(!t.includes(txt))throw new Error('text='+t);
  await page.locator('#clearSearch').click();await page.waitForTimeout(200);
  if(await page.locator('#searchEmpty').isVisible())throw new Error('still visible after clear');
  const cards=await page.locator('.card[data-search]:visible').count();if(cards<12)throw new Error('cards='+cards);
  await page.close();});
await browser.close();server.close();
console.log(`E2E medium-r2: ${5-fail}/5 passed`);process.exit(fail?1:0);

// E2E smoke: serve dist/ locally, fetch key pages in 3 languages.
import {createServer} from 'node:http';import {readFileSync,existsSync} from 'node:fs';import {join,extname} from 'node:path';
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.xml':'text/xml','.txt':'text/plain','.webmanifest':'application/manifest+json','.ico':'image/x-icon'};
const server=createServer((req,res)=>{let p=decodeURIComponent(new URL(req.url,'http://x').pathname);
 let f=join('dist',p);if(p.endsWith('/'))f=join(f,'index.html');else if(!extname(p)&&existsSync(f+'.html'))f+='.html';
 if(!existsSync(f)){res.writeHead(404);return res.end('nf');}
 res.writeHead(200,{'content-type':types[extname(f)]||'application/octet-stream'});res.end(readFileSync(f));});
await new Promise(r=>server.listen(0,r));const base=`http://127.0.0.1:${server.address().port}`;
const paths=['/','/zh-hant/','/zh-hans/','/tools/compress','/tools/heic-to-jpg','/zh-hant/tools/compress-to-100kb','/zh-hans/tools/blur-faces-in-photo','/tools/custom-palette-size','/about','/zh-hant/privacy','/faq','/sitemap.xml','/robots.txt','/manifest.webmanifest','/og.png','/assets/app.js','/assets/style.css'];
let fail=0;
for(const p of paths){const r=await fetch(base+p);const body=await r.text();
 const ok=r.status===200&&(p.endsWith('.png')||p==='/robots.txt'||body.length>50);
 console.log(ok?'OK':'FAIL',p,r.status,body.length);if(!ok)fail++;
 if(p==='/'&&!body.includes('Drop it. Fixed.')){console.log('FAIL homepage tagline');fail++;}
 if(p==='/tools/compress'&&!body.includes('dropzone')){console.log('FAIL tool dropzone');fail++;}}
server.close();console.log(`E2E smoke: ${paths.length-fail}/${paths.length} passed`);process.exit(fail?1:0);

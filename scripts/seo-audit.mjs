// SEO audit over dist/ (prod build). Usage: node scripts/seo-audit.mjs
import {readFileSync,existsSync,readdirSync,statSync} from 'node:fs';import {join} from 'node:path';
const SITE=process.env.SITE_URL||'https://picfixowl.com';
const errs=[],warns=[],titles=new Map(),descs=new Map();let pages=0;
function walk(d){return readdirSync(d).flatMap(f=>{const p=join(d,f);return statSync(p).isDirectory()?walk(p):[p];});}
for(const f of walk('dist').filter(f=>f.endsWith('.html'))){
 pages++;const h=readFileSync(f,'utf8');
 const title=(h.match(/<title>([^<]*)<\/title>/)||[])[1]||'';
 const desc=(h.match(/<meta name="description" content="([^"]*)"/)||[])[1]||'';
 if(!title)errs.push(`${f} no title`);
 if(titles.has(title))errs.push(`dup title ${title}`);else titles.set(title,f);
 if(!desc)errs.push(`${f} no desc`);
 if(descs.has(desc))errs.push(`dup desc ${f}`);else descs.set(desc,f);
 for(const t of ['canonical','hreflang="en"','hreflang="zh-Hant"','hreflang="zh-Hans"','hreflang="x-default"','og:title','og:image','og:locale','twitter:card','application/ld+json'])
  if(!h.includes(t))errs.push(`${f} missing ${t}`);
 if((h.match(/<h1[\s>]/g)||[]).length!==1)errs.push(`${f} H1 count`);
 if(/lorem|TODO|FIXME/.test(h))errs.push(`${f} placeholder`);
 for(const m of h.matchAll(/<img[^>]*>/g))if(!/alt="/.test(m[0]))errs.push(`${f} img no alt`);
 for(const m of h.matchAll(/href="(\/[^"#?]*)"/g)){const p=m[1];
  if(/\.(svg|xml|txt|webmanifest|ico|png|css|js)$/.test(p)){if(!existsSync(join('dist',p)))errs.push(`${f} broken asset ${p}`);continue;}
  const cand=[join('dist',p+'.html'),join('dist',p,'index.html'),join('dist',p)];
  if(!cand.some(c=>existsSync(c)&&statSync(c).isFile()))errs.push(`${f} broken link ${p}`);}
}
for(const f of ['robots.txt','sitemap.xml','ads.txt','manifest.webmanifest','favicon.ico','favicon.svg','apple-touch-icon.png','og.png','_worker.js','sw.js','icons/icon-192.png','icons/icon-512.png','icons/logo.svg','icons/logo-dark.svg','icons/pasteowl.svg'])
 if(!existsSync(join('dist',f)))errs.push(`missing dist/${f}`);
console.log(`SEO audit: ${pages} pages, ${errs.length} errors, ${warns.length} warnings`);
errs.slice(0,40).forEach(e=>console.log('ERR',e));warns.slice(0,20).forEach(w=>console.log('WARN',w));
process.exit(errs.length?1:0);

// PicFixOwl worker: www->apex, language alias 301s, localized 404,
// security headers, POST /api/count anonymous aggregate stub (D1 if bound).
export const TOOLS=['compress','resize','crop','convert','rotate','add-text','blur','remove-exif','collage','id-photo','meme','colour-picker','remove-background'];
export const LANGS=['en','zh-hant','zh-hans'];
export const LANG_ALIASES={en:'','en-us':'','en-gb':'',zh:'/zh-hant','zh-hk':'/zh-hant','zh-tw':'/zh-hant',tc:'/zh-hant','zh-cn':'/zh-hans',sc:'/zh-hans'};
export function languageAliasPath(pathname){
 const m=pathname.match(/^\/([^/]+)(\/.*)?$/);
 if(!m||!(m[1] in LANG_ALIASES))return null;
 const rest=m[2]??'',prefix=LANG_ALIASES[m[1]];
 if(!rest||rest==='/')return prefix+'/';
 return prefix+rest;
}
export function redirectTarget(url){
 const u=new URL(url);let changed=false;
 if(u.hostname.startsWith('www.')){u.hostname=u.hostname.slice(4);changed=true;}
 const alias=languageAliasPath(u.pathname);
 if(alias!==null&&alias!==u.pathname){u.pathname=alias;changed=true;}
 return changed?u.toString():null;
}
export function notFoundPath(pathname){
 if(pathname.startsWith('/zh-hant/'))return '/zh-hant/404';
 if(pathname.startsWith('/zh-hans/'))return '/zh-hans/404';
 return '/404';
}
export function validateCount(body){
 if(!body||typeof body!=='object')return null;
 const {tool,lang}=body;
 if(!TOOLS.includes(tool)||!LANGS.includes(lang))return null;
 return {tool,lang};
}
export const SCHEMA_SQL=`CREATE TABLE IF NOT EXISTS tool_usage (tool TEXT NOT NULL, lang TEXT NOT NULL, day TEXT NOT NULL, count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (tool, lang, day))`;
export const COUNT_SQL=`INSERT INTO tool_usage (tool, lang, day, count) VALUES (?1, ?2, ?3, 1) ON CONFLICT(tool, lang, day) DO UPDATE SET count = count + 1`;
// Remove-background pages need cross-origin isolation: @imgly/background-removal sets
// ort.env.wasm.numThreads=hardwareConcurrency, and threaded WASM needs SharedArrayBuffer.
// Without COOP/COEP the session fails on iOS Safari ([model]) while Chrome falls back
// single-threaded. Model/library loads are CORS fetch/import (COEP-exempt); scope the
// headers to bg pages only so ads/embeds elsewhere are untouched.
// ORT loads its wasm glue by dynamic-importing a blob: URL built from fetched chunks
// (env.wasm.wasmPaths={mjs:blob,wasm:blob}) and fetches the wasm blob: CSP must allow
// blob: in script-src + connect-src or session creation dies [model] (v0.1.20 cloud).
export function isRemoveBgPath(pathname){
 return /^\/(zh-hant\/|zh-hans\/)?tools\/remove-background(-[a-z-]+)?(\.html)?\/?$/.test(pathname);
}
// Phone v0.1.21 (#71): ORT/library glue uses eval/new Function during session setup;
// 'wasm-unsafe-eval' alone does not cover it on Safari -> CSP blocks, [model] fail.
// Allow 'unsafe-eval' ONLY on remove-background pages; every other page keeps the
// stricter policy.
export function cspFor(pathname=''){
 const evalPart=isRemoveBgPath(pathname)?" 'unsafe-eval'":'';
 return "default-src 'self'; script-src 'self' blob: 'unsafe-inline' 'wasm-unsafe-eval'"+evalPart+" https://cdn.jsdelivr.net https://staticimgly.com https://pagead2.googlesyndication.com https://static.cloudflareinsights.com https://*.google.com https://*.gstatic.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self' data: https://*.gstatic.com; connect-src 'self' blob: https://cdn.jsdelivr.net https://staticimgly.com https://cloudflareinsights.com https://*.google.com https://*.googlesyndication.com; frame-src https://*.google.com https://*.googlesyndication.com; worker-src 'self' blob: https://cdn.jsdelivr.net; manifest-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self'";}
const CSP=cspFor('');
function secure(res,pathname=''){
 const out=new Response(res.body,res),h=out.headers;
 if(isRemoveBgPath(pathname)){
  h.set('Cross-Origin-Opener-Policy','same-origin');
  h.set('Cross-Origin-Embedder-Policy','require-corp');
 }
 h.set('Strict-Transport-Security','max-age=31536000; includeSubDomains');
 h.set('Content-Security-Policy',cspFor(pathname));
 h.set('X-Frame-Options','SAMEORIGIN');
 h.set('Permissions-Policy','camera=(self), microphone=(), geolocation=()');
 h.set('X-Content-Type-Options','nosniff');
 h.set('Referrer-Policy','strict-origin-when-cross-origin');
 return out;
}
export default {async fetch(request,env){
 const target=redirectTarget(request.url);
 if(target)return secure(Response.redirect(target,301));
 const url=new URL(request.url);
 if(url.pathname==='/api/count'){
  if(request.method!=='POST')return secure(new Response('Method Not Allowed',{status:405}));
  let body=null;try{body=await request.json();}catch(e){}
  const v=validateCount(body);
  if(!v)return secure(new Response('Bad Request',{status:400}));
  if(env.DB){const day=new Date().toISOString().slice(0,10);
   await env.DB.prepare(SCHEMA_SQL).run();
   await env.DB.prepare(COUNT_SQL).bind(v.tool,v.lang,day).run();}
  return secure(new Response(null,{status:204}));
 }
 let res=await env.ASSETS.fetch(request);
 if(res.status===404){
  const nf=notFoundPath(url.pathname);
  const localized=await env.ASSETS.fetch(new Request(new URL(nf,url),request));
  if(localized.ok)res=new Response(localized.body,{status:404,headers:localized.headers});
 }
 return secure(res,url.pathname);
}};

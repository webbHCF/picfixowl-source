// PicFixOwl in-browser image engine. Nothing is uploaded.
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const lang=document.documentElement.lang.startsWith('zh-Hant')?'zh-hant':document.documentElement.lang.startsWith('zh')?'zh-hans':'en';
const T={en:{drop:'Drop your image here',choose:'or tap to choose a file',camera:'Take a photo',process:'Done — download',again:'Start again',warn:'Many files: processing in small batches to protect memory.',toomany:'Max 50 files, 50MB each.',heic:'Converting HEIC…',heicFail:'HEIC conversion failed in this browser. Try Safari, or convert on your iPhone first (Settings → Camera → Formats → Most Compatible).',heicNative:'Decoding HEIC on your device…',heicFallback:'Native HEIC decode unavailable — converting HEIC on your device (slower devices can take a few minutes)…',heicProgress:s=>` (${s}s elapsed — keep this tab open)`,picked:'Picked colour',palette:'Palette',paint:'Paint over the area to blur',click:'Click the photo to pick a colour',zip:'Download all as ZIP',fav:'Favourite',share:'Share link',copied:'Link copied',downloaded:'Downloaded',inside:'inside',undo:'Undo last stroke',faceGuide:'Face guide (preview only — not in the download): keep the head inside the oval.',collagePreview:'Collage preview',badSize:'Please enter a width and height above 0.',badFile:'That file could not be read as an image. Please choose a valid image file.',exifDone:'Done — metadata (including location) was removed by re-encoding.',live:'Live preview',noFile:'Please choose an image first — tap the big box or drop a file.',badTarget:'Please enter a target size between 10 and 20000 KB.',downloadPalette:'Download palette',noResults:'No tools match your search. Try “compress”, “resize” or “HEIC”.',clearSearch:'Clear search',badNumber:(a,b)=>`Please enter a number between ${a} and ${b}.`,rangeHint:(a,b)=>`Range: ${a}–${b}`,bgNotice:'First use downloads the AI model into your browser cache (about 44MB on phones, 88MB on desktop) — this can take a while on mobile data. Later uses reuse the cache; if your browser clears it, the model downloads again. Large photos are resized on your device before processing to avoid running out of memory. Your image is never uploaded.',bgLoading:'Loading AI model…',bgDownloading:p=>`Downloading AI model… ${p}%`,bgWorking:'Removing background on your device…',bgFail:'Background removal failed in this browser. Please try a recent Chrome, Edge or Safari, and check your connection for the first model download.',bgDone:(sec)=>`Background removed in ${sec}s, on your device — nothing was uploaded.`,bgPick:'Tap a subject in the picture, or use the list, to keep it. You can keep several. The largest subject is kept by default.',bgSubject:n=>`Subject ${n}`,bgDownload:'Download selected',bgCredit:'Powered by @imgly/background-removal (AGPL-3.0)',album:'Photo album',received:n=>`Photo received (${n}) — preparing preview…`,cancel:'Cancel',cancelled:'Cancelled. Your photo is still here — press Done to try again.',retry:'Try again',pickAnother:'Pick another photo',useIdPhoto:'Use ID photo tool instead',bgFailHelp:'We already retried with the smaller model. Check your connection (first use downloads about 44MB on phones), or try Safari / Chrome. You can also pick another photo or use another tool below — your photo was not uploaded.',bgRetry:'First try failed — retrying with the smaller model…',bgConsent:(mb)=>`The AI model (about ${mb}MB) is not downloaded yet. Download it now into your browser cache to remove the background? Your image is never uploaded.`,bgConsentYes:(mb)=>`Download model (${mb}MB) and continue`,bgConsentNo:'Not now',bgConsentDeclined:'Model download not started. Your photo is still here — press Done when you are ready to download the model.',sampleFail:'Sample photo could not be loaded. Please choose your own photo instead.'},
'zh-hant':{drop:'將圖片拖到這裡',choose:'或按此選擇檔案',camera:'拍照',process:'完成 — 下載',again:'重新開始',warn:'檔案較多：分批處理以保護記憶體。',toomany:'最多 50 個檔案，每個 50MB。',heic:'正在轉換 HEIC…',heicFail:'此瀏覽器未能轉換 HEIC。請試 Safari，或先在 iPhone 轉換（設定 → 相機 → 格式 → 最相容）。',heicNative:'正在你的裝置解碼 HEIC…',heicFallback:'原生 HEIC 解碼不可用 — 正在你的裝置轉換 HEIC（較慢裝置可能需時數分鐘）…',heicProgress:s=>`（已等 ${s} 秒 — 請保持此頁開啟）`,picked:'已取顏色',palette:'色板',paint:'塗抹要模糊的範圍',click:'按相片取色',zip:'全部下載 ZIP',fav:'收藏',share:'分享連結',copied:'連結已複製',downloaded:'已下載',inside:'內含',undo:'復原上一筆',faceGuide:'面框引導（只在預覽，不會出現在下載圖）：請將頭部置於橢圓框內。',collagePreview:'拼圖預覽',badSize:'請輸入大於 0 嘅闊度同高度。',badFile:'未能讀取該檔案為圖片，請選擇有效圖片檔案。',exifDone:'完成 — 已透過重新編碼移除 metadata（包括位置）。',live:'即時預覽',noFile:'請先選擇圖片 — 按大框或拖入檔案。',badTarget:'請輸入 10 至 20000 KB 之間嘅目標大小。',downloadPalette:'下載色板',noResults:'冇工具符合搜尋。試下「壓縮」、「調整尺寸」或「HEIC」。',clearSearch:'清除搜尋',badNumber:(a,b)=>`請輸入 ${a} 至 ${b} 之間嘅數值。`,rangeHint:(a,b)=>`範圍：${a}–${b}`,bgNotice:'首次使用會下載 AI 模型到瀏覽器 cache（手機約 44MB、桌面約 88MB）— 用流動數據可能需時。之後會重用 cache；如瀏覽器清走 cache，模型會再下載。大相會先在你的裝置縮小才處理，避免記憶體不足。你的圖片永遠不會上傳。',bgLoading:'載入 AI 模型中…',bgDownloading:p=>`下載 AI 模型中… ${p}%`,bgWorking:'正在你的裝置上去背…',bgFail:'此瀏覽器未能去背。請試較新的 Chrome、Edge 或 Safari，並檢查首次下載模型的網絡。',bgDone:(sec)=>`已在你的裝置完成去背（${sec} 秒）— 沒有上傳任何圖片。`,bgPick:'按圖片中的主體，或用下面清單選擇保留。可多選，預設保留最大主體。',bgSubject:n=>`主體 ${n}`,bgDownload:'下載已選主體',bgCredit:'由 @imgly/background-removal（AGPL-3.0）驅動',album:'相簿揀相',received:n=>`已收到相片（${n}）— 準備預覽中…`,cancel:'取消',cancelled:'已取消。相片仍在 — 按「完成」可再試。',retry:'再試一次',pickAnother:'揀另一張相',useIdPhoto:'改用證件相工具',bgFailHelp:'已自動用較細模型重試。請檢查網絡（手機首次使用下載約 44MB），或改用 Safari／Chrome。亦可揀另一張相或用下面其他工具 — 相片沒有上傳。',bgRetry:'第一次失敗 — 正在用較細模型重試…',bgConsent:(mb)=>`AI 模型（約 ${mb}MB）尚未下載。現在下載到瀏覽器 cache 去背嗎？你的圖片永遠不會上傳。`,bgConsentYes:(mb)=>`下載模型（${mb}MB）並繼續`,bgConsentNo:'暫時不要',bgConsentDeclined:'未開始下載模型。相片仍在 — 準備好下載模型時再按「完成」。',sampleFail:'未能載入範例相，請改揀自己的相片。'},
'zh-hans':{drop:'将图片拖到这里',choose:'或点此选择文件',camera:'拍照',process:'完成 — 下载',again:'重新开始',warn:'文件较多：分批处理以保护内存。',toomany:'最多 50 个文件，每个 50MB。',heic:'正在转换 HEIC…',heicFail:'此浏览器未能转换 HEIC。请试 Safari，或先在 iPhone 转换（设置 → 相机 → 格式 → 兼容性最佳）。',heicNative:'正在你的设备解码 HEIC…',heicFallback:'原生 HEIC 解码不可用 — 正在你的设备转换 HEIC（较慢设备可能需时数分钟）…',heicProgress:s=>`（已等 ${s} 秒 — 请保持此页开启）`,picked:'已取颜色',palette:'色板',paint:'涂抹要模糊的范围',click:'点照片取色',zip:'全部下载 ZIP',fav:'收藏',share:'分享链接',copied:'链接已复制',downloaded:'已下载',inside:'内含',undo:'撤销上一笔',faceGuide:'面框引导（只在预览，不会出现在下载图）：请将头部置于椭圆框内。',collagePreview:'拼图预览',badSize:'请输入大于 0 的宽度和高度。',badFile:'未能将该文件读取为图片，请选择有效图片文件。',exifDone:'完成 — 已通过重新编码移除 metadata（包括位置）。',live:'实时预览',noFile:'请先选择图片 — 点大框或拖入文件。',badTarget:'请输入 10 至 20000 KB 之间的目标大小。',downloadPalette:'下载色板',noResults:'没有工具符合搜索。试试「压缩」、「调整尺寸」或「HEIC」。',clearSearch:'清除搜索',badNumber:(a,b)=>`请输入 ${a} 至 ${b} 之间的数值。`,rangeHint:(a,b)=>`范围：${a}–${b}`,bgNotice:'首次使用会下载 AI 模型到浏览器 cache（手机约 44MB、桌面约 88MB）— 用移动数据可能需时。之后会重用 cache；如浏览器清走 cache，模型会再下载。大图会先在你的设备缩小才处理，避免内存不足。你的图片永远不会上传。',bgLoading:'加载 AI 模型中…',bgDownloading:p=>`下载 AI 模型中… ${p}%`,bgWorking:'正在你的设备上抠图…',bgFail:'此浏览器未能抠图。请试较新的 Chrome、Edge 或 Safari，并检查首次下载模型的网络。',bgDone:(sec)=>`已在你的设备完成抠图（${sec} 秒）— 没有上传任何图片。`,bgPick:'点图片中的主体，或用下面清单选择保留。可多选，默认保留最大主体。',bgSubject:n=>`主体 ${n}`,bgDownload:'下载已选主体',bgCredit:'由 @imgly/background-removal（AGPL-3.0）驱动',album:'相册选图',received:n=>`已收到照片（${n}）— 准备预览中…`,cancel:'取消',cancelled:'已取消。照片仍在 — 点「完成」可再试。',retry:'再试一次',pickAnother:'选另一张照片',useIdPhoto:'改用证件照工具',bgFailHelp:'已自动用较小模型重试。请检查网络（手机首次使用下载约 44MB），或改用 Safari／Chrome。也可以选另一张照片或用下面其他工具 — 照片没有上传。',bgRetry:'第一次失败 — 正在用较小模型重试…',bgConsent:(mb)=>`AI 模型（约 ${mb}MB）尚未下载。现在下载到浏览器 cache 抠图吗？你的图片永远不会上传。`,bgConsentYes:(mb)=>`下载模型（${mb}MB）并继续`,bgConsentNo:'暂时不要',bgConsentDeclined:'未开始下载模型。照片仍在 — 准备好下载模型时再点「完成」。',sampleFail:'未能加载示例图，请改选自己的照片。'}}[lang];
// header controls
try{const t=localStorage.getItem('picfixowl-theme');if(t)document.documentElement.dataset.theme=t;else if(matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.dataset.theme='dark';if(localStorage.getItem('picfixowl-font')==='large')document.documentElement.dataset.font='large';}catch(e){}
function syncHeaderPressed(){$('#fontBtn')?.setAttribute('aria-pressed',String(document.documentElement.dataset.font==='large'));$('#themeBtn')?.setAttribute('aria-pressed',String(document.documentElement.dataset.theme==='dark'));}
syncHeaderPressed();
$('#themeBtn')?.addEventListener('click',()=>{const d=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=d;syncHeaderPressed();try{localStorage.setItem('picfixowl-theme',d)}catch(e){}});
$('#fontBtn')?.addEventListener('click',()=>{const on=document.documentElement.dataset.font!=='large';if(on)document.documentElement.dataset.font='large';else delete document.documentElement.dataset.font;syncHeaderPressed();try{localStorage.setItem('picfixowl-font',on?'large':'')}catch(e){}});
const langSel=$('#langSel');
if(langSel){try{const saved=localStorage.getItem('picfixowl-lang');if(saved&&saved!==lang){/* keep page language; pill follows saved choice only as label seed */langSel.value=lang;}}catch(e){}
langSel.addEventListener('change',async()=>{try{localStorage.setItem('picfixowl-lang',langSel.value)}catch(e){}window.__picfixSaveControls?.();await window.__picfixSaveBgResult?.();if(window.__picfixFiles?.length)await stashFiles(window.__picfixFiles);const p=location.pathname.replace(/^\/(zh-hant|zh-hans)(?=\/|$)/,'')||'/';location.href=(langSel.value==='en'?'':'/'+langSel.value)+(p==='/'?'/':p)+location.search;});}
const btt=$('#backToTop');addEventListener('scroll',()=>btt?.classList.toggle('show',scrollY>400),{passive:true});
btt?.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
let deferredInstall;addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;const b=$('#installBtn');if(b)b.hidden=false;});
$('#installBtn')?.addEventListener('click',()=>deferredInstall?.prompt());
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
// favourites / recent / search (homepage + cards)
const store=(k,v)=>{try{v===undefined?0:localStorage.setItem(k,JSON.stringify(v));return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}};
$$('.favbtn').forEach(b=>{const slug=b.closest('[data-slug]')?.dataset.slug;const sync=()=>{const on=store('picfixowl-fav').includes(slug);b.textContent=on?'★':'☆';b.setAttribute('aria-pressed',on);};sync();
b.addEventListener('click',e=>{e.preventDefault();let f=store('picfixowl-fav');f=f.includes(slug)?f.filter(x=>x!==slug):[...f,slug];store('picfixowl-fav',f);sync();renderFav();});});
function renderFav(){const sec=$('#favSection'),grid=$('#favGrid');if(!sec)return;const f=store('picfixowl-fav');const cards=$$('.card[data-slug]').filter(c=>f.includes(c.dataset.slug)&&!c.closest('#favGrid'));
sec.hidden=!cards.length;grid.innerHTML='';cards.forEach(c=>grid.append(c.cloneNode(true)));}
renderFav();
const search=$('#search');
if(search){const empty=document.createElement('div');empty.id='searchEmpty';empty.className='search-empty';empty.hidden=true;
 empty.innerHTML=`<p>${T.noResults}</p><div class="search-suggest">${['compress','resize','HEIC'].map(x=>`<button type="button" class="btn" data-q="${x}">${x}</button>`).join('')}<button type="button" class="btn" id="clearSearch">${T.clearSearch}</button></div>`;
 search.after(empty);
 const runSearch=()=>{const q=search.value.trim().toLowerCase();let visible=0;
  $$('.card[data-search]').forEach(c=>{const show=!q||c.dataset.search.includes(q);c.style.display=show?'':'none';if(show&&!c.closest('#favGrid'))visible++;});
  const favSec=$('#favSection');if(favSec)favSec.hidden=!$$('#favGrid .card[data-search]').some(c=>c.style.display!=='none');
  empty.hidden=!(q&&visible===0);};
 search.addEventListener('input',runSearch);
 empty.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  search.value=b.id==='clearSearch'?'':b.dataset.q;runSearch();search.focus();});}
if(search&&!/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent))search.placeholder=search.placeholder.replace('⌘K','Ctrl+K');
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search?.focus();}});
const tool=document.body.dataset.tool, preset=JSON.parse(document.body.dataset.preset||'{}');
if(tool){let r=store('picfixowl-recent');r=[tool,...r.filter(x=>x!==tool)].slice(0,6);store('picfixowl-recent',r);
fetch('/api/count',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({tool,lang})}).catch(()=>{});}
$('#btnShare')?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);$('#btnShare').textContent=T.copied;}catch(e){}});

// ---------- homepage drop zone: click opens chooser, then pick a tool (files carried via IndexedDB) ----------
const stashDb=()=>new Promise((res,rej)=>{const r=indexedDB.open('picfixowl',1);
 r.onupgradeneeded=()=>r.result.createObjectStore('stash');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});
async function stashFiles(files){try{const db=await stashDb();await new Promise((res,rej)=>{
 const tx=db.transaction('stash','readwrite');tx.objectStore('stash').put(files,'pending');
 tx.oncomplete=res;tx.onerror=()=>rej(tx.error);});}catch(e){}}
async function takeStashedFiles(){try{const db=await stashDb();return await new Promise(res=>{
 const tx=db.transaction('stash','readwrite'),store=tx.objectStore('stash'),get=store.get('pending');
 get.onsuccess=()=>{store.delete('pending');res(get.result||[]);};get.onerror=()=>res([]);});}catch(e){return[];}}
// Background-removal result stash (#71 QM89 Medium: language switch dropped the
// finished result and forced a full model re-run). IndexedDB structured-clone
// keeps the source File + alpha pixels + subject labels on-device only.
async function stashBgResult(result){try{const db=await stashDb();await new Promise((res,rej)=>{
 const tx=db.transaction('stash','readwrite');tx.objectStore('stash').put(result,'bgResult');
 tx.oncomplete=res;tx.onerror=()=>rej(tx.error);});}catch(e){}}
async function takeBgResult(){try{const db=await stashDb();return await new Promise(res=>{
 const tx=db.transaction('stash','readwrite'),store=tx.objectStore('stash'),get=store.get('bgResult');
 get.onsuccess=()=>{store.delete('bgResult');res(get.result||null);};get.onerror=()=>res(null);});}catch(e){return null;}}
async function clearBgResult(){try{const db=await stashDb();await new Promise(res=>{
 const tx=db.transaction('stash','readwrite');tx.objectStore('stash').delete('bgResult');
 tx.oncomplete=res;tx.onerror=res;});}catch(e){}}
const homeZone=$('#homeDrop'),homeInput=$('#homeFileInput'),homeCamera=$('#homeCameraInput');const isImageFile=x=>x.type.startsWith('image/')||/\.(hei[cf]|jpe?g|png|webp|gif|bmp|avif)$/i.test(x.name)||(!x.type&&x.size>0);
if(homeZone&&homeInput){let homeFiles=[];
 const showPicked=f=>{homeFiles=[...f].filter(isImageFile).slice(0,50);const hs=$('#homeStatus');if(hs)hs.textContent=homeFiles.length?T.received(homeFiles.length):T.badFile;
  window.__picfixFiles=homeFiles;if(!homeFiles.length){const t=$('#homePickedTitle');if(t){$('#homePicked').hidden=false;t.textContent=T.badFile;$('#homePickedTools').innerHTML='';}return;}
  const sec=$('#homePicked'),grid=$('#homePickedTools');
  $('#homePickedTitle').textContent=pickedText(homeFiles.length);
  grid.innerHTML='';grid.className='tool-chips picked-chips';$$('.card[data-slug]').filter(c=>!c.closest('#favGrid')).forEach(c=>{
   const a=document.createElement('a');a.className='chip';a.href=c.querySelector('.card-link')?.getAttribute('href')||c.getAttribute('href');
   a.innerHTML=c.querySelector('.icon').outerHTML+' '+c.querySelector('b').textContent;
   a.addEventListener('click',async e=>{e.preventDefault();await stashFiles(homeFiles);location.href=a.href;});
   grid.append(a);});
  sec.hidden=false;sec.scrollIntoView({behavior:'smooth',block:'nearest'});};
 homeZone.addEventListener('click',e=>{if(!e.target.closest('button'))homeInput.click();});
 $('#homeChooseBtn')?.addEventListener('click',e=>{e.stopPropagation();homeInput.click();});
 $('#homeCameraBtn')?.addEventListener('click',e=>{e.stopPropagation();homeCamera?.click();});
 homeCamera?.addEventListener('change',()=>{showPicked(homeCamera.files);homeCamera.value='';});
 homeZone.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();homeInput.click();}});
 homeInput.addEventListener('change',()=>{showPicked(homeInput.files);homeInput.value='';});
 ['dragover','dragenter'].forEach(ev=>homeZone.addEventListener(ev,e=>{e.preventDefault();homeZone.classList.add('over');}));
 ['dragleave','drop'].forEach(ev=>homeZone.addEventListener(ev,e=>{e.preventDefault();homeZone.classList.remove('over');}));
 homeZone.addEventListener('drop',e=>showPicked(e.dataTransfer.files));
 addEventListener('paste',e=>{const f=[...(e.clipboardData?.files||[])];if(f.length)showPicked(f);});}

// ---------- image helpers ----------
export const MAX_FILES=50, MAX_BYTES=50*1024*1024;
export function validateFiles(files){return files.length<=MAX_FILES&&files.every(f=>f.size<=MAX_BYTES);}
export function targetQualityStep(){return 0.08;}
export function validateTargetKB(v){const n=Number(v);return Number.isFinite(n)&&n>=10&&n<=20000;}
export function validateSize(w,h){return Number(w)>0&&Number(h)>0&&Number.isFinite(Number(w))&&Number.isFinite(Number(h));}
export function clampNumber(v,min,max){const n=Number(v);return Number.isFinite(n)?Math.min(max,Math.max(min,n)):min;}
export function presetForSize(w,h,values){const v=`${Number(w)}x${Number(h)}`;return values.includes(v)?v:'custom';}
export function ratioParts(r){const[a,b]=String(r).split(':').map(Number);return Number.isFinite(a)&&Number.isFinite(b)&&a>0&&b>0?[a,b]:null;}
export function ratioForParts(w,h,values){const v=`${Number(w)}:${Number(h)}`;return values.includes(v)?v:'free';}
export function cropShapeForRatio(shape,rw,rh){return shape==='circle'&&Number(rw)>0&&Number(rw)===Number(rh)?'circle':'rect';}
export function rotateDefaultAngle(preset={}){return preset.angle??0;}
export function formatBytes(n){return n<1024?n+' B':n<1048576?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(2)+' MB';}
export function filesText(n,l=lang){return l==='en'?`${n} ${n===1?'file':'files'} ready`:l==='zh-hant'?`${n} 個檔案已準備`:`${n} 个文件已准备`;}
export function pickedText(n,l=lang){return l==='en'?`${n} ${n===1?'image':'images'} ready — what do you want to do?`:l==='zh-hant'?`${n} 張圖片已準備 — 你想做甚麼？`:`${n} 张图片已准备 — 你想做什么？`;}
export function cropOffset(total,crop,pct){const p=Math.min(100,Math.max(0,Number(pct)||0));return Math.max(0,total-crop)*p/100;}
export function downloadDetail(name,size,l=lang){const w=l==='en'?'Downloaded':l==='zh-hant'?'已下載':'已下载';return `✓ ${w} ${name} · ${formatBytes(size)}`;}
export function zipDetail(name,size,names,l=lang){const shown=names.slice(0,5).join(', ')+(names.length>5?', …':'');
 const count=l==='en'?`${names.length} ${names.length===1?'file':'files'} inside`:l==='zh-hant'?`內含 ${names.length} 個檔案`:`内含 ${names.length} 个文件`;
 return `${downloadDetail(name,size,l)} · ${count}: ${shown}`;}
export function addPickedColour(palette,hex){return [hex,...palette.filter(h=>h!==hex)];}
const crcTable=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
export function crc32(bytes){let c=0xFFFFFFFF;for(const b of bytes)c=crcTable[(c^b)&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0;}
export function makeZip(files){ // store-only ZIP [{name,data:Uint8Array}]
 const enc=new TextEncoder(),parts=[],central=[];let offset=0;
 for(const f of files){const name=enc.encode(f.name),crc=crc32(f.data),size=f.data.length;
  const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(8,0x800,true);
  h.setUint32(14,crc,true);h.setUint32(18,size,true);h.setUint32(22,size,true);h.setUint16(26,name.length,true);
  parts.push(new Uint8Array(h.buffer),name,f.data);
  const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(10,0x800,true);
  c.setUint32(16,crc,true);c.setUint32(20,size,true);c.setUint32(24,size,true);c.setUint16(28,name.length,true);c.setUint32(42,offset,true);
  central.push(new Uint8Array(c.buffer),name);offset+=30+name.length+size;}
 const cdSize=central.reduce((a,p)=>a+p.length,0);
 const end=new DataView(new ArrayBuffer(22));end.setUint32(0,0x06054b50,true);end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);
 end.setUint32(12,cdSize,true);end.setUint32(16,offset,true);
 return new Blob([...parts,...central,new Uint8Array(end.buffer)],{type:'application/zip'});}
export function labelComponents(data,W,H,cut=128){ // connected alpha components (alpha>cut), sorted largest first
 const label=new Int32Array(W*H).fill(-1),sizes=[];
 for(let i=0;i<W*H;i++){if(data[i*4+3]<=cut||label[i]>=0)continue;
  const id=sizes.length;let n=0;const stack=[i];label[i]=id;
  while(stack.length){const q=stack.pop();n++;const x=q%W,y=(q/W)|0;
   if(x>0&&label[q-1]<0&&data[(q-1)*4+3]>cut){label[q-1]=id;stack.push(q-1);}
   if(x<W-1&&label[q+1]<0&&data[(q+1)*4+3]>cut){label[q+1]=id;stack.push(q+1);}
   if(y>0&&label[q-W]<0&&data[(q-W)*4+3]>cut){label[q-W]=id;stack.push(q-W);}
   if(y<H-1&&label[q+W]<0&&data[(q+W)*4+3]>cut){label[q+W]=id;stack.push(q+W);}}
  sizes.push(n);}
 const order=sizes.map((n,id)=>({id,n})).sort((a,b)=>b.n-a.n);
 const remap=new Int32Array(sizes.length);order.forEach((c,i)=>remap[c.id]=i);
 for(let i=0;i<label.length;i++)if(label[i]>=0)label[i]=remap[label[i]];
 return{label,comps:order.map(c=>c.n)};}
export function alphaCut(pct){return Math.round(Math.min(100,Math.max(0,Number(pct)||0))/100*255);}
export function applySelection(data,label,selected,cut=20){ // keep alpha only for selected ids and alpha>=cut
 for(let i=0;i<label.length;i++){if(data[i*4+3]<cut||!selected.has(label[i]))data[i*4+3]=0;}}
export function cleanIslandAlpha(data,W,H){ // drop stray alpha islands <0.3% of largest (min 50px)
 const{label,comps}=labelComponents(data,W,H);
 const largest=comps.length?comps[0]:0,thresh=Math.max(50,largest*0.003);
 let removed=0,removedPx=0;
 for(let i=0;i<W*H;i++){if(data[i*4+3]<20){data[i*4+3]=0;continue;}
  if(label[i]>=0&&comps[label[i]]<thresh)data[i*4+3]=0;}
 for(const n of comps)if(n<thresh){removed++;removedPx+=n;}
 return{comps:comps.length,largest,removed,removedPx,thresh};}
export const BG_MODEL='isnet_fp16',BG_MODEL_MB=88;
export const BG_MODELS={desktop:{model:'isnet_fp16',mb:88,maxEdge:2048},mobile:{model:'isnet_quint8',mb:44,maxEdge:1280},fallback:{model:'isnet_quint8',mb:44,maxEdge:1024}};
export function bgProfile(ua='',width=1024,touch=0){const mobile=/Android|iPhone|iPad|iPod|Mobile/i.test(ua)||width<768||(touch>0&&width<1024);return mobile?{...BG_MODELS.mobile,mobile:true}:{...BG_MODELS.desktop,mobile:false};}
export function bgScaledSize(w,h,maxEdge){const m=Math.max(w,h);if(!m||m<=maxEdge)return[w,h];const k=maxEdge/m;return[Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k))];}
export function bgErrorCode(e){const m=String(e?.message||e||'').toLowerCase();if(/heic|heif|decode|bitmap/.test(m))return'decode';if(/memory|allocation|oom|out of/.test(m))return'memory';if(/wasm|onnx|session|create session/.test(m))return'model';if(/fetch|network|load|chunk|import|failed to|resource metadata|resource .* not found/.test(m))return'network';if(/model/.test(m))return'model';return'unknown';}
// Raw detail (truncated) shown next to the code so a phone retest reports the exact
// session/wasm error instead of only [model] — v0.1.19 iOS failure was undiagnosable.
export function bgErrorDetail(e){return String(e?.message||e||'').replace(/\s+/g,' ').trim().slice(0,140);}
// Model CDN (staticimgly, CORS * verified 2026-12-25): chunks are 4MB, served WITHOUT Cache-Control,
// and the library fetches all chunks in parallel with no retry — one dropped chunk on mobile = [network] fail,
// and nothing persists between visits. Shim fetch during a run: max 3 concurrent, 3 tries w/ backoff,
// Cache Storage persistence (hash-named chunks are immutable). jsDelivr/unpkg do not host the data package (404).
export const BG_PUBLIC_PATH='https://staticimgly.com/@imgly/background-removal-data/1.7.0/dist/';
export function bgIsModelUrl(u){return String(u).startsWith(BG_PUBLIC_PATH);}
// If the model is not downloaded yet, show a notice and ask
// consent before downloading (44MB phone / 88MB desktop is real mobile data).
// Downloaded = localStorage flag set after a successful run, or a Cache
// Storage chunk count consistent with a complete model (4MB chunks).
export function bgModelCacheKey(model){return 'picfix-bg-model-'+model;}
export function bgCacheLooksComplete(keyCount,mb){return keyCount>=Math.ceil(mb/4);}
async function bgModelDownloaded(prof){
 try{if(localStorage.getItem(bgModelCacheKey(prof.model)))return true;}catch(e){}
 try{const cache=await caches.open('picfix-bg-v1');const keys=await cache.keys();
  return bgCacheLooksComplete(keys.length,prof.mb);}catch(e){return false;}}
export async function bgFetchWithRetry(fetchFn,url,opts,retries=3,sleep=ms=>new Promise(r=>setTimeout(r,ms))){
 let last;for(let i=0;i<retries;i++){try{const r=await fetchFn(url,opts);if(!r.ok)throw new Error('fetch '+r.status+' '+url);return r;}
  catch(e){last=e;if(i<retries-1)await sleep(600*(i+1)*(i+1));}}throw last;}
function installBgFetch(){
 const orig=window.fetch.bind(window);let active=0;const queue=[];
 const gate=fn=>new Promise((res,rej)=>{const run=()=>{active++;fn().then(res,rej).finally(()=>{active--;queue.shift()?.();});};
  active<3?run():queue.push(run);});
 window.fetch=(input,opts)=>{const url=typeof input==='string'?input:input?.url||'';
  if(!bgIsModelUrl(url))return orig(input,opts);
  return gate(async()=>{let cache=null;try{cache=await caches.open('picfix-bg-v1');const hit=await cache.match(url);if(hit)return hit;}catch(e){}
   const res=await bgFetchWithRetry(orig,url,opts);
   try{await cache?.put(url,res.clone());}catch(e){/* quota: still return response */}
   return res;});};
 return ()=>{window.fetch=orig;};}
export const PHOTO_SIZES={original:null,'id-1':[295,413],'id-2':[413,579],'2r':[750,1050],'3r':[1050,1500],'4r':[1200,1800],'5r':[1500,2100],'6r':[1800,2400],'8r':[2400,3000],a4:[2480,3508]};
export function photoSizePx(key,srcW,srcH){const v=PHOTO_SIZES[key];if(!v)return[srcW,srcH];return srcW>srcH&&v[0]<v[1]?[v[1],v[0]]:[...v];}
export function photoCropRect(srcW,srcH,key,zoom=100,posX=50,posY=50){const[tw,th]=photoSizePx(key,srcW,srcH);if(key==='original'||!PHOTO_SIZES[key])return{x:0,y:0,w:srcW,h:srcH,tw:srcW,th:srcH};
 const ar=tw/th;let w=srcW,h=w/ar;if(h>srcH){h=srcH;w=h*ar;}const z=Math.min(3,Math.max(1,(Number(zoom)||100)/100));w/=z;h/=z;
 return{x:cropOffset(srcW,w,posX),y:cropOffset(srcH,h,posY),w,h,tw,th};}
export function hexOf(r,g,b){return '#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();}
export function paletteFromPixels(data,count){const buckets=new Map();
 for(let i=0;i<data.length;i+=16){const r=data[i]&0xF0,g=data[i+1]&0xF0,b=data[i+2]&0xF0,k=(r<<16)|(g<<8)|b;buckets.set(k,(buckets.get(k)||0)+1);}
 return [...buckets.entries()].sort((a,b)=>b[1]-a[1]).slice(0,count).map(([k])=>hexOf(k>>16&255,k>>8&255,k&255));}
// HEIC decode must never hang silently (#71 phone: 7 min, no error) and must
// show progress (v0.1.24 cloud fallback took ~3 min with a static status).
// Speed: native bitmap + native <img> race in parallel (Safari can decode HEIC
// via <img> even when createImageBitmap stalls), the heic2any converter script
// preloads in parallel with the native attempts so fallback does not wait for
// it, and the result is cached by file identity (name+size+lastModified) so a
// re-picked same photo / prepare()+Done decode once, not twice. A 1s ticker
// appends elapsed seconds to the status so a slow conversion never looks hung.
export const HEIC_TIMEOUTS={native:5000,img:5000,script:20000,convert:180000};
export function withTimeout(promise,ms,label){
 return Promise.race([Promise.resolve(promise),new Promise((_,rej)=>
  setTimeout(()=>rej(new Error(`heic decode timeout after ${Math.round(ms/1000)}s (${label})`)),ms))]);}
export function isHeicFile(file){return /heic|heif/i.test(file?.type||'')||/\.hei[cf]$/i.test(file?.name||'');}
export function heicCacheKey(file){return `${file?.name||''}|${file?.size||0}|${file?.lastModified||0}`;}
const heicCache=new Map();
let heicConverterPromise=null;
function loadHeicConverter(){
 if(window.heic2any)return Promise.resolve();
 if(!heicConverterPromise){heicConverterPromise=withTimeout(new Promise((res,rej)=>{const sc=document.createElement('script');
   sc.src='https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js';sc.onload=res;sc.onerror=()=>rej(new Error('heic converter script failed to load'));document.head.append(sc);}),
  HEIC_TIMEOUTS.script,'converter script');
  heicConverterPromise.catch(()=>{heicConverterPromise=null;});}
 return heicConverterPromise;}
async function decodeHeic(file,status){
 const t0=Date.now();let stage=T.heicNative,lastTick='';
 const tick=()=>{lastTick=stage+T.heicProgress(Math.round((Date.now()-t0)/1000));status(lastTick);};
 tick();const timer=setInterval(tick,1000);
 try{
  const converterReady=loadHeicConverter();converterReady.catch(()=>{/* surfaced only if fallback needed */});
  const nativeBitmap=withTimeout(createImageBitmap(file),HEIC_TIMEOUTS.native,'native bitmap');
  const nativeImg=(async()=>{const url=URL.createObjectURL(file);
   try{const img=new Image();img.src=url;
    await withTimeout(img.decode?img.decode():new Promise((res,rej)=>{img.onload=res;img.onerror=rej;}),HEIC_TIMEOUTS.img,'native img');
    if(img.naturalWidth>0)return img;throw new Error('heic decode: empty image');}
   finally{setTimeout(()=>URL.revokeObjectURL(url),120000);/* keep alive while cached img is drawn */}})();
  try{return await Promise.any([nativeBitmap,nativeImg]);}catch(e){/* fall through to converter */}
  stage=T.heicFallback;tick();
  try{
   await converterReady;
   const out=await withTimeout(window.heic2any({blob:file,toType:'image/jpeg',quality:0.88}),HEIC_TIMEOUTS.convert,'converter');
   const blob=Array.isArray(out)?out[0]:out;
   if(!blob||!blob.size)throw new Error('heic decode: converter returned empty file');
   return blob;}
  catch(e){throw new Error(`${T.heicFail} [decode] ${bgErrorDetail(e)}`);}}
 finally{clearInterval(timer);/* v0.1.26: never leave stale '(0s elapsed)' status after decode ends; only clear if our tick is still showing, so a newer bg/download status is not erased */if(lastTick&&status.current?.()===lastTick)status('');}}
async function loadBitmap(file,status){
 if(isHeicFile(file)){
  const key=heicCacheKey(file);
  let pending=heicCache.get(key);
  if(!pending){pending=decodeHeic(file,status);heicCache.set(key,pending);
   if(heicCache.size>4)heicCache.delete(heicCache.keys().next().value);
   pending.catch(()=>heicCache.delete(key));}
  const decoded=await pending;
  if(decoded instanceof Blob){try{return await withTimeout(createImageBitmap(decoded),HEIC_TIMEOUTS.native,'converted bitmap');}
   catch(e){throw new Error(`${T.heicFail} [decode] ${bgErrorDetail(e)}`);}}
  return decoded;}
 try{return await createImageBitmap(file);}catch(e){const url=URL.createObjectURL(file);
  return await new Promise((res,rej)=>{const img=new Image();img.onload=()=>{URL.revokeObjectURL(url);res(img);};img.onerror=rej;img.src=url;});}}
const canvasOf=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c;};
const toBlob=(c,type='image/jpeg',q=0.9)=>new Promise(r=>c.toBlob(r,type,q));
function download(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);}
const baseName=n=>n.replace(/\.[^.]+$/,'')||'image';
const extOf=t=>t==='image/png'?'png':t==='image/webp'?'webp':'jpg';
// ---------- tool UI ----------
const zone=$('#dropzone');
if(zone&&tool){
 const input=$('#fileInput'),camera=$('#cameraInput'),statusEl=$('#status'),controls=$('#controls'),preview=$('#preview'),actions=$('#actions');
 let files=[],results=[],bgState=null;
 let lastError='',lastErrorKind='';const status=(m,err=false)=>{statusEl.textContent=m||'';lastError=err?statusEl.textContent:'';lastErrorKind=typeof err==='string'?err:err?'error':'';statusEl.classList?.toggle('error',!!err);};const clearError=kind=>{if(lastError&&(!kind||lastErrorKind===kind)&&statusEl.textContent===lastError)status('');};status.current=()=>statusEl.textContent;
 const multi=['compress','resize','convert','rotate','remove-exif','collage'].includes(tool);
 input.multiple=multi;
 let cancelled=false;
 const progressWrap=$('#progressWrap'),progressBar=$('#progressBar'),progressText=$('#progressText'),cancelBtn=$('#cancelBtn');
 if(cancelBtn)cancelBtn.textContent=T.cancel;
 const setProgress=(pct,label)=>{if(!progressWrap)return;progressWrap.hidden=false;if(pct!=null)progressBar.value=pct;progressText.textContent=label||'';};
 const hideProgress=()=>{if(progressWrap)progressWrap.hidden=true;};
 cancelBtn?.addEventListener('click',()=>{cancelled=true;hideProgress();status(T.cancelled);const gb=$('#goBtn');if(gb)gb.disabled=false;});
 const checkCancel=()=>{if(cancelled)throw new Error(T.cancelled);};
 const showBgFailActions=()=>{const ea=$('#errorActions');if(!ea)return;const pre=lang==='en'?'':'/'+lang;
  ea.innerHTML=`<p class="bg-fail-help">${T.bgFailHelp}</p><div class="drop-actions"><button class="btn primary" id="retryBtn" type="button">${T.retry}</button><button class="btn" id="pickAnotherBtn" type="button">${T.pickAnother}</button><a class="btn" href="${pre}/tools/id-photo">${T.useIdPhoto}</a></div>`;
  $('#retryBtn')?.addEventListener('click',()=>{ea.innerHTML='';$('#goBtn')?.click();});
  $('#pickAnotherBtn')?.addEventListener('click',()=>input.click());};
 const pick=f=>{const incoming=[...f].filter(isImageFile);$('#errorActions').innerHTML='';if(incoming.length)status(T.received(incoming.length));
  if(tool==='remove-background')void clearBgResult();
  files=multi&&files.length?[...files,...incoming]:incoming;
  if(!validateFiles(files)){status(T.toomany,true);files=files.slice(0,MAX_FILES).filter(x=>x.size<=MAX_BYTES);}
  bgState=null;const gb=$('#goBtn');if(gb)gb.textContent=T.process;
  window.__picfixFiles=files;status(files.length?`${filesText(files.length)}${files.length>20?' '+T.warn:''}`:T.badFile,!files.length);
  if(files.length)prepare();};
 // Language switch saves the finished bg result (pixels + labels + selection)
 // so the localized page restores the picker instead of re-running the model.
 window.__picfixSaveBgResult=async()=>{if(tool!=='remove-background'||!bgState)return;
  await stashBgResult({file:bgState.file,width:bgState.tmp.width,height:bgState.tmp.height,
   origBuffer:bgState.orig.data.buffer.slice(0),labelBuffer:bgState.label.buffer.slice(0),
   listed:bgState.listed,selected:[...bgState.selected],doneSec:bgState.doneSec||''});};
 zone.addEventListener('click',e=>{if(!e.target.closest('button'))input.click();});
 $('#chooseBtn')?.addEventListener('click',e=>{e.stopPropagation();input.click();});
 zone.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click();}});
 $('#cameraBtn')?.addEventListener('click',e=>{e.stopPropagation();camera.click();});
 // One-click sample (#71 QM75: no image uploaded -> processing/download unverified):
 // load the same-origin sample, then run the normal Done flow so processing + PNG
 // download can be verified without a file picker. Nothing leaves the device.
 $('#sampleBtn')?.addEventListener('click',async e=>{e.stopPropagation();const btn=e.currentTarget;btn.disabled=true;
  try{const res=await fetch('/og.png');if(!res.ok)throw new Error('sample '+res.status);
   const blob=await res.blob();pick([new File([blob],'picfixowl-sample.png',{type:'image/png'})]);
   $('#goBtn')?.click();}
  catch(err){status(T.sampleFail,true);}finally{btn.disabled=false;}});
 input.addEventListener('change',()=>{pick(input.files);input.value='';});camera.addEventListener('change',()=>{pick(camera.files);camera.value='';});
 ['dragover','dragenter'].forEach(ev=>zone.addEventListener(ev,e=>{e.preventDefault();zone.classList.add('over');}));
 ['dragleave','drop'].forEach(ev=>zone.addEventListener(ev,e=>{e.preventDefault();zone.classList.remove('over');}));
 zone.addEventListener('drop',e=>pick(e.dataTransfer.files));
 addEventListener('paste',e=>{const f=[...(e.clipboardData?.files||[])];if(f.length)pick(f);});
 // controls per tool
 const F=(label,html)=>`<label class="field"><span>${label}</span>${html}</label>`;
 const L={en:{quality:'Quality',target:'Target size (KB)',width:'Width (px)',height:'Height (px)',format:'Format',angle:'Angle (°)',text:'Text',top:'Top text',bottom:'Bottom text',size:'Text size',color:'Colour',brush:'Brush size',strength:'Blur strength',cols:'Columns',count:'Colours',ratio:'Ratio',bg:'Background',keep:'Remove',shape:'Shape',rect:'Rectangle',circle:'Circle',preset:'Social preset',custom:'Custom',free:'Free',ratioW:'Ratio width',ratioH:'Ratio height',position:'Position',topPos:'Top',center:'Centre',bottomPos:'Bottom',font:'Font',loc:'Location only (re-encode removes all metadata)',all:'All metadata (re-encode)',posX:'Horizontal position (%)',posY:'Vertical position (%)',idPreset:'ID photo preset',idPassport:'Passport 35×45mm (413×531)',idHk:'HK passport 40×50mm (472×591)',id2x2:'2×2 inch (600×600)',id1inch:'1 inch 25×35mm (295×413)',bgOut:'Background',transparent:'Transparent',white:'White',customColour:'Custom colour',bgThresh:'Accuracy (alpha threshold %)',bgThreshHint:'Higher = tighter edge, lower = keeps more soft edge',photoSize:'Photo size (300dpi)',original:'Original size',id1:'ID photo 1 inch 25×35mm',id2:'ID photo 2 inch 35×49mm',zoom:'Crop zoom %',frameHint:'After removal, drag the frame to choose the area, then download.'},
 'zh-hant':{quality:'質素',target:'目標大小 (KB)',width:'闊度 (px)',height:'高度 (px)',format:'格式',angle:'角度 (°)',text:'文字',top:'上方文字',bottom:'下方文字',size:'文字大小',color:'顏色',brush:'筆刷大小',strength:'模糊強度',cols:'欄數',count:'顏色數目',ratio:'比例',bg:'背景',keep:'移除範圍',shape:'形狀',rect:'長方形',circle:'圓形',preset:'社交平台預設',custom:'自訂',free:'自由',ratioW:'比例闊度',ratioH:'比例高度',position:'位置',topPos:'上方',center:'中間',bottomPos:'下方',font:'字體',loc:'只移除位置',all:'全部移除（重新編碼）',posX:'水平位置 (%)',posY:'垂直位置 (%)',idPreset:'證件相預設',idPassport:'護照 35×45mm (413×531)',idHk:'香港護照 40×50mm (472×591)',id2x2:'2×2 吋 (600×600)',id1inch:'1 吋 25×35mm (295×413)',bgOut:'背景',transparent:'透明',white:'白色',customColour:'自訂顏色',bgThresh:'準確度（alpha 門檻 %）',bgThreshHint:'越高邊緣越緊，越低保留越多柔邊',photoSize:'照片大小（300dpi）',original:'原圖大小',id1:'證件照 1吋 25×35mm',id2:'證件照 2吋 35×49mm',zoom:'裁切縮放 %',frameHint:'去背後拖動框選擇範圍，再下載。'},
 'zh-hans':{quality:'质量',target:'目标大小 (KB)',width:'宽度 (px)',height:'高度 (px)',format:'格式',angle:'角度 (°)',text:'文字',top:'上方文字',bottom:'下方文字',size:'文字大小',color:'颜色',brush:'笔刷大小',strength:'模糊强度',cols:'列数',count:'颜色数目',ratio:'比例',bg:'背景',keep:'移除范围',shape:'形状',rect:'长方形',circle:'圆形',preset:'社交平台预设',custom:'自定义',free:'自由',ratioW:'比例宽度',ratioH:'比例高度',position:'位置',topPos:'上方',center:'中间',bottomPos:'下方',font:'字体',loc:'只移除位置',all:'全部移除（重新编码）',posX:'水平位置 (%)',posY:'垂直位置 (%)',idPreset:'证件照预设',idPassport:'护照 35×45mm (413×531)',idHk:'香港护照 40×50mm (472×591)',id2x2:'2×2 英寸 (600×600)',id1inch:'1 英寸 25×35mm (295×413)',bgOut:'背景',transparent:'透明',white:'白色',customColour:'自定义颜色',bgThresh:'准确度（alpha 门槛 %）',bgThreshHint:'越高边缘越紧，越低保留越多柔边',photoSize:'照片大小（300dpi）',original:'原图大小',id1:'证件照 1寸 25×35mm',id2:'证件照 2寸 35×49mm',zoom:'裁切缩放 %',frameHint:'抠图后拖动框选择范围，再下载。'}}[lang];
 const num=(id,label,val,min=1,max=10000)=>F(label,`<input type="number" id="${id}" value="${val}" min="${min}" max="${max}" aria-describedby="${id}-hint"><small class="field-hint" id="${id}-hint">${T.rangeHint(min,max)}</small>`);
 const range=(id,label,val,min,max)=>F(label,`<span class="range-row"><input type="range" id="${id}" value="${val}" min="${min}" max="${max}" aria-label="${label}"><output id="${id}-out" for="${id}">${val}</output></span>`);
 const sel=(id,label,opts,val)=>F(label,`<select id="${id}">${opts.map(o=>`<option value="${o[0]}"${o[0]===val?' selected':''}>${o[1]}</option>`).join('')}</select>`);
 const fmtSel=v=>sel('c-format',L.format,[['image/jpeg','JPG'],['image/png','PNG'],['image/webp','WebP']],v||'image/jpeg');
 const today=new Date().toISOString().slice(0,10);
 const cropParts=ratioParts(preset.ratio)||[1,1];
 const controlHtml={
  compress:()=>num('c-target',L.target,preset.targetKB||200,10,20000)+range('c-quality',L.quality,82,30,100)+fmtSel(preset.format),
  resize:()=>sel('c-preset',L.preset,[['custom',L.custom],['1080x1080','Instagram post 1080×1080'],['1080x1920','Instagram story 1080×1920'],['1640x924','Facebook cover 1640×924'],['1280x720','YouTube thumbnail 1280×720'],['800x800','WhatsApp 800×800']],preset.custom?'custom':preset.w&&preset.h?`${preset.w}x${preset.h}`:'custom')+num('c-w',L.width,preset.w||1080)+num('c-h',L.height,preset.h||1080)+fmtSel(),
  crop:()=>sel('c-shape',L.shape,[['rect',L.rect],['circle',L.circle]],preset.circle?'circle':'rect')+sel('c-ratio',L.ratio,[['1:1','1:1'],['4:5','4:5'],['16:9','16:9'],['3:2','3:2'],['free',L.free]],preset.custom?'free':preset.ratio||'1:1')+num('c-rw',L.ratioW,cropParts[0],1,100)+num('c-rh',L.ratioH,cropParts[1],1,100)+range('c-posx',L.posX,50,0,100)+range('c-posy',L.posY,50,0,100),
  convert:()=>fmtSel(preset.format)+range('c-quality',L.quality,90,30,100),
  rotate:()=>num('c-angle',L.angle,rotateDefaultAngle(preset),-180,180)+sel('c-flip','Flip',[['','—'],['h','Horizontal'],['v','Vertical']],preset.flip||''),
  'add-text':()=>F(L.text,`<input type="text" id="c-text" value="${preset.date?today:preset.watermark?'© PicFixOwl':'Hello'}">`)+range('c-size',L.size,48,12,200)+sel('c-pos',L.position,[['bottom',L.bottomPos],['top',L.topPos],['center',L.center]],preset.watermark?'center':'bottom')+sel('c-font',L.font,[['system-ui','Sans'],['Georgia,serif','Serif'],['monospace','Mono'],['Impact,sans-serif','Impact']],'system-ui')+F(L.color,'<input type="color" id="c-color" value="#ffffff">'),
  blur:()=>range('c-brush',L.brush,preset.brush||60,10,200)+range('c-strength',L.strength,12,2,40),
  'remove-exif':()=>sel('c-keep',L.keep,[['all',L.all],['loc',L.loc]],'all')+fmtSel(),
  collage:()=>num('c-cols',L.cols,preset.cols||2,1,6)+F(L.bg,'<input type="color" id="c-bg" value="#ffffff">'),
  'id-photo':()=>sel('c-idpreset',L.idPreset,[['413x531',L.idPassport],['472x591',L.idHk],['600x600',L.id2x2],['295x413',L.id1inch],['custom',L.custom]],preset.custom?'custom':`${preset.w||413}x${preset.h||531}`)+num('c-w',L.width,preset.w||413)+num('c-h',L.height,preset.h||531)+F(L.bg,`<input type="color" id="c-bg" value="${preset.bg||'#ffffff'}">`),
  meme:()=>F(L.top,'<input type="text" id="c-top" value="TOP TEXT">')+F(L.bottom,'<input type="text" id="c-bottom" value="BOTTOM TEXT">')+range('c-size',L.size,64,16,200),
  'colour-picker':()=>num('c-count',L.count,preset.count||6,1,12),
  'remove-background':()=>`<p class="bg-notice" id="bgNotice" role="note">⬇ ${T.bgNotice}</p>`+range('c-bgthresh',L.bgThresh,50,0,100)+`<p class="bg-credit">${L.bgThreshHint}</p>`+sel('c-bgout',L.bgOut,[['transparent',L.transparent],['#ffffff',L.white],['custom',L.customColour]],preset.bg?'#ffffff':'transparent')+F(L.color,`<input type="color" id="c-bgcolor" value="${preset.bg||'#ffffff'}">`)+sel('c-bgsize',L.photoSize,[['original',L.original],['id-1',L.id1+' (295×413)'],['id-2',L.id2+' (413×579)'],['2r','2R 2.5×3.5in (750×1050)'],['3r','3R 3.5×5in (1050×1500)'],['4r','4R 4×6in (1200×1800)'],['5r','5R 5×7in (1500×2100)'],['6r','6R 6×8in (1800×2400)'],['8r','8R 8×10in (2400×3000)'],['a4','A4 210×297mm (2480×3508)']],'original')+range('c-bgzoom',L.zoom,100,100,300)+range('c-bgposx',L.posX,50,0,100)+range('c-bgposy',L.posY,50,0,100)+`<p class="bg-credit">${L.frameHint}</p>`+`<p class="bg-credit">${T.bgCredit} · <a href="https://github.com/imgly/background-removal-js" target="_blank" rel="noopener">source</a></p>`,
 }[tool];
 controls.innerHTML=controlHtml?controlHtml():'';
 const controlsKey='picfixowl-controls:'+location.pathname.replace(/^\/(zh-hant|zh-hans)(?=\/|$)/,'');
 const saveControls=()=>{try{const v={};$$('input[id^="c-"],select[id^="c-"]',controls).forEach(el=>v[el.id]=el.value);sessionStorage.setItem(controlsKey,JSON.stringify(v));}catch(e){}};
 window.__picfixSaveControls=saveControls;
 try{const saved=JSON.parse(sessionStorage.getItem(controlsKey)||'{}');
  Object.entries(saved).forEach(([id,value])=>{const el=document.getElementById(id);if(el&&(!el.options||[...el.options].some(o=>o.value===value)))el.value=value;});
  $$('input[type=range]',controls).forEach(r=>{const o=$('#'+r.id+'-out');if(o)o.textContent=r.value;});}catch(e){}
 controls.addEventListener('input',saveControls);controls.addEventListener('change',saveControls);
 const sizePreset=$('#c-preset')||$('#c-idpreset');
 const presetChange=e=>{if(e.target.value==='custom'){saveControls();return;}const[w,h]=e.target.value.split('x');$('#c-w').value=w;$('#c-h').value=h;saveControls();clearError('number');livePreview();};
 sizePreset?.addEventListener('change',presetChange);
 if(sizePreset){const syncSizePreset=()=>{sizePreset.value=presetForSize($('#c-w')?.value,$('#c-h')?.value,[...sizePreset.options].map(o=>o.value));};
  ['c-w','c-h'].forEach(id=>$('#'+id)?.addEventListener('input',syncSizePreset));}
 const ratioSel=$('#c-ratio');
 if(ratioSel){const ratioValues=[...ratioSel.options].map(o=>o.value);
  const syncShape=()=>{const s=$('#c-shape');if(s)s.value=cropShapeForRatio(s.value,$('#c-rw')?.value,$('#c-rh')?.value);};
  ratioSel.addEventListener('change',()=>{const p=ratioParts(ratioSel.value);if(p){$('#c-rw').value=p[0];$('#c-rh').value=p[1];clearError('number');}syncShape();});
  ['c-rw','c-rh'].forEach(id=>$('#'+id)?.addEventListener('input',()=>{ratioSel.value=ratioForParts($('#c-rw')?.value,$('#c-rh')?.value,ratioValues);syncShape();}));
  $('#c-shape')?.addEventListener('change',e=>{if(e.target.value==='circle'){ratioSel.value='1:1';$('#c-rw').value=1;$('#c-rh').value=1;}});}
 $$('input[type=range]',controls).forEach(r=>r.addEventListener('input',()=>{const o=$('#'+r.id+'-out');if(o)o.textContent=r.value;}));
 $$('input[type=number]',controls).forEach(n=>{const check=show=>{const min=+n.min,max=+n.max,v=Number(n.value),ok=Number.isFinite(v)&&v>=min&&v<=max;if(ok){n.removeAttribute('aria-invalid');clearError('number');}else{n.setAttribute('aria-invalid','true');if(show)status(T.badNumber(min,max),'number');}};n.addEventListener('input',()=>check(false));n.addEventListener('change',()=>check(true));});
 let liveTimer;function livePreview(){if(!files.length||['blur','colour-picker','collage','compress','remove-background'].includes(tool))return;clearTimeout(liveTimer);liveTimer=setTimeout(async()=>{try{const r=await processOne(files[0]);let img=$('#livePreviewImg');if(!img){const cap=`${T.live} · ${files[0].name.replace(/[<>&"]/g,'')}`;
   preview.innerHTML=tool==='id-photo'?`<figure class="file-preview"><span class="face-frame"><img id="livePreviewImg" alt="${T.live}"><span class="face-oval" aria-hidden="true"></span></span><figcaption>${cap}<br>${T.faceGuide}</figcaption></figure>`
   :`<figure class="file-preview"><img id="livePreviewImg" alt="${T.live}"><figcaption>${cap}</figcaption></figure>`;img=$('#livePreviewImg');}const old=img.src;img.src=URL.createObjectURL(r.blob);if(old.startsWith('blob:'))URL.revokeObjectURL(old);clearError();}catch(e){status(e.message,true);}},350);}
 controls.addEventListener('input',livePreview);controls.addEventListener('change',livePreview);
 controls.addEventListener('change',async()=>{if(tool==='remove-background'&&bgState&&!['c-bgthresh'].includes(event?.target?.id))renderBgPicker(await composeBg(true));});
 let bgThreshTimer;controls.addEventListener('input',e=>{if(tool!=='remove-background'||e.target.id!=='c-bgthresh'||!bgState)return;
  clearTimeout(bgThreshTimer);bgThreshTimer=setTimeout(async()=>{
   const{tmp,orig}=bgState;
   const{label,comps}=labelComponents(orig.data,tmp.width,tmp.height,alphaCut(val('c-bgthresh')??50));
   const thresh=Math.max(50,(comps[0]||0)*0.003);
   bgState.label=label;bgState.listed=comps.map((n,id)=>({id,n})).filter(c=>c.n>=thresh).slice(0,12);
   bgState.selected=new Set([...bgState.selected].filter(id=>bgState.listed.some(c=>c.id===id)));
   if(!bgState.selected.size&&bgState.listed.length)bgState.selected.add(bgState.listed[0].id);
   renderBgPicker(await composeBg(true));},150);});
 controls.addEventListener('input',()=>collagePreview());controls.addEventListener('change',()=>collagePreview());
 const val=id=>$('#'+id)?.value;
 async function prepare(){ // preview for every tool; interactive canvas for blur / colour
  preview.innerHTML=files.map(f=>`<figure class="file-preview"><img alt="" src="${URL.createObjectURL(f)}" onerror="this.remove()"><figcaption>${f.name.replace(/[<>&"]/g,'')} · ${formatBytes(f.size)}</figcaption></figure>`).join('');
  if(!['blur','colour-picker'].includes(tool)){ensureGo();try{await loadBitmap(files[0],status);}catch(e){status(/HEIC/.test(e.message)?e.message:T.badFile,true);return;}if(files.length&&!status.current())status(`${filesText(files.length)}${files.length>20?' '+T.warn:''}`);livePreview();collagePreview();return;}
  actions.innerHTML='';
  try{const bmp=await loadBitmap(files[0],status);const scale=Math.min(1,900/bmp.width);
   const c=canvasOf(bmp.width*scale,bmp.height*scale);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
   c.className='preview-canvas';preview.append(c);status(tool==='blur'?T.paint:T.click);
   if(tool==='blur'){let down=false;const undoStack=[];
    const undoBtn=document.createElement('button');undoBtn.className='btn';undoBtn.id='undoBtn';undoBtn.textContent='↩ '+T.undo;undoBtn.disabled=true;
    undoBtn.addEventListener('click',()=>{const prev=undoStack.pop();if(!prev)return;const ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height);ctx.drawImage(prev,0,0);undoBtn.disabled=!undoStack.length;status(T.paint);});
    actions.append(undoBtn);
    const snapshot=()=>{const copy=canvasOf(c.width,c.height);copy.getContext('2d').drawImage(c,0,0);undoStack.push(copy);if(undoStack.length>20)undoStack.shift();undoBtn.disabled=false;};
    const paint=e=>{if(!down)return;const r=c.getBoundingClientRect();
     const x=(e.clientX-r.left)*c.width/r.width,y=(e.clientY-r.top)*c.height/r.height,brush=+val('c-brush'),s=+val('c-strength');
     const ctx=c.getContext('2d');const tmp=canvasOf(Math.max(2,brush/s),Math.max(2,brush/s));
     tmp.getContext('2d').drawImage(c,x-brush/2,y-brush/2,brush,brush,0,0,tmp.width,tmp.height);
     ctx.imageSmoothingEnabled=false;ctx.drawImage(tmp,0,0,tmp.width,tmp.height,x-brush/2,y-brush/2,brush,brush);ctx.imageSmoothingEnabled=true;};
    c.addEventListener('pointerdown',e=>{snapshot();down=true;paint(e);});c.addEventListener('pointermove',paint);addEventListener('pointerup',()=>down=false);
    addBtn(T.process,async()=>{const b=await toBlob(c,'image/png');download(b,'blurred.png');status(downloadDetail('blurred.png',b.size));});}
   else{let pickedColours=[];const showPalette=()=>{const ctx=c.getContext('2d');const d=ctx.getImageData(0,0,c.width,c.height).data;
     let pal=paletteFromPixels(d,clampNumber(val('c-count'),1,12));
     for(const h of [...pickedColours].reverse())pal=addPickedColour(pal,h);
     actions.innerHTML=`<div class="palette">${pal.map(h=>`<button class="swatch${pickedColours.includes(h)?' picked':''}" style="background:${h}" data-hex="${h}" aria-label="${h}${pickedColours.includes(h)?' · '+T.picked:''}" title="${h}${pickedColours.includes(h)?' · '+T.picked:''}"><span>${h}${pickedColours.includes(h)?' ★':''}</span></button>`).join('')}</div>`;
     $$('.swatch',actions).forEach(b=>b.addEventListener('click',()=>navigator.clipboard?.writeText(b.dataset.hex)));
     const dl=document.createElement('button');dl.className='btn primary';dl.id='paletteDownload';dl.textContent=T.downloadPalette;
     dl.addEventListener('click',async()=>{const pc=canvasOf(Math.max(1,pal.length)*160,220),px=pc.getContext('2d');
      pal.forEach((h,i)=>{px.fillStyle=h;px.fillRect(i*160,0,160,160);px.fillStyle='#111';px.font='700 24px monospace';px.textAlign='center';px.fillText(h,i*160+80,200);});
      const pb=await toBlob(pc,'image/png');download(pb,'picfixowl-palette.png');status(downloadDetail('picfixowl-palette.png',pb.size));});
     actions.append(dl);};
    showPalette();$('#c-count')?.addEventListener('change',showPalette);
    c.addEventListener('click',e=>{const r=c.getBoundingClientRect();const x=Math.floor((e.clientX-r.left)*c.width/r.width),y=Math.floor((e.clientY-r.top)*c.height/r.height);
     const d=c.getContext('2d').getImageData(x,y,1,1).data,hex=hexOf(d[0],d[1],d[2]);
     if(!pickedColours.includes(hex))pickedColours.unshift(hex);
     showPalette();status(`${T.picked}: ${hex} · RGB ${d[0]},${d[1]},${d[2]}`);});}
  }catch(e){status(e.message,true);}
 }
 function addBtn(label,fn){const b=document.createElement('button');b.className='btn primary';b.textContent=label;b.addEventListener('click',fn);actions.append(b);return b;}
 async function composeBg(full=false){const{tmp,orig,label,selected}=bgState;
  const rect=full?{x:0,y:0,w:tmp.width,h:tmp.height,tw:tmp.width,th:tmp.height}:photoCropRect(tmp.width,tmp.height,val('c-bgsize')||'original',val('c-bgzoom'),val('c-bgposx'),val('c-bgposy'));
  const c=canvasOf(rect.tw,rect.th),ctx=c.getContext('2d');
  const bgOut=val('c-bgout')||'transparent';
  if(bgOut!=='transparent'){ctx.fillStyle=bgOut==='custom'?(val('c-bgcolor')||'#ffffff'):bgOut;ctx.fillRect(0,0,c.width,c.height);}
  const img=new ImageData(new Uint8ClampedArray(orig.data),tmp.width,tmp.height);
  applySelection(img.data,label,selected,Math.max(20,alphaCut(val('c-bgthresh')??50)));
  const t2=canvasOf(tmp.width,tmp.height);t2.getContext('2d').putImageData(img,0,0);ctx.drawImage(t2,rect.x,rect.y,rect.w,rect.h,0,0,c.width,c.height);
  return toBlob(c,'image/png');}
 function renderBgPicker(blob){const{file,listed,selected,tmp,label}=bgState;
  const total=tmp.width*tmp.height;
  preview.innerHTML=`<figure class="file-preview"><img id="bgPreviewImg" class="checker" alt="" src="${URL.createObjectURL(blob)}"><figcaption>${baseName(file.name).replace(/[<>&"]/g,'')}-no-bg.png · ${formatBytes(blob.size)}</figcaption></figure>
  <p class="bg-pick-note">${T.bgPick}</p>
  <div class="bg-subjects" role="group" aria-label="${T.bgPick}">${listed.map((c,i)=>`<button type="button" class="btn bg-subject" data-id="${c.id}" aria-pressed="${selected.has(c.id)}">${selected.has(c.id)?'✓':'○'} ${T.bgSubject(i+1)} · ${Math.max(1,Math.round(c.n/total*100))}%</button>`).join('')}</div>`;
  const refresh=async()=>{const b=await composeBg(true);const img=$('#bgPreviewImg');const old=img.src;img.src=URL.createObjectURL(b);if(old.startsWith('blob:'))URL.revokeObjectURL(old);
   $$('.bg-subject',preview).forEach((btn,i)=>{const on=selected.has(listed[i].id);btn.setAttribute('aria-pressed',on);btn.textContent=`${on?'✓':'○'} ${T.bgSubject(i+1)} · ${Math.max(1,Math.round(listed[i].n/total*100))}%`;});};
  const toggle=id=>{if(id<0||!listed.some(c=>c.id===id))return;selected.has(id)?selected.delete(id):selected.add(id);refresh();};
  $$('.bg-subject',preview).forEach(btn=>btn.addEventListener('click',()=>toggle(+btn.dataset.id)));
  $('#bgPreviewImg')?.addEventListener('click',e=>{const r=e.target.getBoundingClientRect();
   const x=Math.floor((e.clientX-r.left)*tmp.width/r.width),y=Math.floor((e.clientY-r.top)*tmp.height/r.height);
   if(x>=0&&y>=0&&x<tmp.width&&y<tmp.height)toggle(label[y*tmp.width+x]);});
  const frame=$('#bgCropFrame');if(frame){let drag=null;
   frame.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,px:+val('c-bgposx')||50,py:+val('c-bgposy')||50};frame.setPointerCapture(e.pointerId);e.preventDefault();});
   frame.addEventListener('pointermove',e=>{if(!drag)return;const img=$('#bgPreviewImg'),r=img.getBoundingClientRect(),rect=photoCropRect(tmp.width,tmp.height,val('c-bgsize'),val('c-bgzoom'),drag.px,drag.py);
    const slackX=Math.max(1,tmp.width-rect.w),slackY=Math.max(1,tmp.height-rect.h);
    const px=Math.min(100,Math.max(0,drag.px+(e.clientX-drag.x)/r.width*tmp.width/slackX*100));
    const py=Math.min(100,Math.max(0,drag.py+(e.clientY-drag.y)/r.height*tmp.height/slackY*100));
    $('#c-bgposx').value=Math.round(px);$('#c-bgposy').value=Math.round(py);
    ['c-bgposx','c-bgposy'].forEach(id=>{const o=$('#'+id+'-out');if(o)o.textContent=$('#'+id).value;});
    const nr=photoCropRect(tmp.width,tmp.height,val('c-bgsize'),val('c-bgzoom'),px,py);
    frame.style.left=nr.x/tmp.width*100+'%';frame.style.top=nr.y/tmp.height*100+'%';});
   frame.addEventListener('pointerup',()=>drag=null);}}
 async function processOne(file){
  if(tool==='remove-background'){const t0=performance.now();cancelled=false;
   const prof=bgProfile(navigator.userAgent,innerWidth,navigator.maxTouchPoints||0);
   const loading=`${T.bgLoading} (${prof.mb}MB)`;status(loading);setProgress(0,loading);
   let removeBackground;
   for(let attempt=0;attempt<2&&!removeBackground;attempt++){
    try{({removeBackground}=await import('https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.7.0/+esm'+(attempt?'?retry=1':'')));}
    catch(e){if(attempt) {hideProgress();showBgFailActions();throw new Error(`${T.bgFail} [${bgErrorCode(e)}] ${bgErrorDetail(e)}`);} await new Promise(r=>setTimeout(r,800));}}
   // Normalize first: HEIC decode + cap size, so the model never decodes a full-res/HEIC original (mobile OOM / decode fail).
   const normalize=async maxEdge=>{const bmp=await loadBitmap(file,status);const[sw,sh]=bgScaledSize(bmp.width,bmp.height,maxEdge);
    const c=canvasOf(sw,sh),ctx=c.getContext('2d');if(file.type!=='image/png'){ctx.fillStyle='#fff';ctx.fillRect(0,0,sw,sh);}ctx.drawImage(bmp,0,0,sw,sh);
    if(!isHeicFile(file))bmp.close?.();/* HEIC bitmap is cached for retry — do not close */const blob=await toBlob(c,file.type==='image/png'?'image/png':'image/jpeg',0.92);if(!blob)throw new Error('decode: canvas encode failed');return blob;};
   const run=async(profile,proxyToWorker=true)=>{const input=await normalize(profile.maxEdge);checkCancel();
    const restoreFetch=installBgFetch();
    try{return await removeBackground(input,{model:profile.model,device:'cpu',proxyToWorker,publicPath:BG_PUBLIC_PATH,output:{format:'image/png',type:'foreground'},
     progress:(key,cur,total)=>{checkCancel();if(total){const p=Math.round(cur/total*100);status(cur<total?T.bgDownloading(p):T.bgWorking);setProgress(cur<total?p:100,cur<total?T.bgDownloading(p):T.bgWorking);}}});}finally{restoreFetch();}};
   let out;
   try{out=await run(prof);}
   catch(e){if(cancelled){hideProgress();throw e;}
    if(bgErrorCode(e)==='decode'){hideProgress();showBgFailActions();throw new Error(`${T.bgFail} [decode] ${bgErrorDetail(e)}`);}
    // Auto-retry once: smaller model + smaller input + proxyToWorker:false. On phones the
    // first config already is quint8, so toggling the worker proxy is what makes the config
    // differ — a rejected session init is memoized per config and would fail instantly again.
    try{status(T.bgRetry);setProgress(0,T.bgRetry);out=await run({...BG_MODELS.fallback},false);}
    catch(e2){hideProgress();if(cancelled)throw e2;showBgFailActions();throw new Error(`${T.bgFail} [${bgErrorCode(e2)}] ${bgErrorDetail(e2)}`);}}
   checkCancel();status(T.bgWorking);setProgress(100,T.bgWorking);
   const bmp=await createImageBitmap(out);
   const tmp=canvasOf(bmp.width,bmp.height),tctx=tmp.getContext('2d');tctx.drawImage(bmp,0,0);
   const orig=tctx.getImageData(0,0,tmp.width,tmp.height);
   const{label,comps}=labelComponents(orig.data,tmp.width,tmp.height,alphaCut(val('c-bgthresh')??50));
   const thresh=Math.max(50,(comps[0]||0)*0.003);
   const listed=comps.map((n,id)=>({id,n})).filter(c=>c.n>=thresh).slice(0,12);
   bgState={file,tmp,orig,label,listed,selected:new Set(listed.length?[listed[0].id]:[])};
   const blob=await composeBg(true);
   renderBgPicker(blob);
   const doneSec=((performance.now()-t0)/1000).toFixed(1);bgState.doneSec=doneSec;
   hideProgress();try{localStorage.setItem(bgModelCacheKey(prof.model),'1');}catch(e){}status(T.bgDone(doneSec)+' '+T.bgPick);
   return{blob,name:baseName(file.name)+'-no-bg.png',bgFlag:true};}
  const bmp=await loadBitmap(file,status);let c,ctx,type=val('c-format')||'image/jpeg',q=(+val('c-quality')||90)/100;
  const draw=(w,h)=>{c=canvasOf(w,h);ctx=c.getContext('2d');return c;};
  if(tool==='compress'){let scale=preset.maxW?Math.min(1,preset.maxW/bmp.width):1;if(!validateTargetKB(val('c-target')))throw new Error(T.badTarget);const target=(+val('c-target'))*1024;
   for(let i=0;i<14;i++){draw(bmp.width*scale,bmp.height*scale);ctx.drawImage(bmp,0,0,c.width,c.height);
    const blob=await toBlob(c,type,Math.max(.25,q));if(blob.size<=target||i===13)return{blob,name:baseName(file.name)+'-compressed.'+extOf(type)};
    if(q>.35)q-=targetQualityStep();else scale*=.85;}}
  if(tool==='resize'){if(!validateSize(val('c-w'),val('c-h')))throw new Error(T.badSize);draw(+val('c-w'),+val('c-h'));ctx.drawImage(bmp,0,0,c.width,c.height);}
  if(tool==='convert'){draw(bmp.width,bmp.height);if(type==='image/jpeg'){ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);}ctx.drawImage(bmp,0,0);}
  if(tool==='remove-exif'){draw(bmp.width,bmp.height);if(type==='image/jpeg'){ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);}ctx.drawImage(bmp,0,0);}
  if(tool==='rotate'){const a=clampNumber(val('c-angle'),-180,180)*Math.PI/180,flip=val('c-flip');
   const w=Math.abs(bmp.width*Math.cos(a))+Math.abs(bmp.height*Math.sin(a)),h=Math.abs(bmp.width*Math.sin(a))+Math.abs(bmp.height*Math.cos(a));
   draw(w,h);ctx.translate(c.width/2,c.height/2);ctx.rotate(a);ctx.scale(flip==='h'?-1:1,flip==='v'?-1:1);ctx.drawImage(bmp,-bmp.width/2,-bmp.height/2);}
  if(tool==='crop'){let rw,rh;const r=val('c-ratio');
   if(r==='free'){rw=+val('c-rw')||1;rh=+val('c-rh')||1;}else[rw,rh]=r.split(':').map(Number);
   const target=rw/rh;let sw=bmp.width,sh=bmp.width/target;if(sh>bmp.height){sh=bmp.height;sw=sh*target;}
   draw(sw,sh);if(cropShapeForRatio(val('c-shape')||(preset.circle?'circle':'rect'),rw,rh)==='circle'){ctx.beginPath();ctx.arc(c.width/2,c.height/2,Math.min(c.width,c.height)/2,0,7);ctx.clip();type='image/png';}
   ctx.drawImage(bmp,cropOffset(bmp.width,sw,val('c-posx')==null?50:val('c-posx')),cropOffset(bmp.height,sh,val('c-posy')==null?50:val('c-posy')),sw,sh,0,0,c.width,c.height);}
  if(tool==='id-photo'){if(!validateSize(val('c-w'),val('c-h')))throw new Error(T.badSize);const w=+val('c-w'),h=+val('c-h');draw(w,h);ctx.fillStyle=val('c-bg')||'#fff';ctx.fillRect(0,0,w,h);
   const s=Math.max(w/bmp.width,h/bmp.height);ctx.drawImage(bmp,(w-bmp.width*s)/2,(h-bmp.height*s)/2,bmp.width*s,bmp.height*s);type='image/jpeg';}
  if(tool==='add-text'||tool==='meme'){draw(bmp.width,bmp.height);ctx.drawImage(bmp,0,0);
   const size=+val('c-size')||48;ctx.font=`800 ${size}px ${val('c-font')||'system-ui,sans-serif'}`;ctx.textAlign='center';
   const line=(txt,y,fill)=>{ctx.lineWidth=size/6;ctx.strokeStyle='rgba(0,0,0,.75)';ctx.strokeText(txt,c.width/2,y);ctx.fillStyle=fill;ctx.fillText(txt,c.width/2,y);};
   if(tool==='meme'){line((val('c-top')||'').toUpperCase(),size+10,'#fff');line((val('c-bottom')||'').toUpperCase(),c.height-16,'#fff');}
   else if(preset.watermark){ctx.save();ctx.translate(c.width/2,c.height/2);ctx.rotate(-Math.PI/7);ctx.globalAlpha=.45;line(val('c-text')||'',0,val('c-color')||'#fff');ctx.restore();}
   else line(val('c-text')||'',val('c-pos')==='top'?size+16:val('c-pos')==='center'?c.height/2:c.height-24,val('c-color')||'#fff');type='image/jpeg';}
  const blob=await toBlob(c,type,q);
  return{blob,name:baseName(file.name)+'-fixed.'+extOf(type)};}
 async function renderCollage(cell){
  const cols=clampNumber(val('c-cols'),1,6),rows=Math.ceil(files.length/cols);
  const c=canvasOf(cols*cell,rows*cell),ctx=c.getContext('2d');ctx.fillStyle=val('c-bg')||'#fff';ctx.fillRect(0,0,c.width,c.height);
  for(let i=0;i<files.length;i++){const bmp=await loadBitmap(files[i],status);const s=Math.max(cell/bmp.width,cell/bmp.height);
   ctx.save();ctx.beginPath();ctx.rect(i%cols*cell,Math.floor(i/cols)*cell,cell,cell);ctx.clip();
   ctx.drawImage(bmp,i%cols*cell+(cell-bmp.width*s)/2,Math.floor(i/cols)*cell+(cell-bmp.height*s)/2,bmp.width*s,bmp.height*s);ctx.restore();
   if(preset.labels&&i<2){ctx.font=`800 ${Math.round(cell*0.073)}px system-ui`;ctx.fillStyle='#fff';ctx.strokeStyle='rgba(0,0,0,.7)';const t=i?'AFTER':'BEFORE';
    ctx.strokeText(t,i%cols*cell+24,cell*0.1);ctx.fillText(t,i%cols*cell+24,cell*0.1);}}
  return c;}
 async function processCollage(){const b=await toBlob(await renderCollage(600),'image/jpeg',.9);
  download(b,'collage.jpg');status(downloadDetail('collage.jpg',b.size));}
 let collageTimer;function collagePreview(){if(tool!=='collage'||!files.length)return;clearTimeout(collageTimer);
  collageTimer=setTimeout(async()=>{try{const b=await toBlob(await renderCollage(220),'image/jpeg',.85);
   let img=$('#collagePreviewImg');
   if(!img){preview.innerHTML=`<figure class="file-preview"><img id="collagePreviewImg" alt="${T.collagePreview}"><figcaption id="collagePreviewCap"></figcaption></figure>`;img=$('#collagePreviewImg');}
   $('#collagePreviewCap').textContent=`${T.collagePreview} · ${filesText(files.length)}`;
   const old=img.src;img.src=URL.createObjectURL(b);if(old.startsWith('blob:'))URL.revokeObjectURL(old);clearError();}catch(e){status(e.message,true);}},250);}
 async function ensureBgConsent(){
  const prof=bgProfile(navigator.userAgent,innerWidth,navigator.maxTouchPoints||0);
  if(await bgModelDownloaded(prof))return true;
  return await new Promise(resolve=>{
   const ea=$('#errorActions');
   ea.innerHTML=`<div class="bg-consent" role="alertdialog" aria-label="${T.bgConsent(prof.mb)}"><p class="bg-fail-help">⬇ ${T.bgConsent(prof.mb)}</p><div class="drop-actions"><button class="btn primary" id="bgConsentYes" type="button">${T.bgConsentYes(prof.mb)}</button><button class="btn" id="bgConsentNo" type="button">${T.bgConsentNo}</button></div></div>`;
   $('#bgConsentYes')?.addEventListener('click',()=>{ea.innerHTML='';resolve(true);});
   $('#bgConsentNo')?.addEventListener('click',()=>{ea.innerHTML='';status(T.bgConsentDeclined);resolve(false);});
   $('#bgConsentYes')?.focus();});}
 function ensureGo(){
  if(['blur','colour-picker'].includes(tool)||$('#goBtn'))return;
  const go=document.createElement('button');go.id='goBtn';go.className='btn primary';go.textContent=T.process;
  go.addEventListener('click',async()=>{if(!files.length){status(T.noFile,true);zone.focus();input.click();return;}
   if(tool==='compress'&&!validateTargetKB(val('c-target'))){status(T.badTarget,'number');$('#c-target')?.focus();return;}
   if((tool==='resize'||tool==='id-photo')&&!validateSize(val('c-w'),val('c-h'))){status(T.badSize,'number');return;}
   if(tool==='remove-background'&&!(bgState&&bgState.file===files[0])&&!(await ensureBgConsent()))return;
   go.disabled=true;results=[];cancelled=false;$('#errorActions').innerHTML='';setProgress(0,'');
   try{if(tool==='remove-background'&&bgState&&bgState.file===files[0]){
     const blob=await composeBg(),sz=val('c-bgsize')||'original',name=baseName(files[0].name)+'-no-bg'+(sz!=='original'?'-'+sz.toUpperCase():'')+'.png';
     download(blob,name);status(downloadDetail(name,blob.size));}
    else if(tool==='remove-background'){const r=await processOne(files[0]);results=[r];
     // Done — download means download: save the PNG now; the button then becomes
     // Download selected for re-export after subject/size changes.
     download(r.blob,r.name);status(statusEl.textContent+' '+downloadDetail(r.name,r.blob.size));
     go.textContent=T.bgDownload;}
    else if(tool==='collage')await processCollage();
    else{for(let i=0;i<files.length;i+=5){ // batches of 5, release between
      for(const f of files.slice(i,i+5)){checkCancel();status(`${results.length+1}/${files.length}`);setProgress(Math.round(results.length/files.length*100),`${results.length+1}/${files.length}`);results.push(await processOne(f));}
      await new Promise(r=>setTimeout(r,30));}
     let detail;
     if(results.length===1){download(results[0].blob,results[0].name);detail=downloadDetail(results[0].name,results[0].blob.size);}
     else{const zip=makeZip(await Promise.all(results.map(async r=>({name:r.name,data:new Uint8Array(await r.blob.arrayBuffer())}))));
      download(zip,'picfixowl.zip');detail=zipDetail('picfixowl.zip',zip.size,results.map(r=>r.name));}
     status(tool==='remove-exif'?T.exifDone+' '+detail:tool==='remove-background'?statusEl.textContent+' '+detail:detail);}
   }catch(e){status(e.message,true);}hideProgress();go.disabled=false;});
  actions.append(go);}
 ensureGo();
 (async()=>{if(tool==='remove-background'){const prof=bgProfile(navigator.userAgent,innerWidth,navigator.maxTouchPoints||0);
   if(await bgModelDownloaded(prof)){const n=$('#bgNotice');if(n)n.hidden=true;}}
  const f=await takeStashedFiles();
  if(tool==='remove-background'){const saved=await takeBgResult();
   if(saved?.file&&saved.origBuffer&&saved.labelBuffer&&(!f.length||saved.file.name===f[0].name)){
    files=[saved.file];window.__picfixFiles=files;ensureGo();
    const tmp=canvasOf(saved.width,saved.height);
    const orig=new ImageData(new Uint8ClampedArray(saved.origBuffer),saved.width,saved.height);
    tmp.getContext('2d').putImageData(orig,0,0);
    bgState={file:saved.file,tmp,orig,label:new Int32Array(saved.labelBuffer),
     listed:saved.listed||[],selected:new Set(saved.selected||[]),doneSec:saved.doneSec||''};
    if(!bgState.selected.size&&bgState.listed.length)bgState.selected.add(bgState.listed[0].id);
    renderBgPicker(await composeBg(true));
    const gb=$('#goBtn');if(gb)gb.textContent=T.bgDownload;
    status((saved.doneSec?T.bgDone(saved.doneSec)+' ':'')+T.bgPick);
    return;}}
  if(f.length)pick(f);})();
}

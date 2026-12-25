import {test} from 'node:test';import assert from 'node:assert';
import {TOOLS} from '../src/data.mjs';
import {languageAliasPath,redirectTarget,notFoundPath,validateCount,isRemoveBgPath,cspFor,TOOLS as WTOOLS} from '../public/_worker.js';
// app.js touches DOM at import in browser only for header; guard: it uses optional chaining mostly,
// but top-level document access requires a stub.
globalThis.document={documentElement:{lang:'en',dataset:{}},querySelector:()=>null,querySelectorAll:()=>[],addEventListener:()=>{},body:{dataset:{}}};
globalThis.localStorage={getItem:()=>null,setItem:()=>{}};
globalThis.matchMedia=()=>({matches:false});
globalThis.addEventListener=()=>{};
const app=await import('../src/app.js');
test('13 tools, each 3 uses + 1 custom',()=>{assert.equal(TOOLS.length,13);
 for(const t of TOOLS){assert.equal(t.uses.length,4,t.id);assert.equal(t.uses.filter(u=>u.preset.custom).length,1,t.id);
  assert.equal(t.name.length,3);assert.equal(t.desc.length,3);}});
test('all use slugs unique',()=>{const s=TOOLS.flatMap(t=>[t.id,...t.uses.map(u=>u.slug)]);assert.equal(new Set(s).size,s.length);});
test('worker tool list matches catalogue',()=>assert.deepEqual(WTOOLS,TOOLS.map(t=>t.id)));
test('language aliases',()=>{
 assert.equal(languageAliasPath('/en/tools/compress'),'/tools/compress');
 assert.equal(languageAliasPath('/en-us/'),'/');assert.equal(languageAliasPath('/en-gb'),'/');
 assert.equal(languageAliasPath('/zh/tools/crop'),'/zh-hant/tools/crop');
 assert.equal(languageAliasPath('/zh-hk/'),'/zh-hant/');assert.equal(languageAliasPath('/zh-tw'),'/zh-hant/');
 assert.equal(languageAliasPath('/tc/tools/meme'),'/zh-hant/tools/meme');
 assert.equal(languageAliasPath('/zh-cn/tools/meme'),'/zh-hans/tools/meme');
 assert.equal(languageAliasPath('/sc'),'/zh-hans/');
 assert.equal(languageAliasPath('/zh-hant/tools/meme'),null);
 assert.equal(languageAliasPath('/tools/meme'),null);});
test('redirect www + alias preserves query',()=>{
 assert.equal(redirectTarget('https://www.picfixowl.com/zh/tools/crop?x=1'),'https://picfixowl.com/zh-hant/tools/crop?x=1');
 assert.equal(redirectTarget('https://picfixowl.com/tools/crop'),null);});
test('localized 404 path',()=>{assert.equal(notFoundPath('/zh-hant/nope'),'/zh-hant/404');
 assert.equal(notFoundPath('/zh-hans/nope'),'/zh-hans/404');assert.equal(notFoundPath('/nope'),'/404');});
test('count validation',()=>{assert.deepEqual(validateCount({tool:'compress',lang:'en'}),{tool:'compress',lang:'en'});
 assert.equal(validateCount({tool:'nope',lang:'en'}),null);assert.equal(validateCount(null),null);});
test('batch limits 50 files / 50MB',()=>{assert.equal(app.MAX_FILES,50);
 assert.ok(app.validateFiles([{size:100}]));
 assert.ok(!app.validateFiles(Array(51).fill({size:1})));
 assert.ok(!app.validateFiles([{size:51*1024*1024}]));});
test('crc32 known value',()=>assert.equal(app.crc32(new TextEncoder().encode('123456789')),0xCBF43926));
test('zip structure',async()=>{const z=app.makeZip([{name:'a.txt',data:new TextEncoder().encode('hello')}]);
 const buf=new Uint8Array(await z.arrayBuffer());
 assert.equal(new DataView(buf.buffer).getUint32(0,true),0x04034b50);
 assert.ok(buf.length>50);});
test('hex + palette',()=>{assert.equal(app.hexOf(255,90,95),'#FF5A5F');
 const data=new Uint8ClampedArray(16*40);for(let i=0;i<data.length;i+=4){data[i]=240;data[i+1]=16;data[i+2]=16;data[i+3]=255;}
 assert.deepEqual(app.paletteFromPixels(data,3),['#F01010']);});
test('formatBytes',()=>{assert.equal(app.formatBytes(500),'500 B');assert.equal(app.formatBytes(2048),'2.0 KB');assert.equal(app.formatBytes(1048576),'1.00 MB');});
test('regression: prepare must not delete Done button for non-interactive tools',async()=>{
 const src=await import('node:fs').then(fs=>fs.readFileSync('src/app.js','utf8'));
 assert.ok(!src.includes("preview.innerHTML='';actions.innerHTML='';"),'old bug pattern');
 assert.ok(src.includes('ensureGo();try{await loadBitmap'),'prepare re-ensures go button + validates file');
 assert.ok(src.includes('livePreview'),'live preview for Medium fix');
 assert.ok(src.includes('__picfixFiles'),'language switch preserves files');
 assert.ok(src.includes('badSize')&&src.includes('exifDone'),'invalid size + EXIF report');
 assert.ok(src.includes('file-preview'),'preview with filename/size');});
test('R2 M1/M2 validators: empty size + compress target 0/invalid rejected',()=>{
 assert.equal(app.validateSize('','1080'),false);assert.equal(app.validateSize(0,100),false);
 assert.equal(app.validateSize('1080','1080'),true);
 assert.equal(app.validateTargetKB(0),false);assert.equal(app.validateTargetKB(''),false);
 assert.equal(app.validateTargetKB('abc'),false);assert.equal(app.validateTargetKB(9),false);
 assert.equal(app.validateTargetKB(20001),false);assert.equal(app.validateTargetKB(100),true);});
test('R2 M1-M4 source guards: messages, palette download, search empty state',async()=>{
 const src=await import('node:fs').then(fs=>fs.readFileSync('src/app.js','utf8'));
 for(const k of ['noFile','badTarget','downloadPalette','noResults','clearSearch'])
  assert.equal(src.split(k+':').length-1,3,k+' trilingual');
 assert.ok(src.includes("status(T.noFile,true)"),'M1 no-file message');
 assert.ok(src.includes('validateTargetKB(val(\'c-target\'))'),'M2 validated before download');
 assert.ok(!src.includes("(+val('c-target')||200)"),'M2 silent default removed');
 assert.ok(src.includes('paletteDownload')&&src.includes('picfixowl-palette.png'),'M3 palette download');
 assert.ok(src.includes('searchEmpty')&&src.includes('clearSearch'),'M4 search empty state');});
test('R4 Low grammar: 1 file / 1 image, N files / N images',()=>{
 assert.equal(app.filesText(1,'en'),'1 file ready');assert.equal(app.filesText(2,'en'),'2 files ready');
 assert.equal(app.pickedText(1,'en'),'1 image ready — what do you want to do?');
 assert.ok(app.pickedText(3,'en').startsWith('3 images ready'));
 assert.ok(app.filesText(1,'zh-hant').includes('1 個檔案'));assert.ok(app.pickedText(1,'zh-hans').includes('1 张图片'));});
test('R4 crop offset by position %',()=>{
 assert.equal(app.cropOffset(1000,400,0),0);assert.equal(app.cropOffset(1000,400,50),300);
 assert.equal(app.cropOffset(1000,400,100),600);assert.equal(app.cropOffset(400,400,80),0);
 assert.equal(app.cropOffset(1000,400,150),600);assert.equal(app.cropOffset(1000,400,-5),0);});
test('R4 download detail + ZIP detail',()=>{
 assert.equal(app.downloadDetail('a-fixed.jpg',2048,'en'),'✓ Downloaded a-fixed.jpg · 2.0 KB');
 assert.ok(app.downloadDetail('x.png',500,'zh-hant').includes('已下載 x.png · 500 B'));
 const z=app.zipDetail('picfixowl.zip',1048576,['a.jpg','b.jpg'],'en');
 assert.ok(z.includes('picfixowl.zip · 1.00 MB · 2 files inside: a.jpg, b.jpg'),z);
 const z1=app.zipDetail('picfixowl.zip',100,['only.jpg'],'en');assert.ok(z1.includes('1 file inside'),z1);
 const many=app.zipDetail('picfixowl.zip',100,['1','2','3','4','5','6','7'],'zh-hant');
 assert.ok(many.includes('內含 7 個檔案')&&many.includes('…'),many);});
test('R4 picked colour goes to palette top, deduped',()=>{
 assert.deepEqual(app.addPickedColour(['#111111','#222222'],'#FF0000'),['#FF0000','#111111','#222222']);
 assert.deepEqual(app.addPickedColour(['#FF0000','#111111'],'#FF0000'),['#FF0000','#111111']);});
test('R4 source guards: undo, crop sliders, id preset+face guide, collage preview, picked palette',async()=>{
 const src=await import('node:fs').then(fs=>fs.readFileSync('src/app.js','utf8'));
 for(const k of ['downloaded','undo','faceGuide','collagePreview'])
  assert.equal(src.split(k+':').length-1,3,k+' trilingual');
 assert.ok(src.includes("undoBtn.id='undoBtn'")&&src.includes('undoStack.length>20'),'blur undo stack capped');
 assert.ok(src.includes("range('c-posx'")&&src.includes("range('c-posy'")&&src.includes('cropOffset(bmp.width'),'crop position');
 assert.ok(src.includes("sel('c-idpreset'")&&src.includes('413x531')&&src.includes('face-oval'),'id preset + face guide');
 assert.ok(src.includes('collagePreviewImg')&&src.includes('renderCollage(220)'),'collage merged preview');
 assert.ok(src.includes('pickedColours')&&src.includes('addPickedColour(pal,h)'),'picked colour in palette');
 assert.ok(!src.includes("status('✓')"),'no bare checkmark status left');
 const gen=await import('node:fs').then(fs=>fs.readFileSync('scripts/generate.mjs','utf8'));
 assert.ok(gen.includes("t.id==='collage'")&&gen.includes('not a ZIP'),'collage steps not ZIP');
 assert.ok(gen.includes("VERSION='v0.1.29'"),'version bump');
 assert.ok(gen.includes("dist/version.json")&&gen.includes("VERSION.replace(/^v/,'')"),'version.json from VERSION');});
test('rotate default angle 0, presets keep angle (#31 Medium)',()=>{assert.equal(app.rotateDefaultAngle({}),0);assert.equal(app.rotateDefaultAngle({custom:1}),0);assert.equal(app.rotateDefaultAngle({flip:'h'}),0);assert.equal(app.rotateDefaultAngle({angle:90}),90);assert.equal(app.rotateDefaultAngle({angle:2}),2);assert.equal(app.rotateDefaultAngle({angle:0}),0);});
test('numeric clamp for range hint validation (#31 Medium)',()=>{assert.equal(app.clampNumber(5,1,10),5);assert.equal(app.clampNumber(99,1,10),10);assert.equal(app.clampNumber(-3,-180,180),-3);assert.equal(app.clampNumber(999,-180,180),180);assert.equal(app.clampNumber('',10,20000),10);assert.equal(app.clampNumber('abc',1,6),1);});
test('preset/crop sync helpers (#31 Medium 3)',()=>{
 assert.equal(app.presetForSize(1080,1080,['custom','1080x1080']),'1080x1080');
 assert.equal(app.presetForSize(1000,1080,['custom','1080x1080']),'custom');
 assert.deepEqual(app.ratioParts('16:9'),[16,9]);assert.equal(app.ratioParts('free'),null);
 assert.equal(app.ratioForParts(16,9,['1:1','16:9','free']),'16:9');
 assert.equal(app.ratioForParts(5,3,['1:1','16:9','free']),'free');});
test('source guards: error clears on correction, preset+ratio sync (#31 Medium 3)',async()=>{
 const src=await import('node:fs').then(fs=>fs.readFileSync('src/app.js','utf8'));
 assert.ok(src.includes("clearError('number')"),'correcting a number clears its error');
 assert.ok(src.includes('syncSizePreset')&&src.includes('presetForSize'),'manual size switches preset to custom/match');
 assert.ok(src.includes('ratioForParts')&&src.includes('ratioParts(ratioSel.value)'),'crop ratio and numbers sync both ways');
 assert.ok(src.includes("status(e.message,true)"),'errors are marked so they can be cleared');});

test('crop circle only for 1:1, non-square ratio switches to rect (#31 v0.1.8 Medium)',async()=>{
 assert.equal(app.cropShapeForRatio('circle',1,1),'circle');
 assert.equal(app.cropShapeForRatio('circle',16,9),'rect');
 assert.equal(app.cropShapeForRatio('circle',4,5),'rect');
 assert.equal(app.cropShapeForRatio('rect',1,1),'rect');
 assert.equal(app.cropShapeForRatio('circle',0,0),'rect');
 const src=await import('node:fs').then(fs=>fs.readFileSync('src/app.js','utf8'));
 assert.ok(src.includes('syncShape()'),'ratio change syncs shape');
 assert.ok(src.includes("cropShapeForRatio(val('c-shape')"),'process uses shape control, circle only 1:1');
 assert.ok(!src.includes('preset.circle||'),'preset circle no longer overrides shape');});

test('QM82 source guards: pressed sync, large scale, how-to, independent choose (#38)',async()=>{
 const fs=await import('node:fs');
 const src=fs.readFileSync('src/app.js','utf8'),gen=fs.readFileSync('scripts/generate.mjs','utf8'),css=fs.readFileSync('src/style.css','utf8');
 assert.ok(src.includes('function syncHeaderPressed()')&&src.includes('syncHeaderPressed();'),'pressed synced on load');
 assert.ok(src.includes('delete document.documentElement.dataset.font'),'A+ off deletes data-font');
 assert.ok(css.includes('[data-font="large"] body{font-size:19px}')&&css.includes('.btn[aria-pressed="true"]'),'large px scale + visible pressed');
 assert.ok(!gen.includes('role="button"'),'dropzone not role=button (no nested buttons)');
 assert.ok(gen.includes('id="homeChooseBtn"')&&gen.includes('id="chooseBtn"')&&gen.includes('id="cameraBtn"'),'independent Choose/Camera buttons');
 assert.ok(gen.includes('Download palette” button appears')&&gen.includes('下載色板」按鈕')&&gen.includes('下载色板」按钮'),'colour how-to trilingual');
 assert.ok(gen.includes('Done — download” button appears')&&gen.includes('完成 — 下載」按鈕'),'blur how-to');
 assert.ok(gen.includes('id="themeBtn" aria-pressed="false"'),'theme pressed initial');});

test('remove-background: fp16 + island cleanup + 88MB/cache notice trilingual (#48)',async()=>{
 assert.equal(app.BG_MODEL,'isnet_fp16');assert.equal(app.BG_MODEL_MB,88);
 // 100x100: main block 60x60=3600px + island 5x5=25px + faint pixel
 const W=100,H=100,d=new Uint8ClampedArray(W*H*4);
 const set=(x,y,a)=>{d[(y*W+x)*4+3]=a;};
 for(let y=20;y<80;y++)for(let x=20;x<80;x++)set(x,y,255);
 for(let y=2;y<7;y++)for(let x=2;x<7;x++)set(x,y,255);
 set(95,95,10);
 const r=app.cleanIslandAlpha(d,W,H);
 assert.equal(r.largest,3600);assert.equal(r.removed,1);assert.equal(r.removedPx,25);
 assert.equal(d[(4*W+4)*4+3],0,'island cleared');assert.equal(d[(50*W+50)*4+3],255,'main kept');
 assert.equal(d[(95*W+95)*4+3],0,'faint cleared');
 const fs=await import('node:fs');
 const src=fs.readFileSync('src/app.js','utf8'),gen=fs.readFileSync('scripts/generate.mjs','utf8'),w=fs.readFileSync('public/_worker.js','utf8');
 for(const k of ['bgNotice','bgLoading','bgFail','bgDone'])assert.equal(src.split(k+':').length-1,3,k+' trilingual');
 assert.ok(src.includes('88MB')&&src.includes('cache'),'88MB + cache notice');
 assert.ok(src.includes('labelComponents(orig.data'),'cleanup wired');
 assert.ok(gen.includes('88MB')&&gen.includes("t.id==='remove-background'"),'how-to 88MB notice');
 assert.ok(w.includes('staticimgly.com')&&w.includes('wasm-unsafe-eval'),'CSP model CDN + wasm');
 assert.ok(TOOLS.some(t=>t.id==='remove-background'),'catalogue has remove-background');});

test('subject picker: components sorted, multi-select alpha (#48)',async()=>{
 const W=100,H=100,d=new Uint8ClampedArray(W*H*4);
 const set=(x,y,a)=>{d[(y*W+x)*4+3]=a;};
 for(let y=20;y<80;y++)for(let x=20;x<80;x++)set(x,y,255);       // 3600
 for(let y=2;y<12;y++)for(let x=85;x<95;x++)set(x,y,255);        // 100
 const{label,comps}=app.labelComponents(d,W,H);
 assert.deepEqual(comps,[3600,100]);assert.equal(label[50*W+50],0);assert.equal(label[5*W+90],1);
 const d2=new Uint8ClampedArray(d);app.applySelection(d2,label,new Set([0]));
 assert.equal(d2[(50*W+50)*4+3],255);assert.equal(d2[(5*W+90)*4+3],0,'unselected dropped');
 const d3=new Uint8ClampedArray(d);app.applySelection(d3,label,new Set([0,1]));
 assert.equal(d3[(5*W+90)*4+3],255,'multi-select kept');
 const src=await import('node:fs').then(fs=>fs.readFileSync('src/app.js','utf8'));
 for(const k of ['bgPick','bgSubject','bgDownload'])assert.equal(src.split(k+':').length-1,3,k+' trilingual');
 assert.ok(src.includes('selected:new Set(listed.length?[listed[0].id]:[])'),'default largest');
 assert.ok(src.includes("toggle(label[y*tmp.width+x])"),'tap picture toggles subject');
 assert.ok(src.includes('bg-subject')&&src.includes('aria-pressed'),'subject list toggles');});

test('alpha threshold slider 0-100% default 50 live (#48)',async()=>{
 assert.equal(app.alphaCut(0),0);assert.equal(app.alphaCut(50),128);assert.equal(app.alphaCut(100),255);
 assert.equal(app.alphaCut(150),255);assert.equal(app.alphaCut(-5),0);
 const W=10,H=10,d=new Uint8ClampedArray(W*H*4);
 for(let i=0;i<W*H;i++)d[i*4+3]=100; // below 50% cut, above 30%
 assert.equal(app.labelComponents(d,W,H,app.alphaCut(50)).comps.length,0);
 assert.equal(app.labelComponents(d,W,H,app.alphaCut(30)).comps.length,1);
 const src=await import('node:fs').then(fs=>fs.readFileSync('src/app.js','utf8'));
 assert.ok(src.includes("range('c-bgthresh',L.bgThresh,50,0,100)"),'slider 0-100 default 50');
 assert.equal(src.split('bgThresh:').length-1,3,'bgThresh trilingual');
 assert.ok(src.includes('bgThreshTimer'),'live preview debounce');});

test('photo sizes ID/2R-8R/A4 crop rect (#52)',async()=>{
 assert.deepEqual(app.photoSizePx('id-1',800,1000),[295,413]);
 assert.deepEqual(app.photoSizePx('id-2',800,1000),[413,579]);
 assert.deepEqual(app.photoSizePx('2r',800,1000),[750,1050]);
 assert.deepEqual(app.photoSizePx('4r',1600,1000),[1800,1200],'landscape swaps');
 assert.deepEqual(app.photoSizePx('a4',800,1000),[2480,3508]);
 const r=app.photoCropRect(1000,1000,'4r',100,50,50);assert.equal(r.tw,1200);assert.equal(r.th,1800);
 assert.ok(Math.abs(r.w/r.h-2/3)<0.01);assert.ok(r.x>=0&&r.x+r.w<=1000.01);
 const z=app.photoCropRect(1000,1000,'4r',200,0,100);assert.ok(z.w<r.w);assert.equal(z.x,0);
 const src=await import('node:fs').then(fs=>fs.readFileSync('src/app.js','utf8'));
 for(const k of ['id-1','id-2','2r','3r','4r','5r','6r','8r','a4','bgCropFrame','c-bgsize'])assert.ok(src.includes(k),k);
 for(const k of ['photoSize','frameHint'])assert.equal(src.split(k+':').length-1,3,k+' trilingual');});

test('v0.1.15 mobile UX 1-5 source guards (#68)',async()=>{
 const fs=await import('node:fs');
 const src=fs.readFileSync('src/app.js','utf8'),gen=fs.readFileSync('scripts/generate.mjs','utf8'),css=fs.readFileSync('src/style.css','utf8');
 assert.ok(gen.includes('id="homeCameraBtn"')&&gen.includes('id="homeCameraInput"')&&gen.includes('capture="environment"'),'home album+camera');
 assert.ok(gen.includes('tool-chips')&&gen.includes('class="chip'),'tool chips nav');
 assert.ok(gen.includes('class="action-bar"')&&css.includes('.action-bar{position:sticky'),'sticky download bar');
 assert.ok(gen.includes('heicHint')&&src.includes('createImageBitmap(file);}catch'),'HEIC hint + native decode first');
 assert.ok(gen.includes('id="progressBar"')&&gen.includes('id="cancelBtn"')&&src.includes('checkCancel()'),'progress + cancel');
 assert.ok(src.includes('showBgFailActions')&&src.includes('retryBtn'),'bg fail exits');
 assert.ok(src.includes('isImageFile')&&src.includes('T.received'),'camera empty-type accepted + received status');
 for(const k of ['received','cancel','retry','bgFailHelp'])assert.equal(src.split(k+':').length-1,3,k+' trilingual');});

test('v0.1.16 Low3 fixes (#68): pasteowl logo, empty fav heading, preset survives language switch',async()=>{
 const fs=await import('node:fs');
 const src=fs.readFileSync('src/app.js','utf8'),gen=fs.readFileSync('scripts/generate.mjs','utf8');
 const logo=fs.readFileSync('public/icons/pasteowl.svg','utf8');
 assert.ok(logo.length>500&&!logo.includes('r="45"'),'real PasteOwl logo committed, not blank circle');
 assert.ok(gen.includes("'pasteowl.svg'")&&!gen.includes('../pasteowl'),'generate copies committed pasteowl logo');
 assert.ok(src.includes("favSec.hidden=!$$('#favGrid .card[data-search]')"),'search hides empty favourites heading');
 assert.ok(src.includes('picfixowl-controls:')&&src.includes('__picfixSaveControls')&&src.includes('sessionStorage.setItem(controlsKey'),'controls persist across language switch');});

test('v0.1.17 QM85 FAIL fixes (#68): preset size restore, privacy dedupe, Ctrl+K hint',async()=>{
 const fs=await import('node:fs');
 const src=fs.readFileSync('src/app.js','utf8'),gen=fs.readFileSync('scripts/generate.mjs','utf8');
 assert.ok(src.includes('!el.options||[...el.options]'),'number inputs restore saved size across language switch');
 assert.ok(src.includes("$('#c-h').value=h;saveControls();"),'preset change saves filled width/height');
 assert.ok(!gen.includes('trust-note')&&!gen.includes('<noscript><p>${s.privacy}'),'privacy note only in footer, not duplicated');
 assert.ok(src.includes("replace('⌘K','Ctrl+K')")&&src.includes('navigator.platform'),'search shortcut hint follows platform');});

test('v0.1.18 mobile bg fix (#71): quint8 phone, normalize HEIC+cap, auto-retry, error code',async()=>{
 assert.equal(app.bgProfile('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0)',390,5).model,'isnet_quint8');
 assert.equal(app.bgProfile('Mozilla/5.0 (iPhone)',390,5).mb,44);
 assert.equal(app.bgProfile('Mozilla/5.0 (Macintosh; Intel Mac OS X)',1440,0).model,'isnet_fp16');
 assert.deepEqual(app.bgScaledSize(4032,3024,1280),[1280,960]);
 assert.deepEqual(app.bgScaledSize(800,600,1280),[800,600]);
 assert.equal(app.bgErrorCode(new Error('Failed to fetch chunk')),'network');
 assert.equal(app.bgErrorCode(new Error('HEIC decode failed')),'decode');
 const fs=await import('node:fs');const src=fs.readFileSync('src/app.js','utf8');
 assert.ok(src.includes("device:'cpu'")&&src.includes('normalize(profile.maxEdge)')&&src.includes('loadBitmap(file,status)'),'cpu + normalize wired');
 assert.ok(src.includes('BG_MODELS.fallback')&&src.includes('bgErrorCode(e2)'),'auto-retry + error code');
 assert.equal(src.split('bgRetry:').length-1,3,'bgRetry trilingual');
 assert.ok(src.includes('44MB')&&src.includes('88MB'),'44/88MB notices');});

test('v0.1.19 bg CDN shim (#71): retry, cache, concurrency, error-code order',async()=>{
 assert.ok(app.bgIsModelUrl(app.BG_PUBLIC_PATH+'resources.json'));
 assert.ok(!app.bgIsModelUrl('https://cdn.jsdelivr.net/npm/x'));
 assert.equal(app.bgErrorCode(new Error('Failed to create session: "x"')),'model');
 assert.equal(app.bgErrorCode(new Error('Failed to fetch model chunk')),'network');
 let n=0;const flaky=async()=>{n++;if(n<3)throw new Error('fetch failed');return{ok:true,status:200};};
 const r=await app.bgFetchWithRetry(flaky,'u',{},3,async()=>{});assert.equal(r.ok,true);assert.equal(n,3);
 let m=0;await assert.rejects(app.bgFetchWithRetry(async()=>{m++;return{ok:false,status:503};},'u',{},3,async()=>{}));assert.equal(m,3);
 const fs=await import('node:fs');const src=fs.readFileSync('src/app.js','utf8');
 assert.ok(src.includes('installBgFetch')&&src.includes("caches.open('picfix-bg-v1')")&&src.includes('publicPath:BG_PUBLIC_PATH'),'shim wired');
 assert.ok(src.includes('active<3'),'concurrency cap 3');});

test('v0.1.20 iOS [model] fix (#71): COOP/COEP bg pages, worker-proxy fallback, raw error',async()=>{
 assert.ok(isRemoveBgPath('/tools/remove-background'));
 assert.ok(isRemoveBgPath('/zh-hant/tools/remove-background-transparent-png'));
 assert.ok(isRemoveBgPath('/zh-hans/tools/remove-background.html'));
 assert.ok(!isRemoveBgPath('/tools/compress'));
 assert.ok(!isRemoveBgPath('/'));
 assert.equal(app.bgErrorDetail(new Error('no available backend found. ERR: [wasm]  session\nfailed')),'no available backend found. ERR: [wasm] session failed');
 assert.ok(app.bgErrorDetail(new Error('x'.repeat(300))).length<=140);
 const fs=await import('node:fs');
 const src=fs.readFileSync('src/app.js','utf8'),w=fs.readFileSync('public/_worker.js','utf8'),gen=fs.readFileSync('scripts/generate.mjs','utf8');
 assert.ok(w.includes("'Cross-Origin-Opener-Policy','same-origin'")&&w.includes("'Cross-Origin-Embedder-Policy','require-corp'"),'COOP/COEP on bg pages');
 assert.ok(w.includes('secure(res,url.pathname)'),'pathname passed to secure');
 assert.ok(src.includes('proxyToWorker')&&src.includes('BG_MODELS.fallback},false)'),'fallback toggles worker proxy for fresh session');
 assert.ok(src.includes('bgErrorDetail(e2)'),'raw error detail shown');
 assert.ok(gen.includes("k!=='picfix-bg-v1'"),'SW keeps model cache across versions');});

test('v0.1.21 wasm blob import fix (#71): CSP allows blob script/connect for ORT glue',async()=>{
 const fs=await import('node:fs');const w=fs.readFileSync('public/_worker.js','utf8');
 assert.ok(w.includes("script-src 'self' blob:"),'script-src blob for dynamic import of wasm mjs blob');
 assert.ok(w.includes("connect-src 'self' blob:"),'connect-src blob for fetching wasm blob');
 assert.ok(w.includes("worker-src 'self' blob:"),'worker-src blob retained');
 assert.ok(w.includes("'Cross-Origin-Embedder-Policy','require-corp'"),'COEP retained for isolation');});

test('v0.1.22 sample + auto-download fix (#71 QM75 High1 unverified download)',async()=>{
 const fs=await import('node:fs');
 const src=fs.readFileSync('src/app.js','utf8'),gen=fs.readFileSync('scripts/generate.mjs','utf8');
 assert.ok(gen.includes("id=\"sampleBtn\"")&&gen.includes("t.id==='remove-background'"),'sample button only on remove-background');
 assert.equal(gen.split('sampleBtn:').length-1,3,'sampleBtn trilingual');
 assert.equal(src.split('sampleFail:').length-1,3,'sampleFail trilingual');
 assert.ok(src.includes("fetch('/og.png')")&&src.includes("'picfixowl-sample.png'")&&src.includes("$('#goBtn')?.click()"),'sample loads same-origin and runs Done flow');
 assert.ok(src.includes('download(r.blob,r.name)')&&src.includes('downloadDetail(r.name,r.blob.size)'),'Done downloads PNG immediately with detail');
 assert.ok(src.includes('go.textContent=T.bgDownload'),'re-export via Download selected retained');});

test('v0.1.22 phone CSP unsafe-eval (#71): bg pages only',()=>{
 assert.ok(cspFor('/tools/remove-background').includes("'unsafe-eval'"),'bg page allows unsafe-eval for ORT glue');
 assert.ok(cspFor('/zh-hant/tools/remove-background-transparent-png').includes("'unsafe-eval'"),'localized bg variant too');
 assert.ok(!cspFor('/tools/compress').includes("'unsafe-eval'"),'other tools keep stricter CSP');
 assert.ok(!cspFor('/').includes("'unsafe-eval'"),'home keeps stricter CSP');
 assert.ok(cspFor('/tools/remove-background').includes("'wasm-unsafe-eval'"),'wasm-unsafe-eval retained');});

test('v0.1.23 language switch keeps bg result (#71 QM89 Medium1)',async()=>{
 const fs=await import('node:fs');const src=fs.readFileSync('src/app.js','utf8');
 assert.ok(src.includes('await window.__picfixSaveBgResult?.()'),'language switch saves bg result before navigating');
 assert.ok(src.includes("put(result,'bgResult')")&&src.includes("get('bgResult')"),'bg result stashed in IndexedDB');
 assert.ok(src.includes('origBuffer:bgState.orig.data.buffer.slice(0)')&&src.includes('labelBuffer:bgState.label.buffer.slice(0)'),'pixels + subject labels saved');
 assert.ok(src.includes('selected:[...bgState.selected]'),'subject selection saved');
 assert.ok(src.includes('renderBgPicker(await composeBg(true))')&&src.includes('gb.textContent=T.bgDownload'),'localized page restores picker + Download selected');
 assert.ok(src.includes("if(tool==='remove-background')void clearBgResult()"),'picking a new photo clears stashed result');});

test('v0.1.24 HEIC decode timeout/native/cache (#71 phone hang 7min no error)',async()=>{
 assert.deepEqual(app.HEIC_TIMEOUTS,{native:5000,img:5000,script:20000,convert:180000});
 assert.equal(await app.withTimeout(Promise.resolve(42),1000,'x'),42);
 await assert.rejects(app.withTimeout(new Promise(()=>{}),20,'native bitmap'),
  /heic decode timeout after 0s \(native bitmap\)/);
 assert.ok(app.isHeicFile({type:'image/heic',name:'a.jpg'}));
 assert.ok(app.isHeicFile({type:'',name:'IMG_0001.HEIC'}));
 assert.ok(app.isHeicFile({type:'image/heif',name:'a.heif'}));
 assert.ok(!app.isHeicFile({type:'image/jpeg',name:'a.jpg'}));
 assert.equal(app.bgErrorCode(new Error('heic decode timeout after 8s (native bitmap)')),'decode');
 const fs=await import('node:fs');const src=fs.readFileSync('src/app.js','utf8');
 for(const k of ['heicNative','heicFallback'])assert.equal(src.split(k+':').length-1,3,k+' trilingual');
 assert.ok(src.includes("withTimeout(createImageBitmap(file),HEIC_TIMEOUTS.native,'native bitmap')"),'native bitmap timeout');
 assert.ok(src.includes("HEIC_TIMEOUTS.img,'native img'")&&src.includes('img.decode'),'native img decode route + timeout');
 assert.ok(src.includes("HEIC_TIMEOUTS.script,'converter script'"),'script load timeout');
 assert.ok(src.includes("HEIC_TIMEOUTS.convert,'converter'"),'conversion timeout');
 assert.ok(src.includes('heicCache=new Map()')&&src.includes('pending.catch(()=>heicCache.delete(key))'),'decode cached per file identity, failures not cached');
 assert.ok(src.includes('if(!isHeicFile(file))bmp.close?.()'),'cached HEIC bitmap not closed');
 assert.ok(src.includes("bgErrorCode(e)==='decode'")&&src.includes('[decode] ${bgErrorDetail(e)}'),'decode error surfaces, no model retry');
 assert.ok(src.includes('${T.heicFail} [decode]'),'trilingual HEIC fail with detail');});

test('v0.1.25 HEIC speed/progress (#71 fallback ~3min static status)',async()=>{
 assert.equal(app.heicCacheKey({name:'a.heic',size:10,lastModified:5}),'a.heic|10|5');
 const fs=await import('node:fs');const src=fs.readFileSync('src/app.js','utf8');
 for(const k of ['heicProgress'])assert.equal(src.split(k+':').length-1,3,k+' trilingual');
 assert.ok(src.includes('Promise.any([nativeBitmap,nativeImg])'),'native routes race in parallel');
 assert.ok(src.includes('const converterReady=loadHeicConverter()'),'converter preloads parallel with native');
 assert.ok(src.includes('setInterval(tick,1000)')&&src.includes('clearInterval(timer)'),'elapsed-seconds progress ticker');
 assert.ok(src.includes("quality:0.88"),'faster conversion quality');});

test('v0.1.26 HEIC status not stuck at 0s (#71)',async()=>{
 const fs=await import('node:fs');const src=fs.readFileSync('src/app.js','utf8');
 assert.ok(src.includes('lastTick=stage+T.heicProgress'),'tick text tracked');
 assert.ok(src.includes("if(lastTick&&status.current?.()===lastTick)status('')"),'stale tick cleared only if still showing');
 assert.ok(src.includes('status.current=()=>statusEl.textContent'),'status getter for stale check');
 assert.ok(src.includes('if(files.length&&!status.current())status(`${filesText(files.length)}'),'prepare restores file-ready status after decode');});

test('v0.1.27 AGPL licences page + source link',async()=>{
 const fs=await import('node:fs');const gen=fs.readFileSync('scripts/generate.mjs','utf8');
 assert.ok(gen.includes("SOURCE_REPO='https://github.com/webbHCF/picfixowl-source'"),'source repo constant');
 assert.ok(gen.includes("page(lang,'/licenses'"),'licenses page generated');
 assert.equal(gen.split("licenses:'").length-1,3,'licenses label trilingual');
 for(const k of ['LICENSE','THIRD_PARTY_NOTICES.md'])assert.ok(fs.existsSync(k),k+' exists');
 assert.ok(fs.readFileSync('LICENSE','utf8').includes('GNU AFFERO GENERAL PUBLIC LICENSE'),'LICENSE AGPL');
 assert.ok(fs.readFileSync('THIRD_PARTY_NOTICES.md','utf8').includes('@imgly/background-removal'),'third-party imgly notice');
 assert.equal(JSON.parse(fs.readFileSync('package.json','utf8')).license,'AGPL-3.0-only');});

test('v0.1.28 model download consent',async()=>{
 assert.equal(app.bgCacheLooksComplete(10,44),false);assert.equal(app.bgCacheLooksComplete(11,44),true);
 assert.equal(app.bgCacheLooksComplete(21,88),false);assert.equal(app.bgCacheLooksComplete(22,88),true);
 assert.equal(app.bgModelCacheKey('isnet_quint8'),'picfix-bg-model-isnet_quint8');
 const fs=await import('node:fs');const src=fs.readFileSync('src/app.js','utf8');
 for(const k of ['bgConsent','bgConsentYes','bgConsentNo','bgConsentDeclined'])assert.equal(src.split(k+':').length-1,3,k+' trilingual');
 assert.ok(src.includes('await ensureBgConsent()'),'consent gate before Done flow');
 assert.ok(src.includes('id="bgNotice"')&&src.includes('n.hidden=true'),'notice hidden when model downloaded');
 assert.ok(src.includes('localStorage.setItem(bgModelCacheKey(prof.model)'),'downloaded flag after success');});

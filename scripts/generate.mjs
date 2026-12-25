// PicFixOwl trilingual prerender (PasteOwl standard base approach).
// Prod: SITE_URL unset -> https://picfixowl.com canonical.
// Preview: SITE_URL=https://example.pages.dev -> pages.dev canonical + noindex.
import {mkdirSync,writeFileSync,copyFileSync,cpSync,rmSync,existsSync} from 'node:fs';
import {TOOLS,LANGS,li} from '../src/data.mjs';
const SITE=(process.env.SITE_URL||'https://picfixowl.com').replace(/\/$/,'');
const IS_UAT=SITE.includes('pages.dev');
const VERSION='v0.1.29';
// AGPL corresponding-source repo (public).
const SOURCE_REPO='https://github.com/webbHCF/picfixowl-source';
const MULTI_TOOLS=new Set(['compress','resize','convert','rotate','remove-exif','collage']);
const HTMLLANG={en:'en','zh-hant':'zh-Hant','zh-hans':'zh-Hans'};
const OGLOCALE={en:'en_US','zh-hant':'zh_HK','zh-hans':'zh_CN'};
const pre=l=>l==='en'?'':'/'+l;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S={
en:{tagline:'Drop it. Fixed.',sub:'Fix your images without Photoshop. Free, no sign-up, nothing is uploaded.',search:'Search 13 tools…',home:'Home',tools:'Tools',how:'How to use',faq:'FAQ',related:'Related tools',uses:'Popular uses',privacy:'🔒 100% in-browser — your images never leave your device.',install:'Install app',about:'About',contact:'Contact',privacyPage:'Privacy',terms:'Terms',disclaimer:'Disclaimer',faqPage:'FAQ',licenses:'Licences & source',ad:'Advertisement',favourite:'Favourite',share:'Share link',breadcrumb:'Breadcrumb',backToTop:'Back to top',drop:'Drop your image here',choose:'or tap to choose a file',chooseBtn:'🖼️ Photo album',camera:'📷 Take a photo',sampleBtn:'▶ Try sample photo',heicHint:'iPhone HEIC photos are supported — conversion happens on your device, nothing is uploaded. If a photo does not appear, tap Photo album and pick it again.',from:'From hkbirdsss',sister:'Family sites',pasteowlDesc:'Free office tools — paste it, done.',fav:'★ Favourites',all:'🏠 All tools',limits:'Good to know'},
'zh-hant':{tagline:'拖入，即完成。',sub:'不用 Photoshop，也能修好圖片。免費、免註冊、圖片不上傳。',search:'搜尋 13 個工具…',home:'首頁',tools:'工具',how:'使用方法',faq:'常見問題',related:'相關工具',uses:'熱門用途',privacy:'🔒 100% 在瀏覽器內運算 — 你的圖片不會離開裝置。',install:'安裝應用',about:'關於',contact:'聯絡',privacyPage:'私隱',terms:'條款',disclaimer:'免責聲明',faqPage:'常見問題',licenses:'授權與源碼',ad:'廣告',favourite:'收藏',share:'分享連結',breadcrumb:'導覽路徑',backToTop:'回到頂部',drop:'將圖片拖到這裡',choose:'或按此選擇檔案',chooseBtn:'🖼️ 相簿揀相',camera:'📷 拍照',sampleBtn:'▶ 試用範例相',heicHint:'支援 iPhone HEIC 相片 — 在你的裝置上轉換，不會上傳。如相片未出現，按「相簿揀相」再揀一次。',from:'來自香港鳥',sister:'家族網站',pasteowlDesc:'免費辦公工具 — 貼上，即完成。',fav:'★ 收藏',all:'🏠 全部工具',limits:'注意事項'},
'zh-hans':{tagline:'拖入，即完成。',sub:'不用 Photoshop，也能修好图片。免费、免注册、图片不上传。',search:'搜索 13 个工具…',home:'首页',tools:'工具',how:'怎么用',faq:'常见问题',related:'相关工具',uses:'热门用途',privacy:'🔒 100% 浏览器内运算 — 你的图片不离开设备。',install:'安装应用',about:'关于',contact:'联系',privacyPage:'隐私',terms:'条款',disclaimer:'免责声明',faqPage:'常见问题',licenses:'授权与源码',ad:'广告',favourite:'收藏',share:'分享链接',breadcrumb:'导航路径',backToTop:'回到顶部',drop:'将图片拖到这里',choose:'或点此选择文件',chooseBtn:'🖼️ 相册选图',camera:'📷 拍照',sampleBtn:'▶ 试用示例图',heicHint:'支持 iPhone HEIC 照片 — 在你的设备上转换，不会上传。如照片未出现，点「相册选图」再选一次。',from:'来自香港鸟',sister:'家族网站',pasteowlDesc:'免费办公工具 — 粘贴，即完成。',fav:'★ 收藏',all:'🏠 全部工具',limits:'注意事项'}};
const urls=[];
function page(lang,path,title,desc,body,attrs='',jsonld='',opts={}){
 const s=S[lang],canonical=SITE+pre(lang)+(path==='/'?'/':path);
 const alt=LANGS.map(l=>`<link rel="alternate" hreflang="${HTMLLANG[l]}" href="${SITE}${pre(l)}${path==='/'?'/':path}">`).join('')+`<link rel="alternate" hreflang="x-default" href="${SITE}${path==='/'?'/':path}">`;
 const full=title.includes('PicFixOwl')?title:`${title} | PicFixOwl`;
 const fromUrl=`https://hkbirdsss.com${pre(lang)}/?utm_source=picfixowl&utm_medium=sister&utm_campaign=footer-from`;
 const html=`<!doctype html><html lang="${HTMLLANG[lang]}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}"><meta name="robots" content="${opts.noindex||IS_UAT?'noindex,follow':'index,follow,max-image-preview:large'}"><link rel="canonical" href="${canonical}">${alt}
<meta property="og:type" content="website"><meta property="og:site_name" content="PicFixOwl"><meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${SITE}/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="PicFixOwl logo — ${esc(title)}"><meta property="og:locale" content="${OGLOCALE[lang]}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="PicFixOwl"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${SITE}/og.png">
<meta name="theme-color" content="#0F766E"><link rel="icon" href="/favicon.ico" sizes="16x16 32x32"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest"><link rel="stylesheet" href="/assets/style.css">${jsonld}</head><body ${attrs}>
<header class="top"><a class="logo" href="${pre(lang)}/"><img class="logo-light" src="/icons/logo.svg" alt="PicFixOwl logo"><img class="logo-dark" src="/icons/logo-dark.svg" alt="" aria-hidden="true">PicFixOwl</a>
<div class="spacer"></div><button class="btn" id="installBtn" hidden>${s.install}</button>
<button class="btn" id="fontBtn" aria-pressed="false" aria-label="${lang==='en'?'Large text':lang==='zh-hant'?'大字體':'大字体'}">A+</button>
<button class="btn" id="themeBtn" aria-pressed="false" aria-label="${lang==='en'?'Dark mode':lang==='zh-hant'?'深色模式':'深色模式'}">🌙</button>
<select class="lang" id="langSel" aria-label="${lang==='en'?'Language':lang==='zh-hant'?'語言':'语言'}"><option value="en"${lang==='en'?' selected':''}>🌐 EN</option><option value="zh-hant"${lang==='zh-hant'?' selected':''}>🌐 繁</option><option value="zh-hans"${lang==='zh-hans'?' selected':''}>🌐 简</option></select></header>
${body}
<footer><div>${s.privacy}</div><nav><a href="${pre(lang)}/about">${s.about}</a><a href="${pre(lang)}/privacy">${s.privacyPage}</a><a href="${pre(lang)}/contact">${s.contact}</a><a href="${pre(lang)}/terms">${s.terms}</a><a href="${pre(lang)}/disclaimer">${s.disclaimer}</a><a href="${pre(lang)}/faq">${s.faqPage}</a><a href="${pre(lang)}/licenses">${s.licenses}</a></nav>
<div class="footer-sisters"><h2>${s.sister}</h2><a class="footer-sister-card" href="https://pasteowl.com${pre(lang)}/?utm_source=picfixowl&utm_medium=sister&utm_campaign=footer-card"><img src="/icons/pasteowl.svg" alt="PasteOwl logo" width="48" height="48" loading="lazy"><span><b>PasteOwl</b><small>${s.pasteowlDesc}</small></span></a></div>
<div>© PicFixOwl ${VERSION}</div><div class="footer-from"><a href="${fromUrl}">${s.from}</a></div></footer>
<button class="back-to-top" id="backToTop" type="button" aria-label="${s.backToTop}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 14.5 12 7.5l7 7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
<script type="module" src="/assets/app.js"></script></body></html>`;
 const file='dist/'+(lang==='en'?'':lang+'/')+(path==='/'?'index.html':path.slice(1)+'.html');
 mkdirSync(file.slice(0,file.lastIndexOf('/')),{recursive:true});writeFileSync(file,html);
 if(!opts.noindex)urls.push({lang,path,canonical});
}
const ld=o=>`<script type="application/ld+json">${JSON.stringify(o)}</script>`;
const faqLd=faq=>({'@context':'https://schema.org','@type':'FAQPage',mainEntity:faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))});
const crumbLd=(lang,items)=>({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map((it,i)=>({'@type':'ListItem',position:i+1,name:it[0],item:SITE+pre(lang)+it[1]}))});
const adRail=lang=>`<aside class="adrail"><div class="adbox" aria-label="${S[lang].ad}"></div></aside>`;
const card=(lang,t)=>`<div class="card" data-slug="${t.id}" data-search="${esc((t.name.join(' ')+' '+t.desc.join(' ')+' '+t.kw).toLowerCase())}"><button type="button" class="favbtn" aria-label="${S[lang].favourite}" aria-pressed="false">☆</button><a class="card-link" href="${pre(lang)}/tools/${t.id}"><span class="icon">${t.icon}</span><b>${esc(t.name[li(lang)])}</b><small>${esc(t.desc[li(lang)])}</small></a></div>`;
const sidebar=(lang,current='')=>`<aside class="side"><nav><a class="side-tool${!current?' active':''}" href="${pre(lang)}/">${S[lang].all}</a></nav><h3 class="side-cat">${S[lang].tools}</h3>${TOOLS.map(t=>`<a class="side-tool${t.id===current?' active':''}" href="${pre(lang)}/tools/${t.id}">${t.icon} ${esc(t.name[li(lang)])}</a>`).join('')}</aside>`;
const crumb=(lang,items)=>`<nav class="breadcrumb" aria-label="${S[lang].breadcrumb}"><ol>${items.map((it,i)=>i<items.length-1?`<li><a href="${pre(lang)}${it[1]}">${esc(it[0])}</a></li>`:`<li aria-current="page">${esc(it[0])}</li>`).join('')}</ol></nav>`;
const PRIVACY_Q={en:['Are my images uploaded?','No. This tool runs 100% in your browser; your images never leave your device and are not stored. Only an anonymous aggregate usage count (tool name and language) is recorded.'],
'zh-hant':['圖片會上傳嗎？','不會。這個工具 100% 在瀏覽器內運算，圖片不會離開你的裝置，也不會被儲存；只記錄匿名聚合使用次數（工具名稱和語言）。'],
'zh-hans':['图片会上传吗？','不会。这个工具 100% 在浏览器运算，图片不离开你的设备，也不会被存储；只记录匿名聚合使用次数（工具名和语言）。']};
function toolContent(lang,t,use){
 const i=li(lang),name=use?use.name[i]:t.name[i],desc=t.desc[i];
 const presetNote=use&&Object.keys(use.preset).length?Object.entries(use.preset).filter(([k])=>k!=='custom').map(([k,v])=>`${k}=${v}`).join(', '):'';
 const step3={en:t.id==='remove-background'?'Press “Done — download”. First use downloads the AI model (about 44MB on phones, 88MB on desktop) into your browser cache, so it may take a while; later uses reuse the cache unless your browser clears it, then it downloads again. Your image is never uploaded.':t.id==='colour-picker'?'Add an image first — the “Download palette” button appears after your palette is shown; press it to save the palette.':t.id==='blur'?'Add an image first — paint over the area, then the “Done — download” button appears below the preview; press it to save.':t.id==='collage'?'Press the download button — your photos are combined into one collage picture (a single JPG, not a ZIP).':MULTI_TOOLS.has(t.id)?'Press the download button. One image downloads directly; batches come as a ZIP.':'Press the download button to save your finished image.',
 'zh-hant':t.id==='remove-background'?'按「完成 — 下載」。首次使用會下載 AI 模型（手機約 44MB、桌面約 88MB）到瀏覽器 cache，可能需時；之後會重用 cache，如瀏覽器清走 cache 會再下載。圖片永遠不會上傳。':t.id==='colour-picker'?'先加入圖片 — 色板顯示後會出現「下載色板」按鈕，按下即可儲存色板。':t.id==='blur'?'先加入圖片 — 塗抹要模糊的範圍後，預覽下方會出現「完成 — 下載」按鈕，按下即可儲存。':t.id==='collage'?'按下載按鈕 — 多張相片會合併成一張拼圖下載（單張 JPG，不是 ZIP）。':MULTI_TOOLS.has(t.id)?'按下載按鈕。單張直接下載，批量打包成 ZIP。':'按下載按鈕，儲存完成圖片。',
 'zh-hans':t.id==='remove-background'?'点「完成 — 下载」。首次使用会下载 AI 模型（手机约 44MB、桌面约 88MB）到浏览器 cache，可能需时；之后会重用 cache，如浏览器清走 cache 会再下载。图片永远不会上传。':t.id==='colour-picker'?'先加入图片 — 色板显示后会出现「下载色板」按钮，点下即可保存色板。':t.id==='blur'?'先加入图片 — 涂抹要模糊的范围后，预览下方会出现「完成 — 下载」按钮，点下即可保存。':t.id==='collage'?'点下载按钮 — 多张照片会合并成一张拼图下载（单张 JPG，不是 ZIP）。':MULTI_TOOLS.has(t.id)?'点下载按钮。单张直接下载，批量打包成 ZIP。':'点下载按钮，保存完成图片。'}[lang];
 const L={
 en:{title:`${name} — Free, No Upload`,meta:`${name} online free: ${desc.toLowerCase()}. No sign-up, no watermark, images never uploaded — everything runs in your browser.`,
  intro:`${name} without Photoshop: drop your image, adjust if you want, download the result. ${desc}. It is free, there is no watermark and no sign-up, and because everything runs locally in your browser your photos are never uploaded or stored — safe for family photos, shop product shots and work documents alike.${presetNote?` This page starts with the preset ${presetNote} already applied, so most people only need to drop and download.`:''}`,
  steps:['Drop your image onto the big box, tap to choose a file, or take a photo on mobile.','Check the settings — sensible defaults are already filled in; change them only if you need to.',step3],
  uses:`People use this for everyday jobs: preparing photos for social media and messaging apps, shrinking files for forms and email, and fixing pictures for small shops and school or office documents. If this exact job is not yours, the related tools below cover the neighbouring tasks, and the custom option lets you set your own values.`,
  limits:'Batches are limited to 50 files of 50MB each and are processed in small groups to protect your device memory. Very large photos may be slower on older phones. Results are re-encoded in your browser, which also removes hidden camera and location data from the output.',
  faq:[[`How do I use the ${name} tool?`,`Drop your image into ${name}, keep or adjust the preset settings, then download the result. No account and no software installation are needed.`],['Is it free with no watermark?','Yes — free, no watermark, no usage limit for normal use. The site is supported by ads placed beside the tool, never covering it.'],PRIVACY_Q.en]},
 'zh-hant':{title:`${name} — 免費、免上傳`,meta:`免費線上${name}：${desc}。免註冊、無浮水印、圖片不上傳，全部在瀏覽器內完成。`,
  intro:`不用 Photoshop 也能${name}：拖入圖片、按需要調整、下載結果。${desc}。完全免費、無浮水印、免註冊；由於全部在你的瀏覽器本機運算，圖片永遠不會上傳或儲存，家庭相片、商戶產品圖和工作文件都可以放心處理。${presetNote?`本頁已預設 ${presetNote}，大部分人只需拖入再下載。`:''}`,
  steps:['將圖片拖到大框、按此選擇檔案，或在手機直接拍照。','檢查設定 — 已填好合理預設，需要時才修改。',step3],
  uses:'常見用途包括準備社交媒體和通訊軟件相片、縮小檔案交表格和電郵，以及處理小商戶、學校和辦公室文件圖片。如果這個用途不完全合適，下面的相關工具涵蓋相鄰工作，自訂選項亦可設定自己的數值。',
  limits:'批量上限為 50 個檔案、每個 50MB，並分批處理以保護裝置記憶體。舊手機處理特大相片可能較慢。結果在瀏覽器重新編碼，同時移除輸出中的隱藏相機和位置資料。',
  faq:[[`如何${name}？`,'拖入圖片、保留或調整預設、然後下載。無需帳戶，也不用安裝軟件。'],['免費而且無浮水印嗎？','是 — 免費、無浮水印、正常使用無次數限制。網站靠工具旁邊的廣告維持，廣告不會遮擋工具。'],PRIVACY_Q['zh-hant']]},
 'zh-hans':{title:`${name} — 免费、免上传`,meta:`免费在线${name}：${desc}。免注册、无水印、图片不上传，全部在浏览器完成。`,
  intro:`不用 Photoshop 也能${name}：拖入图片、按需要调整、下载结果。${desc}。完全免费、无水印、免注册；由于全部在你的浏览器本地运算，图片永远不会上传或存储，家庭照片、商户产品图和工作文件都可以放心处理。${presetNote?`本页已预设 ${presetNote}，大部分人只需拖入再下载。`:''}`,
  steps:['将图片拖到大框、点此选择文件，或在手机直接拍照。','检查设置 — 已填好合理预设，需要时才修改。',step3],
  uses:'常见用途包括准备社交媒体和通讯软件照片、缩小文件交表格和邮件，以及处理小商户、学校和办公室文件图片。如果这个用途不完全合适，下面的相关工具涵盖相邻工作，自定义选项也可设置自己的数值。',
  limits:'批量上限为 50 个文件、每个 50MB，并分批处理以保护设备内存。旧手机处理特大照片可能较慢。结果在浏览器重新编码，同时移除输出中的隐藏相机和位置数据。',
  faq:[[`如何${name}？`,'拖入图片、保留或调整预设、然后下载。无需账号，也不用安装软件。'],['免费而且无水印吗？','是 — 免费、无水印、正常使用无次数限制。网站靠工具旁边的广告维持，广告不会遮挡工具。'],PRIVACY_Q['zh-hans']]}}[lang];
 return L;
}
const TRUST={
en:{about:['About PicFixOwl','About PicFixOwl: 13 free image tools for people who do not know Photoshop. No sign-up, no uploads, no watermark — drop it, fixed.',['PicFixOwl is a set of 13 free image tools for ordinary people: compress, resize, crop, convert (including HEIC to JPG), rotate, add text, blur faces, remove location data, make collages, ID photos and memes, pick colours from a photo, and remove backgrounds with on-device AI.','The idea is simple: drop it, fixed. Every tool runs 100% in your browser, so your photos are never uploaded or stored. There is no account, no watermark and nothing to install.','The interface is in English, Traditional Chinese and Simplified Chinese, with dark mode, large-text mode and favourites stored only in your browser. The site is supported by advertising placed beside the tools.','PicFixOwl is an independent project from hkbirdsss, sister to PasteOwl. Feedback is welcome — see Contact.']],
privacy:['Privacy Policy','PicFixOwl privacy: images are processed locally and never uploaded. Anonymous aggregate counts and advertising cookies explained.',['Your images are processed locally in your browser and are never uploaded to, or stored on, our servers. Closing the tab discards them. Favourites, recent tools and preferences are stored only in your browser localStorage.','We record anonymous aggregate tool-usage counts — tool name, interface language and day — once per tool per session, to decide what to improve. No IP addresses, user IDs or image content are stored by us.','PicFixOwl may be supported by Google AdSense advertising. Google and its partners may use cookies to serve and measure ads, including personalised ads. You can opt out in Google Ads Settings (adssettings.google.com) and manage cookies in your browser; where required a consent message is shown first.','As with any website, your network provider and browser still see that you visited picfixowl.com. Questions: see Contact.']],
contact:['Contact PicFixOwl','Contact PicFixOwl about bugs, tool requests or feedback: hello@picfixowl.com.',['Bug reports, tool requests and feedback are welcome. Please include the tool name, your browser, and what happened — but never send private photos; describe the problem or use a dummy image.','Email: hello@picfixowl.com','We read everything but cannot promise a reply to every message. Requests that fit “drop it, fixed” — small, fast, fully in-browser — are most likely to be built.']],
terms:['Terms of Use','PicFixOwl terms: free browser image tools provided as-is for lawful use; check outputs before relying on them.',['PicFixOwl tools are free, as-is and as available, for lawful personal and business use. No account is required and no warranty is given, including fitness for a particular purpose.','Check outputs before relying on them — for example ID-photo acceptance is decided by the issuing authority, not by this tool. To the extent permitted by law, PicFixOwl is not liable for losses from use of the tools.','Only edit images you have the right to use. Do not attack or overload the service.','These terms may be updated; continued use means you accept the revised terms.']],
disclaimer:['Disclaimer','PicFixOwl disclaimer: outputs are computed locally without warranty; ID photos and colour values should be verified.',['All outputs are computed locally in your browser without warranty of accuracy or completeness.','ID and passport photo crops follow common sizes, but acceptance depends on the authority’s full requirements (background, pose, recency). Colour values are sampled from your image as displayed and may differ on other screens or in print.','Removing EXIF re-encodes the image, which strips standard metadata; it cannot remove information visible in the picture itself.','Nothing here is legal or professional advice. Verify important results independently.']],
faq:['Frequently Asked Questions','PicFixOwl FAQ: free, no sign-up, no uploads, batch limits, HEIC support and languages explained.',['Is PicFixOwl free? Yes — all 13 tools are free, with no watermark and no sign-up.','Are my images uploaded? No. Everything runs in your browser; images never leave your device.','How many images at once? Up to 50 files, 50MB each, processed in small batches; results download as a ZIP.','Does HEIC work? Yes — HEIC photos are converted in your browser; if your browser cannot, the tool explains the fallback.','Which languages? English, Traditional Chinese and Simplified Chinese, with dark mode and large-text mode.']]},
'zh-hant':{about:['關於 PicFixOwl','關於 PicFixOwl：13 個為不懂 Photoshop 的普通人而設的免費圖片工具。免註冊、不上傳、無浮水印 — 拖入，即完成。',['PicFixOwl 是 13 個免費圖片工具：壓縮、調整尺寸、裁剪、轉換（包括 HEIC 轉 JPG）、旋轉、加文字、模糊人臉、移除位置資料、拼圖、證件相、Meme，從相片取色，以及用裝置端 AI 去背。','概念很簡單：拖入，即完成。每個工具都 100% 在瀏覽器運算，圖片永遠不會上傳或儲存。無需帳戶、無浮水印、不用安裝。','介面提供英文、繁體中文和簡體中文，支援深色模式、大字體，收藏只存在你的瀏覽器。網站靠工具旁邊的廣告維持。','PicFixOwl 是來自香港鳥的獨立項目，與 PasteOwl 為姊妹站。歡迎意見 — 見聯絡頁。']],
privacy:['私隱政策','PicFixOwl 私隱：圖片全程在本機處理、不上傳。匿名聚合統計與廣告 cookie 說明。',['你的圖片全程在瀏覽器本機處理，永遠不會上傳或儲存在我們的伺服器；關閉分頁即捨棄。收藏、最近工具和偏好只存在你的瀏覽器 localStorage。','我們記錄匿名聚合工具使用次數 — 工具名稱、介面語言和日期，每個工具每次瀏覽最多一次 — 用以決定改進方向。我們不儲存 IP、用戶 ID 或圖片內容。','PicFixOwl 可能靠 Google AdSense 廣告維持。Google 與夥伴可能使用 cookie 投放和量度廣告，包括個人化廣告。你可在 Google 廣告設定（adssettings.google.com）停用，並在瀏覽器管理 cookie；有需要的地區會先顯示同意訊息。','與任何網站一樣，你的網絡供應商和瀏覽器仍知道你曾到訪 picfixowl.com。問題見聯絡頁。']],
contact:['聯絡 PicFixOwl','就 bug、工具需求或意見聯絡 PicFixOwl：hello@picfixowl.com。',['歡迎報告 bug、提出工具需求和意見。請附工具名稱、瀏覽器和發生情況 — 但切勿寄送私人相片；請描述問題或使用虛擬圖片。','電郵：hello@picfixowl.com','我們會閱讀每一封訊息，但不保證逐一回覆。符合「拖入，即完成」理念的需求最有機會獲採納。']],
terms:['使用條款','PicFixOwl 條款：免費瀏覽器圖片工具按現狀提供，只可合法使用；使用結果前請核實。',['PicFixOwl 工具免費按現狀提供，只可作合法個人與商業用途。無需帳戶，不作任何保證，包括特定用途適用性。','使用結果前請自行核實 — 例如證件相是否獲接受由簽發機構決定，並非本工具。在法律容許範圍內，PicFixOwl 不對因使用工具產生的損失負責。','只可編輯你有權使用的圖片。請勿攻擊或過載服務。','本條款可能更新；繼續使用即代表接受修訂條款。']],
disclaimer:['免責聲明','PicFixOwl 免責聲明：輸出在本機計算、不作保證；證件相和色值請自行核實。',['所有輸出均在瀏覽器本機計算，不保證準確或完整。','證件相和護照相裁剪跟常見尺寸，但是否獲接受取決於機構的完整要求（背景、姿勢、拍攝時間）。色值取自圖片顯示，可能與其他螢幕或印刷有差異。','移除 EXIF 會重新編碼圖片，清除標準中繼資料；但不能移除畫面本身可見的資訊。','本站內容不構成法律或專業建議。重要結果請獨立核實。']],
faq:['常見問題','PicFixOwl 常見問題：免費、免註冊、不上傳、批量上限、HEIC 支援和語言說明。',['PicFixOwl 免費嗎？是 — 13 個工具全部免費、無浮水印、免註冊。','圖片會上傳嗎？不會。全部在瀏覽器運算，圖片不會離開裝置。','一次可處理多少張？最多 50 個檔案、每個 50MB，分批處理，結果打包 ZIP 下載。','支援 HEIC 嗎？支援 — HEIC 在瀏覽器內轉換；如瀏覽器未能處理，工具會說明後備方法。','支援哪些語言？英文、繁體中文和簡體中文，另有深色模式和大字體。']]},
'zh-hans':{about:['关于 PicFixOwl','关于 PicFixOwl：13 个为不懂 Photoshop 的普通人而设的免费图片工具。免注册、不上传、无水印 — 拖入，即完成。',['PicFixOwl 是 13 个免费图片工具：压缩、调整尺寸、裁剪、转换（包括 HEIC 转 JPG）、旋转、加文字、模糊人脸、移除位置数据、拼图、证件照、表情包，从照片取色，以及用设备端 AI 抠图。','概念很简单：拖入，即完成。每个工具都 100% 在浏览器运算，图片永远不会上传或存储。无需账号、无水印、不用安装。','界面有英文、繁体中文和简体中文，支持深色模式、大字体，收藏只存在你的浏览器。网站靠工具旁边的广告维持。','PicFixOwl 是来自香港鸟的独立项目，与 PasteOwl 为姐妹站。欢迎意见 — 见联系页。']],
privacy:['隐私政策','PicFixOwl 隐私：图片全程本地处理、不上传。匿名聚合统计和广告 cookie 说明。',['你的图片全程在浏览器本地处理，永远不会上传或存储在我们的服务器；关闭标签页即丢弃。收藏、最近工具和偏好只存在你的浏览器 localStorage。','我们记录匿名聚合工具使用次数 — 工具名、界面语言和日期，每个工具每节浏览最多一次 — 用来决定改进方向。我们不存储 IP、用户 ID 或图片内容。','PicFixOwl 可能靠 Google AdSense 广告维持。Google 和伙伴可能使用 cookie 投放和量度广告，包括个性化广告。你可以在 Google 广告设置（adssettings.google.com）停用，并在浏览器管理 cookie；有需要的地区会先显示同意信息。','和任何网站一样，你的网络供应商和浏览器仍知道你访问过 picfixowl.com。问题见联系页。']],
contact:['联系 PicFixOwl','就 bug、工具需求或意见联系 PicFixOwl：hello@picfixowl.com。',['欢迎报告 bug、提出工具需求和意见。请附工具名、浏览器和发生情况 — 但不要寄私人照片；请描述问题或用虚拟图片。','邮箱：hello@picfixowl.com','我们会看每一封信息，但不保证逐一回复。符合「拖入，即完成」理念的需求最有机会被采纳。']],
terms:['使用条款','PicFixOwl 条款：免费浏览器图片工具按现状提供，只可合法使用；使用结果前请核实。',['PicFixOwl 工具免费按现状提供，只可作合法个人和商业用途。无需账号，不作任何保证，包括特定用途适用性。','使用结果前请自行核实 — 例如证件照是否被接受由签发机构决定，并非本工具。在法律允许范围内，PicFixOwl 不对因使用工具产生的损失负责。','只可编辑你有权使用的图片。不要攻击或过载服务。','本条款可能更新；继续使用即代表接受修订条款。']],
disclaimer:['免责声明','PicFixOwl 免责声明：输出本地计算、不作保证；证件照和色值请自行核实。',['所有输出均在浏览器本地计算，不保证准确或完整。','证件照和护照照片裁剪跟常见尺寸，但是否被接受取决于机构的完整要求（背景、姿势、拍摄时间）。色值取自图片显示，可能与其他屏幕或印刷有差异。','移除 EXIF 会重新编码图片，清除标准元数据；但不能移除画面本身可见的信息。','本站内容不构成法律或专业建议。重要结果请独立核实。']],
faq:['常见问题','PicFixOwl 常见问题：免费、免注册、不上传、批量上限、HEIC 支持和语言说明。',['PicFixOwl 免费吗？是 — 13 个工具全部免费、无水印、免注册。','图片会上传吗？不会。全部在浏览器运算，图片不离开设备。','一次可处理多少张？最多 50 个文件、每个 50MB，分批处理，结果打包 ZIP 下载。','支持 HEIC 吗？支持 — HEIC 在浏览器内转换；如浏览器未能处理，工具会说明备用方法。','支持哪些语言？英文、繁体中文和简体中文，另有深色模式和大字体。']]}};
rmSync('dist',{recursive:true,force:true});mkdirSync('dist/assets',{recursive:true});mkdirSync('dist/icons',{recursive:true});
copyFileSync('src/style.css','dist/assets/style.css');copyFileSync('src/app.js','dist/assets/app.js');
for(const f of ['logo.svg','logo-dark.svg','pasteowl.svg'])copyFileSync('public/icons/'+f,'dist/icons/'+f);
copyFileSync('public/favicon.svg','dist/favicon.svg');
for(const f of ['favicon.ico','apple-touch-icon.png','og.png'])copyFileSync('public/'+f,'dist/'+f);
for(const f of ['icon-192.png','icon-512.png'])copyFileSync('public/icons/'+f,'dist/icons/'+f);
copyFileSync('public/_worker.js','dist/_worker.js');
for(const lang of LANGS){
 const s=S[lang],i=li(lang);
 const homeFaq=[PRIVACY_Q[lang],
  lang==='en'?['Is PicFixOwl free?','Yes — 13 tools, free, no watermark, no sign-up.']:lang==='zh-hant'?['PicFixOwl 免費嗎？','是 — 13 個工具全部免費、無浮水印、免註冊。']:['PicFixOwl 免费吗？','是 — 13 个工具全部免费、无水印、免注册。']];
 page(lang,'/',lang==='en'?'Free Image Tools — No Photoshop, No Upload':lang==='zh-hant'?'免費圖片工具 — 不用 Photoshop、不上傳':'免费图片工具 — 不用 Photoshop、不上传',
  lang==='en'?'PicFixOwl: 13 free image tools — compress, resize, crop, HEIC to JPG, blur faces, collage and more. No sign-up, no watermark, images never uploaded.':lang==='zh-hant'?'PicFixOwl：13 個免費圖片工具 — 壓縮、調整尺寸、裁剪、HEIC 轉 JPG、模糊人臉、拼圖等。免註冊、無浮水印、圖片不上傳。':'PicFixOwl：13 个免费图片工具 — 压缩、调整尺寸、裁剪、HEIC 转 JPG、模糊人脸、拼图等。免注册、无水印、图片不上传。',
  `<div class="layout">${sidebar(lang)}<main><h1 class="hero">${s.tagline}</h1><p class="sub hero-sub">${s.sub}</p>
<div class="dropzone" id="homeDrop" tabindex="0"><div class="big">🖼️</div><b>${s.drop}</b><span>${s.choose}</span><div class="drop-actions"><button class="btn primary big-btn" id="homeChooseBtn" type="button">${s.chooseBtn}</button><button class="btn big-btn" id="homeCameraBtn" type="button">${s.camera}</button></div><p class="heic-hint">${s.heicHint}</p></div>
<input type="file" id="homeFileInput" accept="image/*,.heic,.heif" multiple hidden><input type="file" id="homeCameraInput" accept="image/*" capture="environment" hidden><div id="homeStatus" role="status"></div>
<section id="homePicked" hidden><h2 id="homePickedTitle"></h2><div class="grid" id="homePickedTools"></div></section>
<input class="search" id="search" type="search" placeholder="🔍 ${s.search} (⌘K)" aria-label="${s.search}">
<section id="favSection" hidden><h2>${s.fav}</h2><div class="grid" id="favGrid"></div></section>
<h2>${lang==='en'?'What do you want to do?':lang==='zh-hant'?'你想做甚麼？':'你想做什么？'}</h2>
<div class="grid">${TOOLS.map(t=>card(lang,t)).join('')}</div>
<div class="mobile-ad"><div class="adbox" aria-label="${s.ad}"></div></div>
<section class="content"><h2>${lang==='en'?'Image fixing for people who do not know Photoshop':lang==='zh-hant'?'為不懂 Photoshop 的人而設的修圖工具':'为不懂 Photoshop 的人而设的修图工具'}</h2>
<p>${lang==='en'?'Small shops, social-media editors, office staff and families all need to fix images: shrink a photo for a form, resize it for Instagram, convert an iPhone HEIC, blur a face before sharing, or make a collage. PicFixOwl does each job in plain language — drop the image, download the result — with no account, no watermark and no upload.':lang==='zh-hant'?'小商戶、社交媒體小編、辦公室同事和家庭都需要修圖：縮小相片交表格、調整尺寸上 Instagram、轉換 iPhone HEIC、分享前模糊人臉、製作拼圖。PicFixOwl 以簡單語言完成每項工作 — 拖入圖片、下載結果 — 免帳戶、無浮水印、不上傳。':'小商户、社交媒体小编、办公室同事和家庭都需要修图：缩小照片交表格、调整尺寸上 Instagram、转换 iPhone HEIC、分享前模糊人脸、制作拼图。PicFixOwl 以简单语言完成每项工作 — 拖入图片、下载结果 — 免账号、无水印、不上传。'}</p>
<h2>${s.faq}</h2>${homeFaq.map(([q,a])=>`<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</section>
</main>${adRail(lang)}</div>`,
  '',ld([{'@context':'https://schema.org','@type':'WebSite',name:'PicFixOwl',url:SITE+pre(lang)+'/',inLanguage:HTMLLANG[lang]},
   {'@context':'https://schema.org','@type':'Organization',name:'PicFixOwl',url:SITE+'/',logo:SITE+'/icons/logo.svg'},faqLd(homeFaq)]));
 for(const t of TOOLS){
  const pages=[{use:null,path:`/tools/${t.id}`},...t.uses.map(u=>({use:u,path:`/tools/${u.slug}`}))];
  for(const {use,path} of pages){
   const c=toolContent(lang,t,use),name=use?use.name[i]:t.name[i];
   const related=TOOLS.filter(x=>x.id!==t.id).slice(0,6);
   const useLinks=t.uses.map(u=>`<a class="card" href="${pre(lang)}/tools/${u.slug}"><span class="icon">${t.icon}</span><b>${esc(u.name[i])}</b><small>${esc(t.desc[i])}</small></a>`).join('');
   page(lang,path,c.title,c.meta,
   `<div class="layout">${sidebar(lang,t.id)}<main>
${crumb(lang,[[s.home,'/'],[s.tools,'/'],[name,path]])}
<h1>${t.icon} ${esc(name)}</h1><p class="sub">${esc(t.desc[i])}</p>
<nav class="tool-chips" aria-label="${s.tools}">${TOOLS.map(x=>`<a class="chip${x.id===t.id?' active':''}" href="${pre(lang)}/tools/${x.id}"${x.id===t.id?' aria-current="page"':''}>${x.icon} ${esc(x.name[i])}</a>`).join('')}</nav>
<div class="dropzone" id="dropzone" tabindex="0"><div class="big">🖼️</div><b>${s.drop}</b><span>${s.choose}</span><div class="drop-actions"><button class="btn primary big-btn" id="chooseBtn" type="button">${s.chooseBtn}</button><button class="btn big-btn" id="cameraBtn" type="button">${s.camera}</button>${t.id==='remove-background'?`<button class="btn big-btn" id="sampleBtn" type="button">${s.sampleBtn}</button>`:``}</div><p class="heic-hint">${s.heicHint}</p></div>
<input type="file" id="fileInput" accept="image/*,.heic,.heif"${MULTI_TOOLS.has(t.id)?' multiple':''} hidden><input type="file" id="cameraInput" accept="image/*" capture="environment" hidden>
<div class="controls" id="controls"></div><div id="status" role="status"></div><div id="progressWrap" hidden><progress id="progressBar" max="100" value="0"></progress><span id="progressText"></span><button class="btn" id="cancelBtn" type="button"></button></div><div id="errorActions"></div><div id="preview"></div><div id="actions" class="action-bar"></div>
<button class="btn" id="btnShare" type="button">🔗 ${s.share}</button>
<div class="mobile-ad"><div class="adbox" aria-label="${s.ad}"></div></div>
<section class="content"><h2>${s.how}</h2><p>${esc(c.intro)}</p><ol>${c.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
<h2>${s.uses}</h2><p>${esc(c.uses)}</p><div class="grid">${useLinks}</div>
<h2>${s.limits}</h2><p>${esc(c.limits)}</p>
<h2>${s.faq}</h2>${c.faq.map(([q,a])=>`<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}</section>
<h2>${s.related}</h2><div class="grid">${related.map(r=>card(lang,r)).join('')}</div>
</main>${adRail(lang)}</div>`,
   `data-tool="${t.id}" data-preset='${JSON.stringify(use?use.preset:{})}'`,
   ld([{'@context':'https://schema.org','@type':'WebApplication',name,description:c.meta,url:SITE+pre(lang)+path,applicationCategory:'UtilitiesApplication',operatingSystem:'Web',offers:{'@type':'Offer',price:'0',priceCurrency:'USD'},inLanguage:HTMLLANG[lang],isAccessibleForFree:true},
    faqLd(c.faq),crumbLd(lang,[[s.home,'/'],[name,path]])]));
  }
 }
 for(const [slug,[title,meta,paras]] of Object.entries(TRUST[lang])){
  page(lang,'/'+slug,title,meta,
  `<div class="layout no-side"><main>${crumb(lang,[[s.home,'/'],[title,'/'+slug]])}<h1>${esc(title)}</h1>
<section class="content">${paras.map(p=>`<p>${esc(p)}</p>`).join('')}</section></main>${adRail(lang)}</div>`,
  '',ld(crumbLd(lang,[[s.home,'/'],[title,'/'+slug]])));
 }

 const LIC={en:['Licences & source code','PicFixOwl is free software under AGPL-3.0. Source code and third-party licences for the background-removal and HEIC libraries.'],
 'zh-hant':['授權與源碼','PicFixOwl 是 AGPL-3.0 自由軟件。源碼及去背、HEIC 程式庫的第三方授權。'],
 'zh-hans':['授权与源码','PicFixOwl 是 AGPL-3.0 自由软件。源码及抠图、HEIC 程序库的第三方授权。']}[lang];
 const licBody=lang==='en'?`<p>PicFixOwl is free software: you can redistribute and modify it under the <a href="https://www.gnu.org/licenses/agpl-3.0.html" target="_blank" rel="noopener">GNU Affero General Public License v3.0 (AGPL-3.0)</a>. It is provided without warranty.</p>
<p>Corresponding source for this version (${VERSION}) is published in the separate public read-only source repository <a href="${SOURCE_REPO}" target="_blank" rel="noopener">${SOURCE_REPO}</a>; each production version's source is synced there before or with its release.</p>
<h2>Third-party components</h2><ul>
<li>Background removal: <a href="https://github.com/imgly/background-removal-js" target="_blank" rel="noopener">@imgly/background-removal 1.7.0</a> by IMG.LY, AGPL-3.0, used unmodified; model assets are downloaded from IMG.LY's CDN on first use.</li>
<li>HEIC fallback conversion: <a href="https://github.com/alexcorvi/heic2any" target="_blank" rel="noopener">heic2any 0.0.4</a> (MIT), which bundles libheif and libde265 (LGPL-3.0) and gifshot (MIT); loaded unmodified from CDN only when native HEIC decoding is unavailable.</li></ul>
<p>Full notices are in LICENSE.md and THIRD_PARTY_NOTICES.md in the source repository.</p>`
 :lang==='zh-hant'?`<p>PicFixOwl 是自由軟件：你可以按 <a href="https://www.gnu.org/licenses/agpl-3.0.html" target="_blank" rel="noopener">GNU Affero General Public License v3.0（AGPL-3.0）</a>再散布及修改本軟件。本軟件不附任何保證。</p>
<p>此版本（${VERSION}）的對應源碼公開於獨立的公開唯讀源碼庫 <a href="${SOURCE_REPO}" target="_blank" rel="noopener">${SOURCE_REPO}</a>；每個正式版本上線前或同時會同步其源碼到該庫。</p>
<h2>第三方組件</h2><ul>
<li>去背：IMG.LY 的 <a href="https://github.com/imgly/background-removal-js" target="_blank" rel="noopener">@imgly/background-removal 1.7.0</a>，AGPL-3.0，未經修改使用；模型檔案首次使用時由 IMG.LY CDN 下載。</li>
<li>HEIC 後備轉換：<a href="https://github.com/alexcorvi/heic2any" target="_blank" rel="noopener">heic2any 0.0.4</a>（MIT），內含 libheif 與 libde265（LGPL-3.0）及 gifshot（MIT）；只在原生 HEIC 解碼不可用時由 CDN 載入未修改版本。</li></ul>
<p>完整聲明見源碼庫的 LICENSE.md 與 THIRD_PARTY_NOTICES.md。</p>`
 :`<p>PicFixOwl 是自由软件：你可以按 <a href="https://www.gnu.org/licenses/agpl-3.0.html" target="_blank" rel="noopener">GNU Affero General Public License v3.0（AGPL-3.0）</a>再散布及修改本软件。本软件不附任何保证。</p>
<p>此版本（${VERSION}）的对应源码公开于独立的公开只读源码库 <a href="${SOURCE_REPO}" target="_blank" rel="noopener">${SOURCE_REPO}</a>；每个正式版本上线前或同时会同步其源码到该库。</p>
<h2>第三方组件</h2><ul>
<li>抠图：IMG.LY 的 <a href="https://github.com/imgly/background-removal-js" target="_blank" rel="noopener">@imgly/background-removal 1.7.0</a>，AGPL-3.0，未经修改使用；模型文件首次使用时由 IMG.LY CDN 下载。</li>
<li>HEIC 后备转换：<a href="https://github.com/alexcorvi/heic2any" target="_blank" rel="noopener">heic2any 0.0.4</a>（MIT），内含 libheif 与 libde265（LGPL-3.0）及 gifshot（MIT）；只在原生 HEIC 解码不可用时由 CDN 加载未修改版本。</li></ul>
<p>完整声明见源码库的 LICENSE.md 与 THIRD_PARTY_NOTICES.md。</p>`;
 page(lang,'/licenses',LIC[0],LIC[1],
  `<div class="layout">${sidebar(lang)}<main>${crumb(lang,[[s.home,'/'],[LIC[0],'/licenses']])}<h1>${LIC[0]}</h1><section class="content">${licBody}</section></main>${adRail(lang)}</div>`,
  '',ld(crumbLd(lang,[[s.home,'/'],[LIC[0],'/licenses']])));
 const nf={en:['Page Not Found','The page you are looking for does not exist on PicFixOwl. Browse the free image tools instead.','404 — Page not found'],
 'zh-hant':['找不到頁面','PicFixOwl 找不到你要的頁面。請瀏覽其他免費圖片工具。','404 — 找不到頁面'],
 'zh-hans':['找不到页面','PicFixOwl 找不到你要的页面。请浏览其他免费图片工具。','404 — 找不到页面']}[lang];
 page(lang,'/404',nf[0],nf[1],`<div class="layout no-side"><main><h1>${nf[2]}</h1><section class="content"><p><a href="${pre(lang)}/">${s.all}</a></p><div class="grid">${TOOLS.slice(0,6).map(t=>card(lang,t)).join('')}</div></section></main>${adRail(lang)}</div>`,'',ld(crumbLd(lang,[[s.home,'/'],[nf[0],'/404']])),{noindex:true});
}
// root files
const paths=[...new Set(urls.map(u=>u.path))];
const lastmod=new Date().toISOString().slice(0,10);
writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`+
 LANGS.flatMap(lang=>paths.map(path=>`<url><loc>${SITE}${pre(lang)}${path==='/'?'/':path}</loc><lastmod>${lastmod}</lastmod>${LANGS.map(l=>`<xhtml:link rel="alternate" hreflang="${HTMLLANG[l]}" href="${SITE}${pre(l)}${path==='/'?'/':path}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${path==='/'?'/':path}"/></url>`)).join('')+`</urlset>\n`);
writeFileSync('dist/robots.txt',IS_UAT?'User-agent: *\nDisallow: /\n':`User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync('dist/ads.txt','google.com, pub-1455575037559026, DIRECT, f08c47fec0942fa0\n');
writeFileSync('dist/manifest.webmanifest',JSON.stringify({name:'PicFixOwl',short_name:'PicFixOwl',description:'Drop it. Fixed. Free image tools, no uploads.',start_url:'/',display:'standalone',background_color:'#ECFDF5',theme_color:'#0F766E',icons:[{src:'/icons/icon-192.png',sizes:'192x192',type:'image/png',purpose:'any'},{src:'/icons/icon-512.png',sizes:'512x512',type:'image/png',purpose:'any maskable'},{src:'/icons/logo.svg',sizes:'any',type:'image/svg+xml',purpose:'any'}]})+'\n');
writeFileSync('dist/version.json',JSON.stringify({version:VERSION.replace(/^v/,''),builtAt:new Date().toISOString()})+'\n');
writeFileSync('dist/sw.js',`const C='picfixowl-${VERSION}';self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/assets/style.css','/assets/app.js','/icons/logo.svg'])));self.skipWaiting();});self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!=='picfix-bg-v1').map(k=>caches.delete(k))))));self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});\n`);
console.log('generated',urls.length,'pages + 3 localized 404s, SITE='+SITE);

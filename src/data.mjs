// PicFixOwl tool catalogue: 13 tools x (3 use-cases + 1 custom).
// name/desc: [en, zh-hant, zh-hans]
const U=(slug,en,hant,hans,preset={})=>({slug,name:[en,hant,hans],preset});
export const TOOLS=[
{id:'compress',icon:'🗜️',name:['Compress images','壓縮圖片','压缩图片'],desc:['Make image files smaller, in batches','批量縮小圖片檔案','批量缩小图片文件'],kw:'compress image online batch',uses:[
 U('compress-to-100kb','Compress image to 100KB','壓縮圖片至 100KB','压缩图片至 100KB',{targetKB:100}),
 U('compress-for-whatsapp','Compress image for WhatsApp','壓縮圖片傳 WhatsApp','压缩图片发 WhatsApp',{targetKB:300,maxW:1600}),
 U('compress-png','Compress PNG images','壓縮 PNG 圖片','压缩 PNG 图片',{format:'image/png'}),
 U('compress-custom-size','Compress to a custom size','壓縮至自訂大小','压缩至自定义大小',{custom:1})]},
{id:'resize',icon:'📐',name:['Resize image','調整圖片尺寸','调整图片尺寸'],desc:['Resize for Instagram, Facebook, YouTube and WhatsApp','為 IG、Facebook、YouTube、WhatsApp 調整尺寸','为 IG、Facebook、YouTube、WhatsApp 调整尺寸'],kw:'resize image online',uses:[
 U('resize-for-instagram','Resize image for Instagram','調整圖片尺寸上 Instagram','调整图片尺寸上 Instagram',{w:1080,h:1080}),
 U('resize-facebook-cover','Resize for Facebook cover','調整 Facebook 封面尺寸','调整 Facebook 封面尺寸',{w:1640,h:924}),
 U('resize-1080x1080','Resize image to 1080×1080','調整圖片至 1080×1080','调整图片至 1080×1080',{w:1080,h:1080}),
 U('resize-custom-size','Resize to a custom size','調整至自訂尺寸','调整至自定义尺寸',{custom:1})]},
{id:'crop',icon:'✂️',name:['Crop image','裁剪圖片','裁剪图片'],desc:['Crop to ratios, square or circle','按比例、方形或圓形裁剪','按比例、方形或圆形裁剪'],kw:'crop image online',uses:[
 U('crop-to-square','Crop image to square','裁剪圖片成方形','裁剪图片成方形',{ratio:'1:1'}),
 U('circle-crop-profile-picture','Circle crop for profile picture','圓形裁剪做頭像','圆形裁剪做头像',{ratio:'1:1',circle:1}),
 U('crop-youtube-thumbnail','Crop for YouTube thumbnail','裁剪 YouTube 縮圖','裁剪 YouTube 缩略图',{ratio:'16:9'}),
 U('crop-custom-ratio','Crop to a custom ratio','裁剪至自訂比例','裁剪至自定义比例',{custom:1})]},
{id:'convert',icon:'🔄',name:['Convert image format','轉換圖片格式','转换图片格式'],desc:['Convert between JPG, PNG, WebP and HEIC','JPG、PNG、WebP、HEIC 互轉','JPG、PNG、WebP、HEIC 互转'],kw:'convert image format heic to jpg',uses:[
 U('heic-to-jpg','HEIC to JPG converter','HEIC 轉 JPG','HEIC 转 JPG',{format:'image/jpeg',heic:1}),
 U('png-to-jpg','PNG to JPG converter','PNG 轉 JPG','PNG 转 JPG',{format:'image/jpeg'}),
 U('jpg-to-webp','JPG to WebP converter','JPG 轉 WebP','JPG 转 WebP',{format:'image/webp'}),
 U('convert-custom-format','Convert to a custom format','轉換至自訂格式','转换至自定义格式',{custom:1})]},
{id:'rotate',icon:'↻',name:['Rotate & flip image','旋轉及翻轉圖片','旋转及翻转图片'],desc:['Rotate, flip and straighten tilted photos','旋轉、翻轉、拉直傾斜相片','旋转、翻转、拉直倾斜照片'],kw:'rotate image online flip',uses:[
 U('rotate-image-90-degrees','Rotate image 90 degrees','旋轉圖片 90 度','旋转图片 90 度',{angle:90}),
 U('flip-image-horizontally','Flip image horizontally','水平翻轉圖片','水平翻转图片',{flip:'h'}),
 U('straighten-photo','Straighten a tilted photo','拉直傾斜相片','拉直倾斜照片',{angle:2}),
 U('rotate-custom-angle','Rotate by a custom angle','以自訂角度旋轉','以自定义角度旋转',{custom:1})]},
{id:'add-text',icon:'✏️',name:['Add text to image','為圖片加文字','为图片加文字'],desc:['Add words, watermarks and date stamps','加文字、浮水印和日期','加文字、水印和日期'],kw:'add text to photo watermark',uses:[
 U('add-text-to-photo','Add text to a photo','為相片加文字','为照片加文字',{}),
 U('add-watermark-to-images','Add watermark to images','為圖片加浮水印','为图片加水印',{watermark:1}),
 U('add-date-stamp-to-photo','Add date stamp to photo','為相片加日期','为照片加日期',{date:1}),
 U('custom-text-style','Custom text style','自訂文字樣式','自定义文字样式',{custom:1})]},
{id:'blur',icon:'🫥',name:['Blur faces & plates','模糊人臉及車牌','模糊人脸及车牌'],desc:['Paint over faces, plates or anything private','塗抹人臉、車牌或私隱內容','涂抹人脸、车牌或隐私内容'],kw:'blur face in photo online',uses:[
 U('blur-faces-in-photo','Blur faces in a photo','模糊相片中的人臉','模糊照片中的人脸',{}),
 U('blur-license-plate','Blur a license plate','模糊車牌','模糊车牌',{}),
 U('blur-background-manually','Blur background manually','手動模糊背景','手动模糊背景',{brush:90}),
 U('custom-blur-strength','Custom blur strength','自訂模糊強度','自定义模糊强度',{custom:1})]},
{id:'remove-exif',icon:'📍',name:['Remove EXIF & location','移除 EXIF 及位置','移除 EXIF 及位置'],desc:['Strip location and camera data before sharing','分享前移除位置和相機資料','分享前移除位置和相机数据'],kw:'remove exif location from photo',uses:[
 U('remove-location-from-photo','Remove location from photo','移除相片位置資料','移除照片位置数据',{}),
 U('remove-exif-data','Remove EXIF data','移除 EXIF 資料','移除 EXIF 数据',{}),
 U('remove-metadata-before-sharing','Remove metadata before sharing','分享前移除中繼資料','分享前移除元数据',{}),
 U('choose-metadata-to-remove','Choose what to remove','選擇要移除的資料','选择要移除的数据',{custom:1})]},
{id:'collage',icon:'🧩',name:['Photo collage maker','相片拼圖','照片拼图'],desc:['Combine photos into one picture','將多張相片拼成一張','将多张照片拼成一张'],kw:'photo collage maker online',uses:[
 U('collage-2-photos','Collage of 2 photos','2 張相片拼圖','2 张照片拼图',{cols:2}),
 U('before-and-after-collage','Before and after collage','前後對比拼圖','前后对比拼图',{cols:2,labels:1}),
 U('instagram-grid-collage','Instagram grid collage','Instagram 九宮格拼圖','Instagram 九宫格拼图',{cols:3}),
 U('custom-collage-layout','Custom collage layout','自訂拼圖版面','自定义拼图版面',{custom:1})]},
{id:'id-photo',icon:'🪪',name:['ID photo crop','證件相裁剪','证件照裁剪'],desc:['Crop passport and ID photos to size','按尺寸裁剪護照及證件相','按尺寸裁剪护照及证件照'],kw:'passport photo size crop',uses:[
 U('passport-photo-size','Passport photo size crop','護照相尺寸裁剪','护照照片尺寸裁剪',{w:413,h:531,bg:'#ffffff'}),
 U('id-photo-2x2-inch','ID photo 2×2 inch','證件相 2×2 吋','证件照 2×2 英寸',{w:600,h:600,bg:'#ffffff'}),
 U('visa-photo-crop','Visa photo crop','簽證相裁剪','签证照片裁剪',{w:600,h:600,bg:'#ffffff'}),
 U('custom-id-photo-size','Custom ID photo size','自訂證件相尺寸','自定义证件照尺寸',{custom:1})]},
{id:'meme',icon:'😂',name:['Meme maker','Meme 製作','表情包制作'],desc:['Add top and bottom text to any photo','為相片加上下文字','为照片加上下文字'],kw:'meme maker add caption',uses:[
 U('meme-top-bottom-text','Meme with top and bottom text','上下文字 Meme','上下文字表情包',{}),
 U('add-caption-to-image','Add caption to image','為圖片加標題文字','为图片加标题文字',{caption:1}),
 U('make-meme-from-photo','Make a meme from a photo','用相片做 Meme','用照片做表情包',{}),
 U('custom-meme-text-style','Custom meme text style','自訂 Meme 文字樣式','自定义表情包文字样式',{custom:1})]},
{id:'colour-picker',icon:'🎨',name:['Colour picker from image','圖片取色','图片取色'],desc:['Pick colours and build a palette from a photo','從相片取色並產生色板','从照片取色并生成色板'],kw:'colour palette from image hex picker',uses:[
 U('colour-palette-from-image','Colour palette from image','從圖片產生色板','从图片生成色板',{count:6}),
 U('pick-colour-from-photo','Pick a colour from a photo','從相片取色','从照片取色',{count:1}),
 U('hex-colour-picker-from-image','Hex colour picker from image','從圖片取 Hex 色碼','从图片取 Hex 色码',{count:1}),
 U('custom-palette-size','Custom palette size','自訂色板顏色數目','自定义色板颜色数目',{custom:1})]},
{id:'remove-background',icon:'🪄',name:['Remove background','移除背景（去背）','移除背景（抠图）'],desc:['AI background remover — transparent PNG, in your browser','AI 去背 — 透明 PNG，瀏覽器內運算','AI 抠图 — 透明 PNG，浏览器内运算'],kw:'remove background ai transparent png bg remover 去背 抠图',uses:[
 U('remove-background-transparent-png','Remove background to transparent PNG','去背做透明 PNG','抠图做透明 PNG',{}),
 U('remove-background-product-photo','Remove background from product photo','商品相去背','商品图抠图',{}),
 U('remove-background-white','Remove background, white background','去背換白底','抠图换白底',{bg:'#ffffff'}),
 U('remove-background-custom','Remove background with custom colour','去背換自訂背景色','抠图换自定义背景色',{custom:1})]},
];
export const LANGS=['en','zh-hant','zh-hans'];
export const li=(lang)=>LANGS.indexOf(lang);

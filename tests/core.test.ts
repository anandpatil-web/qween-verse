import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { contrast, cmyk, hexToRgb } from '../lib/exports';
import { defaultPattern, makePattern, canvasDimensions } from '../lib/pattern';
import { allPages, assets } from '../config/brand';

test('contrast follows WCAG luminance for known extremes',()=>{
 assert.equal(contrast('#000000','#FFFFFF'),21);
 assert.equal(contrast('#C40B0A','#C40B0A'),1);
 assert.ok(contrast('#1C1C1C','#FCF9F8')>15);
 assert.deepEqual(hexToRgb('#C40B0A'),[196,11,10]);
 assert.equal(cmyk('#000000'),'0, 0, 0, 100');
});
test('all pattern layouts render as valid SVG artwork',async()=>{
 for(const layout of ['grid','staggered','diagonal','diamond','radial']){
   const svg=makePattern({...defaultPattern,layout,ratio:'4:5'});
   const m=await sharp(Buffer.from(svg)).metadata();
   assert.equal(m.width,1080);assert.equal(m.height,1350);
   assert.ok(!svg.includes('<button'));assert.ok(!svg.includes('watermark'));
 }
});
test('a seamless tile repeats to match the full grid without seams',async()=>{
 for(const layout of ['grid','staggered']){
  const s={...defaultPattern,across:9,layout};
  const full=await sharp(Buffer.from(makePattern(s))).extract({left:0,top:0,width:240,height:480}).ensureAlpha().raw().toBuffer();
  const tile=await sharp(Buffer.from(makePattern(s,true))).png().toBuffer();
  const repeated=await sharp({create:{width:240,height:480,channels:4,background:s.bg}}).composite([{input:tile,tile:true,gravity:'northwest'}]).raw().toBuffer();
  let error=0;for(let i=0;i<full.length;i++)error+=Math.abs(full[i]-repeated[i]);
  assert.ok(error/full.length<.2,`${layout} tile mismatch: ${error/full.length}`);
 }
});
test('transparent artwork has an alpha channel and no opaque background',async()=>{
 const {data,info}=await sharp(Buffer.from(makePattern({...defaultPattern,transparent:true}))).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 assert.equal(info.channels,4);assert.ok(data.some((v,i)=>i%4===3&&v===0));
 assert.ok(data.some((v,i)=>i%4===3&&v>0));
});
test('all navigation routes have an exported page',async()=>{
 for(const page of allPages){const file=`out${page.href==='/'?'':page.href}/index.html`;const html=await readFile(file,'utf8');assert.ok(html.includes('<main'),page.href);assert.ok(html.includes(page.title.replaceAll('&','&amp;'))||page.href==='/',page.href);}
 assert.equal(new Set(allPages.map(p=>p.href)).size,allPages.length);
});
test('source assets exist and remain unapproved by default',async()=>{
 for(const asset of assets){assert.ok((await stat(`public${asset.path}`)).size>0);assert.equal(asset.approved,false);}
});

test('all extracted brand logos remain vector paths without substitute font glyphs',async()=>{
 const {brand}=await import('../config/brand');
 for(const logo of brand.logos){
  const svg=await readFile(`public${logo.path}`,'utf8');
  assert.ok(svg.includes('<path'));assert.ok(!svg.includes('<text'));assert.ok(!svg.includes('<image'));
  const meta=await sharp(Buffer.from(svg)).metadata();assert.ok(meta.width!>0&&meta.height!>0);
 }
});
test('supplied scallop SVG files are preserved byte-for-byte',async()=>{
 const inventory=JSON.parse(await readFile('content/asset-inventory.json','utf8'));
 const source=inventory.files.filter((f:{format:string})=>f.format==='SVG');
 for(let i=0;i<source.length;i++)assert.equal(createHash('sha256').update(await readFile(`public/brand-assets/patterns/qween-scallop-0${i+1}.svg`)).digest('hex'),source[i].sha256);
});

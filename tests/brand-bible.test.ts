import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import JSZip from 'jszip';
import { filterBiblePages, type BrandBibleData } from '../lib/brand-bible';
import { brand } from '../config/brand';
const sourceUrl='https://drive.google.com/file/d/1v0KaEyQobyvewWVIDbf-C30UQ335bhYA/view?usp=drive_link';
const getData=async()=>JSON.parse(await readFile('public/brand-assets/brand-bible/brand-bible.json','utf8')) as BrandBibleData;

test('the Brand Bible extraction covers all physical pages and chapters without numbering gaps',async()=>{
 const data=await getData();
 assert.equal(data.sourceUrl,sourceUrl);assert.equal(data.pages.length,197);assert.equal(data.sections.length,18);
 assert.deepEqual(data.pages.map(p=>p.page),Array.from({length:197},(_,i)=>i+1));
 assert.equal(data.pages[9].printedPage,'014');assert.equal(data.pages[196].printedPage,'201');
 for(const page of data.pages){assert.ok(page.text.length>0||page.ocrApplied,`Page ${page.page} requires native text or OCR coverage`);assert.ok((await stat(`public${page.image}`)).size>0);assert.equal(data.sections.filter(s=>s.start<=page.page&&s.end>=page.page).length,1);}
});
test('Brand Bible search recognises source ligatures and collection copy',async()=>{
 const data=await getData();const results=filterBiblePages(data.pages,'bought myself flowers','collections');
 assert.ok(results.some(page=>page.page===138));
 assert.equal(filterBiblePages(data.pages,'this phrase is not in the source 89xx134').length,0);
 assert.ok(filterBiblePages(data.pages,'','packaging').every(page=>page.page>=174&&page.page<=190));
});
test('the complete extraction archive contains text, structured data and every rendered page',async()=>{
 const archive=await JSZip.loadAsync(await readFile('public/brand-assets/brand-bible/qween-brand-bible-extraction.zip'));
 for(const name of ['README.txt','brand-bible.md','brand-bible.txt','brand-bible.json'])assert.ok(archive.file(name));
 assert.equal(Object.keys(archive.files).filter(name=>/^pages\/page-\d{3}\.jpg$/.test(name)).length,197);
 const json=JSON.parse(await archive.file('brand-bible.json')!.async('string'));
 assert.equal(json.pages.length,197);assert.equal(json.sourceUrl,sourceUrl);
 assert.equal(brand.tokens.colour.primary,'#E04F39');
 assert.equal(brand.colours.find(c=>c.name==='Teal')?.group,'Accent');
});

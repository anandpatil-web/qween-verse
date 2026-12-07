import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parse } from 'opentype.js';
import { fontFaces, resolveFontFace } from '../config/fonts';
import { creativeResources } from '../config/resources';

test('supplied font faces parse and provide real glyph outlines for artwork exports',async()=>{
  assert.equal(fontFaces.length,20);
  for(const face of fontFaces){
    const data=await readFile(`public${face.outlinePath}`);
    const font=parse(data.buffer.slice(data.byteOffset,data.byteOffset+data.byteLength));
    const glyph=font.charToGlyph('Q');
    assert.notEqual(glyph.index,0,face.id);
    assert.ok(glyph.getPath(0,80,72,{},font).commands.length>0,face.id);
    const web=await readFile(`public${face.webPath}`);
    assert.equal(web.subarray(0,4).toString(),'wOF2',face.id);
  }
});
test('font matching respects actual supplied styles and migrates earlier fallback preferences',()=>{
  assert.equal(resolveFontFace('Richmond Display',400,'italic').style,'italic');
  assert.equal(resolveFontFace('Richmond Display',400,'italic').sourceFile,'PRIMARY/fonnts.com-Richmond-Display-Regular.otf');
  assert.equal(resolveFontFace('Richmond Display',600,'italic').sourceFile,'PRIMARY/fonnts.com-Richmond-Display-Semi-Bold.otf');
  assert.equal(resolveFontFace('Richmond Display',400,'normal').weight,300);
  assert.equal(resolveFontFace('Arial',400).family,'Avenir Next');
  assert.equal(resolveFontFace('Georgia',400).family,'Richmond Display');
});
test('the shared Canva design is preserved exactly and exported in Resources',async()=>{
  assert.equal(creativeResources.find(resource=>resource.provider==='Canva')!.url,'https://www.canva.com/design/DAHKLuiNwxg/fm1vf-RPE_kmGf0dMroCqw/edit');
  assert.ok((await readFile('out/resources/canva/index.html','utf8')).includes(creativeResources.find(resource=>resource.provider==='Canva')!.url));
});

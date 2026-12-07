"""Extract every physical page, its native text, visual reference and supplemental OCR."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed
import fitz, hashlib, json, shutil, subprocess, zipfile, re, os
from PIL import Image

SOURCE = Path('/Users/anandpatil/Downloads/Brand Bible 30th Jan.pdf')
DRIVE = 'https://drive.google.com/file/d/1v0KaEyQobyvewWVIDbf-C30UQ335bhYA/view?usp=drive_link'
BASE = Path('public/brand-assets/brand-bible')
IMAGES = BASE/'pages'
IMAGES.mkdir(parents=True, exist_ok=True)
OCR = Path('tmp/pdfs/brand-bible-ocr'); OCR.mkdir(parents=True, exist_ok=True)
sections = [
 ('contents','Cover & contents',1,2),('brand-world','Brand world',3,11),
 ('identity','Brand identity',12,38),('graphic-assets','Graphic assets & patterns',39,55),
 ('colour','Colour palette',56,62),('typography','Typography',63,73),('stationery','Stationery',74,75),
 ('voice','Voice & tone foundations',76,95),('brand-writing','Writing for the brand',96,105),
 ('service','Writing for service',106,109),('delight','Writing for delight',110,115),
 ('socials','Writing for social media',116,126),('craftsmanship','Writing about craftsmanship',127,134),
 ('collections','Writing for collections',135,139),('products','Writing for products',140,143),
 ('imagery','Photography & imagery direction',144,173),('packaging','Packaging',174,190),
 ('experience','Brand experience',191,197),
]
section_data=[{'id':id,'title':title,'start':start,'end':end} for id,title,start,end in sections]
doc=fitz.open(SOURCE)
if len(doc)!=197:raise ValueError('Review section ranges for this document version.')
records=[];jobs=[]

def ocr_page(image,number):
    cache=OCR/f'page-{number:03}.txt'
    if cache.exists():return cache.read_text()
    result=subprocess.run(['tesseract',str(image),'stdout','-l','eng','--psm','11'],capture_output=True,text=True,timeout=90,env={**os.environ,'OMP_THREAD_LIMIT':'1'})
    if result.returncode:raise RuntimeError(f'OCR page {number}: {result.stderr[-200:]}')
    text=result.stdout.strip()
    cache.write_text(text)
    return text

with ThreadPoolExecutor(max_workers=4) as executor:
    for index,page in enumerate(doc):
        number=index+1
        native=page.get_text().strip()
        layout_text=page.get_text(sort=True).strip()
        footer=[w for w in page.get_text('words') if re.fullmatch(r'\d{3}',w[4]) and w[0]>page.rect.width*.85 and w[1]>page.rect.height*.85]
        printed=footer[-1][4] if footer else None
        section=next(s for s in section_data if s['start']<=number<=s['end'])
        image=IMAGES/f'page-{number:03}.jpg'
        scale=min(1920/page.rect.width,1080/page.rect.height)
        if image.exists():
            with Image.open(image) as im:width,height=im.size
        else:
            pix=page.get_pixmap(matrix=fitz.Matrix(scale,scale),alpha=False)
            pix.pil_save(image,format='JPEG',quality=90,optimize=True)
            width,height=pix.width,pix.height
        record={'page':number,'printedPage':printed,'section':section['id'],'sectionTitle':section['title'],'text':native,'layoutText':layout_text,'ocrText':'','image':f'/brand-assets/brand-bible/pages/page-{number:03}.jpg','width':width,'height':height,'ocrApplied':False}
        records.append(record)
        # Native text is retained verbatim; OCR supplements pages that also contain visual copy.
        if len(native)<250 or page.get_images():
            jobs.append((executor.submit(ocr_page,image,number),number))
        if number%25==0:print(f'Rendered {number}/{len(doc)} pages',flush=True)
    print(f'All {len(doc)} pages rendered; collecting OCR for {len(jobs)} visual/sparse-text pages.',flush=True)
    completed=0
    for future in as_completed([j[0] for j in jobs]):
        number=next(n for f,n in jobs if f is future)
        records[number-1]['ocrText']=future.result()
        records[number-1]['ocrApplied']=True
        completed+=1
        if completed%20==0 or completed==len(jobs):print(f'OCR completed {completed}/{len(jobs)}',flush=True)

h=hashlib.sha256()
with SOURCE.open('rb') as stream:
    for block in iter(lambda:stream.read(8*1024*1024),b''):h.update(block)
metadata={'title':'QWEEN — Brand Bible, 30th Jan','sourceFile':SOURCE.name,'sourceBytes':SOURCE.stat().st_size,'pdfMetadata':doc.metadata,'sourceUrl':DRIVE,'physicalPages':len(doc),'sha256':h.hexdigest(),'extractedOn':'2026-12-07','nativeTextCharacters':sum(len(p['text']) for p in records),'ocrPages':len(jobs),'sectionCount':len(section_data),'pageNumberingNote':'Navigation uses physical PDF pages. Printed brandbook labels differ after physical page 9.','ocrNote':'Native text is retained verbatim. Supplemental OCR may contain recognition errors; the rendered source page is the visual reference.','paletteNote':'This source records Sunset Rust #E54D3A and Teal as a secondary accent. The current working primary remains #E04F39 from the separately supplied primary-palette deck; importing this reference does not overwrite that choice.','sections':section_data,'pages':records}
(BASE/'brand-bible.json').write_text(json.dumps(metadata,ensure_ascii=False,indent=2)+'\n')
Path('config/brand-bible-meta.json').write_text(json.dumps({k:v for k,v in metadata.items() if k!='pages'},ensure_ascii=False,indent=2)+'\n')
md=[f'# {metadata["title"]}\n',f'[Open the original Brand Bible in Google Drive]({DRIVE})\n',f'Complete extraction: {len(doc)} physical pages. All source pages are included as visual references.\n',metadata['pageNumberingNote']+'\n',metadata['ocrNote']+'\n','## Contents\n']
for section in section_data:md.append(f'- [{section["title"]}](#{section["id"]}) — PDF pages {section["start"]}–{section["end"]}')
for section in section_data:
    md+=['',f'<a id="{section["id"]}"></a>',f'## {section["title"]}\n']
    for page in [p for p in records if p['section']==section['id']]:
        label=f' · printed label {page["printedPage"]}' if page['printedPage'] else ''
        md += [f'### PDF page {page["page"]}{label}\n',page['text'] or '(No native text on this page.)','',f'![Original PDF page {page["page"]}](pages/page-{page["page"]:03}.jpg)','']
        if page['ocrText']:md += ['#### Supplemental text recognised from visuals (OCR)\n',page['ocrText'],'']
markdown='\n'.join(md)
(BASE/'brand-bible.md').write_text(markdown)
plain='\n\n'.join(f'=== PDF PAGE {p["page"]} | {p["sectionTitle"]} | PRINTED LABEL {p["printedPage"] or "not shown"} ===\n\n{p["text"]}\n\n'+(f'SUPPLEMENTAL OCR:\n{p["ocrText"]}' if p['ocrText'] else '') for p in records)
(BASE/'brand-bible.txt').write_text(plain)
readme=f'QWEEN BRAND BIBLE — COMPLETE EXTRACTION\n\nOriginal source: {DRIVE}\n\nOpen brand-bible.md for the page-by-page extraction, brand-bible.txt for plain text, or brand-bible.json for structured data. The pages directory contains all {len(doc)} rendered source pages. Native text and supplemental OCR are separated. OCR may contain recognition errors. Physical and printed page numbers are both recorded. The 543 MB original PDF remains available at the source link and has not been altered.\n'
archive=BASE/'qween-brand-bible-extraction.zip'
with zipfile.ZipFile(archive,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=6) as z:
    z.writestr('README.txt',readme)
    for name in ['brand-bible.md','brand-bible.txt','brand-bible.json']:z.write(BASE/name,name)
    for image in sorted(IMAGES.glob('*.jpg')):z.write(image,'pages/'+image.name)
Path('output').mkdir(exist_ok=True)
shutil.copy2(BASE/'brand-bible.md','output/brand-bible-extracted.md')
shutil.copy2(archive,'output/qween-brand-bible-extraction.zip')
print(json.dumps({k:v for k,v in metadata.items() if k not in ['pages','sections']},ensure_ascii=False),flush=True)
print(f'Archive {archive.stat().st_size/1024/1024:.1f} MB',flush=True)

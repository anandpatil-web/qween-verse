from pathlib import Path
import fitz, json, re, shutil
inventory=json.loads(Path('content/asset-inventory.json').read_text())
assets=[]
for item in inventory['files']:
 if item['format']!='PDF':continue
 key=item['id'];original=Path(item['sourcePath']);doc=fitz.open(original)
 page=doc[0];scale=min(600/page.rect.width,400/page.rect.height)
 pix=page.get_pixmap(matrix=fitz.Matrix(scale,scale),alpha=False)
 preview=f'/brand-assets/previews/source-{key}.jpg';pix.pil_save('public'+preview,format='JPEG',quality=80)
 textpath=f'/brand-assets/documents/{key}.txt';shutil.copy2(item['extractedText'],'public'+textpath)
 assets.append({'id':'source-'+key,'name':original.stem+'.txt','category':'Brand documents','format':'TXT','path':textpath,'preview':preview,'dimensions':str(item['pages'])+' source pages','approved':False,'version':'Extracted text · '+str(item['pages'])+' pages','updated':'2026-12-07','source':item['relativePath']+' · text extraction, not the original PDF'})
Path('config/source-documents.json').write_text(json.dumps(assets,indent=2))
public_inventory={'source':'User-supplied local brand folder','files':[{k:v for k,v in f.items() if k not in ['sourcePath','extractedText']} for f in inventory['files']]}
Path('public/brand-assets/documents/source-file-inventory.json').write_text(json.dumps(public_inventory,indent=2))
print(f'Prepared {len(assets)} document previews and text downloads; {sum(f.get("pages",0) for f in inventory["files"])} source PDF pages indexed.')

from pathlib import Path
import fitz, json, re, hashlib
root=Path('/Users/anandpatil/Downloads/drive-download-20261207T063220Z-1-001')
out=Path('content/extracted');out.mkdir(exist_ok=True)
manifest=[]
for f in sorted(root.rglob('*')):
 if not f.is_file() or f.name.startswith('.'):continue
 rel=str(f.relative_to(root));key=re.sub('[^a-z0-9]+','-',rel.lower()).strip('-')
 item={'id':key,'name':f.name,'relativePath':rel,'sourcePath':str(f),'bytes':f.stat().st_size,'format':f.suffix[1:].upper(),'status':'supplied-reference','approved':False}
 if f.suffix.lower()=='.svg':item['sha256']=hashlib.sha256(f.read_bytes()).hexdigest()
 if f.suffix.lower()=='.pdf':
  doc=fitz.open(f);item['pages']=len(doc);texts=[]
  for i,p in enumerate(doc):texts.append(f'\n--- PAGE {i+1} ---\n'+p.get_text())
  (out/(key+'.txt')).write_text(''.join(texts));item['extractedText']=str(out/(key+'.txt'))
  item['textCharacters']=sum(map(len,texts))
  print(f'{len(doc):3} pages | {item["textCharacters"]:7} chars | {rel}')
 manifest.append(item)
Path('content/asset-inventory.json').write_text(json.dumps({'sourceFolder':str(root),'files':manifest},indent=2))
print(f'TOTAL {len(manifest)} FILES')

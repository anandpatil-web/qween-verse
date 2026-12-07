"""Prepare the user-supplied brand fonts without changing outlines or embedding flags."""
from pathlib import Path
from fontTools.ttLib import TTFont, TTCollection
import hashlib, json, re, shutil

source = Path('/Users/anandpatil/Documents/BRAND FONTS')
output = Path('public/brand-assets/fonts')
output.mkdir(parents=True, exist_ok=True)
faces = []
for path in sorted(source.rglob('*')):
    if path.suffix.lower() not in {'.otf', '.ttf', '.ttc'}:
        continue
    fonts = TTCollection(path).fonts if path.suffix.lower() == '.ttc' else [TTFont(path)]
    for index, font in enumerate(fonts):
        names = font['name']
        family = names.getDebugName(16) or names.getDebugName(1)
        family = next(name for name in ['Richmond Display', 'Avenir Next', 'Exmouth'] if family.startswith(name))
        subfamily = names.getDebugName(17) or names.getDebugName(2)
        style = 'italic' if 'italic' in ' '.join(filter(None, [subfamily, names.getDebugName(1)])).lower() else 'normal'
        weight = font['OS/2'].usWeightClass
        slug = re.sub(r'[^a-z0-9]+', '-', family.lower()) + f'-{weight}-{style}'
        extension = '.otf' if 'CFF ' in font else '.ttf'
        outline_file = output / (slug + extension)
        if path.suffix.lower() == '.ttc':
            font.save(outline_file)
        else:
            shutil.copy2(path, outline_file)
        font.flavor = 'woff2'
        web_file = output / (slug + '.woff2')
        font.save(web_file)
        faces.append({
            'id': slug, 'family': family, 'weight': weight, 'style': style,
            'label': subfamily, 'webPath': '/' + str(web_file.relative_to('public')),
            'outlinePath': '/' + str(outline_file.relative_to('public')),
            'sourceFile': str(path.relative_to(source)),
            'collectionIndex': index if path.suffix.lower() == '.ttc' else None,
            'embeddingFlags': font['OS/2'].fsType,
            'sourceSha256': hashlib.sha256(path.read_bytes()).hexdigest(),
        })
faces.sort(key=lambda f: (['Richmond Display', 'Avenir Next', 'Exmouth'].index(f['family']), f['style'], f['weight']))
Path('config/font-faces.json').write_text(json.dumps(faces, indent=2) + '\n')
css = '/* Generated from the supplied BRAND FONTS folder. */\n'
for face in faces:
    css += f'''@font-face {{
  font-family: "{face['family']}";
  src: url("{face['webPath']}") format("woff2");
  font-weight: {face['weight']};
  font-style: {face['style']};
  font-display: swap;
}}\n'''
Path('app/fonts.css').write_text(css)
Path('content/font-inventory.json').write_text(json.dumps({'sourceFolder': str(source), 'files': 9, 'faces': faces, 'sourceFontDownloadsEnabled': False}, indent=2) + '\n')
print(f'Prepared {len(faces)} font faces from 9 source files.')
for family in ['Richmond Display', 'Avenir Next', 'Exmouth']:
    print(family, ', '.join(f"{f['weight']} {f['style']}" for f in faces if f['family'] == family))

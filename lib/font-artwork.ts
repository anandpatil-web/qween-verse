import type { Font } from 'opentype.js';
import { fontFamilies, resolveFontFace, type BrandFontFace } from '@/config/fonts';

const loadedFonts = new Map<string, Promise<Font>>();

async function loadOutlineFont(face: BrandFontFace) {
  if (!loadedFonts.has(face.id)) {
    const pending = (async () => {
      const [response, opentype] = await Promise.all([fetch(face.outlinePath), import('opentype.js')]);
      if (!response.ok) throw new Error(`Unable to load ${face.family} for export.`);
      return opentype.parse(await response.arrayBuffer());
    })();
    loadedFonts.set(face.id, pending);
    pending.catch(() => loadedFonts.delete(face.id));
  }
  return loadedFonts.get(face.id)!;
}

/** Use the browser's exact character positions, then export only the glyph outlines. */
export async function outlineBrandFonts(svg: string) {
  if (!svg.includes('<text') || !fontFamilies.some(family => svg.includes(family))) return svg;
  const parsed = new DOMParser().parseFromString(svg, 'image/svg+xml');
  if (parsed.querySelector('parsererror')) throw new Error('The artwork could not be prepared for export.');
  const root = document.importNode(parsed.documentElement, true) as unknown as SVGSVGElement;
  const textNodes = [...root.querySelectorAll<SVGTextElement>('text')].filter(node => fontFamilies.some(family => node.getAttribute('font-family')?.includes(family)));
  const jobs = await Promise.all(textNodes.map(async node => {
    const family = fontFamilies.find(family => node.getAttribute('font-family')?.includes(family))!;
    const face = resolveFontFace(family, Number(node.getAttribute('font-weight') || 400), node.getAttribute('font-style') || 'normal');
    const text = node.textContent || '';
    await document.fonts.load(`${face.style} ${face.weight} 24px "${face.family}"`, text);
    return {node, face, font: await loadOutlineFont(face), text};
  }));
  const container = document.createElement('div');
  container.style.cssText = 'position:fixed;left:-100000px;top:0;opacity:0;pointer-events:none;';
  container.setAttribute('aria-hidden', 'true');
  container.appendChild(root);
  document.body.appendChild(container);
  try {
    for (const {node, font, text, face} of jobs) {
      const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      for (const attribute of ['fill', 'stroke', 'stroke-width', 'opacity', 'transform', 'clip-path']) {
        const value = node.getAttribute(attribute);
        if (value !== null) group.setAttribute(attribute, value);
      }
      group.setAttribute('aria-label', text);
      const size = parseFloat(node.getAttribute('font-size') || '16');
      let characterIndex = 0;
      for (const character of text) {
        const glyph = font.charToGlyph(character);
        if (glyph.index === 0 && character.trim()) throw new Error(`${face.family} does not contain “${character}”. Choose another character or typeface.`);
        const position = node.getStartPositionOfChar(characterIndex);
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', glyph.getPath(position.x, position.y, size, {}, font).toPathData(3));
        group.appendChild(path);
        characterIndex += character.length;
      }
      node.replaceWith(group);
    }
    return new XMLSerializer().serializeToString(root);
  } finally {
    container.remove();
  }
}

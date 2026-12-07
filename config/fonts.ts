import faces from './font-faces.json';

export const fontFaces = faces;
export const fontFamilies = ['Richmond Display', 'Avenir Next', 'Exmouth'] as const;
export type BrandFontFace = typeof fontFaces[number];

export function resolveFontFace(family: string, weight = 400, style = 'normal'): BrandFontFace {
  if (family === 'Arial') family = 'Avenir Next';
  if (family === 'Georgia') family = 'Richmond Display';
  const familyFaces = fontFaces.filter(face => face.family === family);
  const available = familyFaces.length ? familyFaces : fontFaces.filter(face => face.family === 'Richmond Display');
  const styled = available.filter(face => face.style === style);
  return [...(styled.length ? styled : available)].sort((a, b) => Math.abs(a.weight - weight) - Math.abs(b.weight - weight))[0];
}

export function fontStack(family: string) {
  if (family === 'Avenir Next') return '"Avenir Next", Arial, sans-serif';
  if (family === 'Exmouth') return '"Exmouth", cursive';
  return '"Richmond Display", Georgia, serif';
}

export function fontWeightLabel(face: BrandFontFace) {
  if (face.family === 'Exmouth') return 'Regular';
  const labels: Record<number, string> = {150:'Ultra Light',275:'Ultra Light',300:'Light',400:'Regular',500:'Medium',600:face.family==='Avenir Next'?'Demi Bold':'Semi Bold',700:'Bold',900:face.family==='Avenir Next'?'Heavy':'Black',950:'Ultra Black'};
  return labels[face.weight] || String(face.weight);
}

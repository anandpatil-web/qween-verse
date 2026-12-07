import { escapeXml } from './exports';
import { scallopPath, monogramMotif } from '../config/motifs';
export type PatternSettings = { motif: string; fg: string; bg: string; across: number; density: number; spacing: number; scale: number; rotation: number; opacity: number; offsetX: number; offsetY: number; layout: string; ratio: string; transparent: boolean; custom: string };
export const defaultPattern: PatternSettings = { motif: 'Scallop', fg: '#FFFFFF', bg: '#E04F39', across: 8, density: 100, spacing: 0, scale: 65, rotation: 0, opacity: 100, offsetX: 0, offsetY: 0, layout: 'staggered', ratio: '1:1', transparent: false, custom: '' };
export function canvasDimensions(ratio: string): [number,number] { const [x,y] = ratio.split(':').map(Number); return [1080, Math.round(1080*y/x)]; }
export const motifPaths: Record<string,string> = {
  Scallop: `<path transform="scale(1.5625)" d="${scallopPath}"/>`,
  'Brand symbol': monogramMotif,
  Diamond: '<path d="M50 3 87 50 50 97 13 50Z M50 3v94 M13 50h74 M50 3 30 50 50 97 70 50Z"/>',
  Facet: '<path d="M25 15h50l22 29-47 51L3 44Z M3 44h94 M25 15l9 29 16 51 16-51 9-29 M34 44l16-29 16 29"/>',
  Sparkle: '<path d="M50 3c0 30 17 47 47 47-30 0-47 17-47 47 0-30-17-47-47-47 30 0 47-17 47-47Z"/>',
  Floral: '<path d="M50 50C0 0 55-15 50 50c50-50 65 5 0 0 50 50-5 65 0 0-50 50-65-5 0 0Z"/><circle cx="50" cy="50" r="8"/>',
};
export function makePattern(s: PatternSettings, tileOnly = false) {
  const [w,h] = canvasDimensions(s.ratio); const step = w/s.across * (1+s.spacing/100); const sy = step * 100/s.density;
  const cellH = sy * (s.layout === 'staggered' ? 2 : 1); const tileW = step; const tileH = cellH;
  const size = step*s.scale/100;
  const shape = s.motif === 'Custom' && s.custom ? `<image href="${escapeXml(s.custom)}" width="100" height="100"/>` : `<g color="${s.fg}" fill="${s.motif==='Scallop'?s.fg:'none'}" stroke="${['Scallop','Brand symbol'].includes(s.motif)?'none':s.fg}" stroke-width="1.4" stroke-linejoin="round">${motifPaths[s.motif] || motifPaths.Diamond}</g>`;
  const motif = (x: number,y: number,angle=s.rotation) => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${size/100}) translate(-50 -50)" opacity="${s.opacity/100}">${shape}</g>`;
  const defs = `<defs><pattern id="qween-pattern" width="${tileW}" height="${tileH}" patternUnits="userSpaceOnUse" patternTransform="translate(${s.offsetX} ${s.offsetY})${s.layout === 'diagonal' ? ' rotate(45)' : s.layout === 'diamond' ? ' rotate(30)' : ''}">${[-1,0,1,2].flatMap(x=>[-1,0,1,2,3].map(y=>motif(x*step+(s.layout==='staggered' && Math.abs(y%2)===1 ? step/2 : 0),y*sy))).join('')}</pattern></defs>`;
  const tw = tileOnly ? tileW : w, th = tileOnly ? tileH : h;
  // Seamless tiles use an untransformed periodic grid; rotated/radial compositions are full-canvas only.
  const effectiveDefs = tileOnly ? defs.replace(/patternTransform="[^"]*"/, 'patternTransform="translate(0 0)"') : defs;
  const radial = Array.from({length:s.across*4},(_,i)=>{const a=i/(s.across*4)*Math.PI*2; return [1,2,3,4].map(r=>motif(w/2+Math.cos(a)*step*r+s.offsetX,h/2+Math.sin(a)*step*r+s.offsetY,s.rotation+a*180/Math.PI)).join('');}).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${tw}" height="${th}" viewBox="0 0 ${tw} ${th}">${effectiveDefs}${s.transparent?'':`<rect width="100%" height="100%" fill="${s.bg}"/>`}${s.layout==='radial'&&!tileOnly ? radial : '<rect width="100%" height="100%" fill="url(#qween-pattern)"/>'}</svg>`;
}

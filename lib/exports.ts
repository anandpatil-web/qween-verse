import JSZip from 'jszip';
import { outlineBrandFonts } from './font-artwork';
export function download(data: Blob | string, name: string, type = 'image/svg+xml') {
  const blob = data instanceof Blob ? data : new Blob([data], { type });
  const url = URL.createObjectURL(blob); const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}
export async function pngBlob(svg: string, width: number, height: number, scale = 1): Promise<Blob> {
  const artwork = await outlineBrandFonts(svg);
  const url = URL.createObjectURL(new Blob([artwork], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    const image = new Image(); image.src = url; await image.decode();
    const canvas = document.createElement('canvas'); canvas.width = Math.round(width * scale); canvas.height = Math.round(height * scale);
    const ctx = canvas.getContext('2d'); if (!ctx) throw new Error('Canvas is unavailable in this browser.');
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    return await new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Could not render PNG.')), 'image/png'));
  } finally { URL.revokeObjectURL(url); }
}
export async function exportArtwork(svg: string, format: string, name: string, width: number, height: number, scale = 1) {
  if (format === 'SVG') download(await outlineBrandFonts(svg), `${name}.svg`);
  else download(await pngBlob(svg, width, height, scale), `${name}${scale > 1 ? `@${scale}x` : ''}.png`, 'image/png');
}
export async function zipFiles(files: { path: string; name: string }[], name = 'qween-assets.zip') {
  if (!files.length) throw new Error('Select at least one asset.');
  const zip = new JSZip();
  await Promise.all(files.map(async file => { const response = await fetch(file.path); if (!response.ok) throw new Error(`Unable to load ${file.name}`); zip.file(file.name, await response.blob()); }));
  zip.file('READ-ME.txt', 'QWEEN — working edition\nThese are sourced, unapproved assets for review only. Confirm approval and rights before external use. Original vector geometry is preserved.\n');
  download(await zip.generateAsync({ type: 'blob' }), name, 'application/zip');
}
export function escapeXml(value: string) { return value.replace(/[<>&"']/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c]!)); }
export function hexToRgb(hex: string) { const v = parseInt(hex.replace('#', ''), 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; }
export function cmyk(hex: string) {
  const [r, g, b] = hexToRgb(hex).map(v => v / 255); const k = 1 - Math.max(r, g, b);
  return (k === 1 ? [0, 0, 0, 100] : [(1-r-k)/(1-k)*100, (1-g-k)/(1-k)*100, (1-b-k)/(1-k)*100, k*100]).map(Math.round).join(', ');
}
export function contrast(a: string, b: string) {
  const luminance = (hex: string) => hexToRgb(hex).map(v => v/255).map(v => v <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4).reduce((sum,v,i) => sum+v*[.2126,.7152,.0722][i],0);
  const [l1,l2] = [luminance(a),luminance(b)].sort((a,b)=>b-a); return (l1+.05)/(l2+.05);
}
export function cssTokens(tokens: Record<string, string>) { return `:root {\n${Object.entries(tokens).map(([key,value])=>`  --qween-${key}: ${value};`).join('\n')}\n}\n`; }
export async function readLogo(path: string, colour: string) {
  const res = await fetch(path); if (!res.ok) throw new Error('Unable to load the original logo.');
  const doc = new DOMParser().parseFromString(await res.text(), 'image/svg+xml');
  doc.querySelectorAll('[fill]').forEach(el => { const fill = el.getAttribute('fill'); if (fill && fill !== 'none' && !fill.startsWith('url(')) el.setAttribute('fill', colour); });
  const root = doc.documentElement; return { body: root.innerHTML, viewBox: root.getAttribute('viewBox') || '0 0 96 32' };
}

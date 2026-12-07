export type BiblePage = {
  page: number; printedPage: string | null; section: string; sectionTitle: string;
  text: string; ocrText: string; image: string; width: number; height: number; ocrApplied: boolean;
};
export type BibleChapter = { id: string; title: string; start: number; end: number };
export type BrandBibleData = {
  title: string; sourceFile: string; sourceUrl: string; physicalPages: number;
  nativeTextCharacters: number; ocrPages: number; sectionCount: number;
  pageNumberingNote: string; ocrNote: string; paletteNote: string;
  sections: BibleChapter[]; pages: BiblePage[];
};
const normalise=(value:string)=>value.normalize('NFKC').replace(/\s+/g,' ').trim().toLowerCase();
export function filterBiblePages(pages:BiblePage[],query:string,section='all') {
  const search=normalise(query);
  return pages.filter(page=>(section==='all'||page.section===section)&&(!search||normalise(`${page.text} ${page.ocrText} ${page.sectionTitle}`).includes(search)));
}
export function biblePageTitle(page:BiblePage) {
  const labels=new Set(['BRAND WORLD','BRAND ELEMENTS','BRAND AESTHETICS','BRAND IDENTITY','BRAND ASSETS','COLOUR PALETTE','TYPOGRAPHY','STATIONERY','VOICE AND TONE','IMAGERY DIRECTION','PACKAGING','EXPERIENCE']);
  return page.text.split('\n').map(line=>line.trim()).find(line=>line.length>4&&line.length<85&&!labels.has(line.toUpperCase())&&!line.includes('BRANDBOOK')&&!/^\d+$/.test(line))||page.sectionTitle;
}
export function biblePageSnippet(page:BiblePage,query:string) {
  const text=`${page.text} ${page.ocrText}`.normalize('NFKC').replace(/\s+/g,' ').trim();
  const index=query.trim()?text.toLowerCase().indexOf(normalise(query)):-1;
  return index<0?text.slice(0,105):`${index>45?'…':''}${text.slice(Math.max(0,index-45),index+110)}…`;
}

'use client';
import { useEffect, useMemo, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Download, ExternalLink, Search, ZoomIn } from 'lucide-react';
import meta from '@/config/brand-bible-meta.json';
import { biblePageSnippet, biblePageTitle, filterBiblePages, type BrandBibleData } from '@/lib/brand-bible';

const base='/brand-assets/brand-bible';
export default function BrandBible() {
  const [data,setData]=useState<BrandBibleData|null>(null);
  const [error,setError]=useState(false);
  const [attempt,setAttempt]=useState(0);
  const [query,setQuery]=useState('');
  const [section,setSection]=useState('all');
  const [pageNumber,setPageNumber]=useState(1);
  const [view,setView]=useState('visual');
  const [zoom,setZoom]=useState('100');
  useEffect(()=>{
    const controller=new AbortController();setError(false);
    fetch(`${base}/brand-bible.json`,{signal:controller.signal}).then(response=>{if(!response.ok)throw new Error('Unable to load');return response.json();}).then(setData).catch(error=>{if(error.name!=='AbortError')setError(true);});
    return()=>controller.abort();
  },[attempt]);
  useEffect(()=>{
    const restore=()=>{const hash=new URLSearchParams(location.hash.slice(1));const page=Number(hash.get('page'));if(page>=1&&page<=meta.physicalPages)setPageNumber(page);const chapter=hash.get('section');if(meta.sections.some(s=>s.id===chapter))setSection(chapter!);};
    restore();window.addEventListener('hashchange',restore);return()=>window.removeEventListener('hashchange',restore);
  },[]);
  const pages=useMemo(()=>filterBiblePages(data?.pages||[],query,section),[data,query,section]);
  const current=pages.find(page=>page.page===pageNumber)||pages[0];
  const index=current?pages.indexOf(current):-1;
  const selectPage=(page:number)=>{setPageNumber(page);setZoom('100');window.history.replaceState(null,'',`${location.pathname}#page=${page}`);};
  const move=(direction:number)=>{const page=pages[index+direction];if(page)selectPage(page.page);};
  return <>
    <section className="bible-source"><div><div className="eyebrow">THE COMPLETE SOURCE</div><h2>Every detail. Every page.</h2><p>{meta.physicalPages} physical pages · {meta.sectionCount} chapters · Text, diagrams and imagery</p></div><a className="button dark" href={meta.sourceUrl} target="_blank" rel="noopener noreferrer"><BookOpen size={14}/>Open original in Drive<ExternalLink size={12}/></a></section>
    <div className="bible-downloads"><a className="button outline small" href={`${base}/qween-brand-bible-extraction.zip`} download><Download size={13}/>Complete extraction ZIP</a><a className="text-link" href={`${base}/brand-bible.md`} download>Markdown</a><a className="text-link" href={`${base}/brand-bible.txt`} download>Plain text</a><a className="text-link" href={`${base}/brand-bible.json`} download>Structured JSON</a></div>
    <p className="bible-source-note">{meta.pageNumberingNote} Native text and supplemental image text are kept separate.</p>
    <div className="asset-filterbar bible-filterbar"><label className="asset-search"><Search size={15}/><input aria-label="Search Brand Bible" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search the complete Brand Bible…"/></label><select aria-label="Brand Bible chapter" value={section} onChange={e=>{setSection(e.target.value);const chapter=meta.sections.find(s=>s.id===e.target.value);setPageNumber(chapter?.start||1);}}><option value="all">All chapters</option>{meta.sections.map(s=><option key={s.id} value={s.id}>{s.title} · {s.start}–{s.end}</option>)}</select></div>
    {error?<div className="empty-state"><h2>The reference could not be loaded.</h2><p>You can still open the original document or download the extraction above.</p><button className="button dark" onClick={()=>setAttempt(value=>value+1)}>Try again</button></div>:!data?<p role="status" className="bible-loading">Loading the complete Brand Bible…</p>:!current?<div className="empty-state"><Search size={26}/><h2>No matching pages.</h2><p>Try a different phrase or search across all chapters.</p><button className="button dark" onClick={()=>{setQuery('');setSection('all');}}>Show all pages</button></div>:<div className="bible-reader">
      <aside className="bible-index" aria-label="Brand Bible page index"><div className="bible-index-heading">{pages.length} {query?'matching ':''}pages</div><div className="bible-index-results">{pages.map(page=><button key={page.page} className={current.page===page.page?'selected':''} onClick={()=>selectPage(page.page)} aria-current={current.page===page.page?'page':undefined}><span className="bible-page-number">{String(page.page).padStart(3,'0')}</span><span><strong>{biblePageTitle(page)}</strong><small>{page.sectionTitle}</small>{query&&<span className="bible-search-snippet">{biblePageSnippet(page,query)}</span>}</span></button>)}</div></aside>
      <section className="bible-document" aria-label="Brand Bible document reader"><div className="bible-document-toolbar"><div><button className="icon-button" aria-label={query?'Previous matching page':'Previous PDF page'} disabled={index<=0} onClick={()=>move(-1)}><ChevronLeft size={15}/></button><select aria-label="Brand Bible PDF page" value={current.page} onChange={e=>selectPage(Number(e.target.value))}>{pages.map(page=><option key={page.page} value={page.page}>PDF page {page.page}{page.printedPage?` · book ${page.printedPage}`:''}</option>)}</select><button className="icon-button" aria-label={query?'Next matching page':'Next PDF page'} disabled={index>=pages.length-1} onClick={()=>move(1)}><ChevronRight size={15}/></button></div><span>{current.sectionTitle}</span></div>
        <div className="bible-view-toolbar"><div className="bible-view-tabs" role="tablist" aria-label="Brand Bible reading mode">{[['visual','Visual page'],['text','Extracted text']].map(([id,label])=><button key={id} role="tab" aria-selected={view===id} className={view===id?'selected':''} onClick={()=>setView(id)}>{label}</button>)}</div>{view==='visual'&&<label className="bible-zoom"><ZoomIn size={13}/><select aria-label="Brand Bible page zoom" value={zoom} onChange={e=>setZoom(e.target.value)}>{['100','150','200','300'].map(value=><option key={value} value={value}>{value}%</option>)}</select></label>}</div>
        {view==='visual'?<div className="bible-page-visual" role="tabpanel" aria-label="Original visual page"><img key={current.page} src={current.image} alt={`Original Brand Bible physical page ${current.page}${current.printedPage?`, printed page ${current.printedPage}`:''}: ${biblePageTitle(current)}`} style={{width:`${zoom}%`,minWidth:'100%',height:'auto',maxWidth:'none'}} width={current.width} height={current.height}/></div>:<div className="bible-page-text" role="tabpanel" aria-label="Extracted page text"><div className="eyebrow">NATIVE PDF TEXT · PAGE {current.page}</div><pre>{current.text||'No native text is present on this page. Use the visual page or supplemental OCR below.'}</pre>{current.ocrText&&<details><summary>Supplemental text from visuals (OCR)</summary><p>{meta.ocrNote}</p><pre>{current.ocrText}</pre></details>}</div>}
        <div className="bible-page-caption"><span>PDF {current.page} / {meta.physicalPages}{current.printedPage?` · Printed label ${current.printedPage}`:''}</span><a href={current.image} target="_blank" rel="noopener noreferrer">Open full page image <ExternalLink size={11}/></a></div>
      </section>
    </div>}
    <details className="bible-extraction-notes"><summary>About this extraction and source versions</summary><p>All {meta.physicalPages} source pages are preserved as visual references. Native text is extracted from every page; {meta.ocrPages} pages also include supplemental OCR.</p><p>{meta.ocrNote}</p><p>{meta.paletteNote}</p></details>
  </>;
}

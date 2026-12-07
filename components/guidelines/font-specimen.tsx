'use client';
import { useState } from 'react';
import { fontFaces, resolveFontFace, fontWeightLabel } from '@/config/fonts';

export default function FontSpecimen({family,sample}:{family:string;sample:string}) {
  const [selected,setSelected]=useState(resolveFontFace(family,family==='Richmond Display'?300:400));
  const faces=fontFaces.filter(face=>face.family===family);
  const styles=[...new Set(faces.map(face=>face.style))];
  return <div className="type-specimen brand-live-specimen">
    <div className="font-specimen-controls">
      <select aria-label={`${family} style`} value={selected.style} onChange={e=>setSelected(resolveFontFace(family,selected.weight,e.target.value))}>{styles.map(style=><option key={style} value={style}>{style==='italic'?'Italic':'Upright'}</option>)}</select>
      <select aria-label={`${family} weight`} value={selected.weight} onChange={e=>setSelected(resolveFontFace(family,Number(e.target.value),selected.style))}>{faces.filter(face=>face.style===selected.style).map(face=><option key={face.id} value={face.weight}>{fontWeightLabel(face)} · {face.weight}</option>)}</select>
      <span className="font-specimen-meta">LIVE TYPE SPECIMEN</span>
    </div>
    <div contentEditable suppressContentEditableWarning role="textbox" aria-label={`Editable ${family} specimen`} style={{fontFamily:`"${family}"`,fontWeight:selected.weight,fontStyle:selected.style,fontSize:family==='Exmouth'?'clamp(54px, 6vw, 88px)':family==='Avenir Next'?'clamp(26px, 3.2vw, 42px)':'clamp(38px, 4.6vw, 64px)',lineHeight:1.2,letterSpacing:family==='Exmouth'?0:'-.02em',whiteSpace:'pre-wrap'}}>{sample}</div>
    <small>Click to edit · {family} {fontWeightLabel(selected)}{selected.style==='italic'?' Italic':''}</small>
  </div>;
}

'use client';
import { createContext, useContext, useState, useCallback, useId, isValidElement, cloneElement, ReactElement, ReactNode } from 'react';
import { Check, Copy, Download, LoaderCircle, X } from 'lucide-react';
import { exportArtwork } from '@/lib/exports';
const ToastContext = createContext<(message: string) => void>(()=>{});
export function ToastProvider({children}: {children:ReactNode}) {
  const [message,setMessage]=useState('');
  const notify=useCallback((value:string)=>{setMessage(value); window.setTimeout(()=>setMessage(current=>current===value?'':current),4000);},[]);
  return <ToastContext.Provider value={notify}>{children}{message&&<div className="toast" role="status"><Check size={16}/><span>{message}</span><button aria-label="Dismiss notification" onClick={()=>setMessage('')}><X size={16}/></button></div>}</ToastContext.Provider>;
}
export const useToast=()=>useContext(ToastContext);
export function CopyButton({value,label,children}: {value:string;label?:string;children?:ReactNode}) {
  const notify=useToast(); const [copied,setCopied]=useState(false);
  return <button className="copy-button" aria-label={label||`Copy ${value}`} onClick={async()=>{try{await navigator.clipboard.writeText(value);setCopied(true);notify('Copied to clipboard');setTimeout(()=>setCopied(false),2000);}catch{notify('Clipboard unavailable. Select and copy the displayed value.');}}}>{children||value}{copied?<Check size={13}/>:<Copy size={13}/>}</button>;
}
export function Field({label,children,hint}: {label:string;children:ReactNode;hint?:string}) {
  const id=useId();
  const control=isValidElement(children)&&typeof children.type==='string'&&['select','input','textarea'].includes(children.type)
    ?cloneElement(children as ReactElement<Record<string,unknown>>,{'aria-label':label,'aria-describedby':hint?`${id}-hint`:undefined}) :children;
  return <label className="field"><span className="field-label">{label}</span>{control}{hint&&<small id={`${id}-hint`}>{hint}</small>}</label>;
}
export function Range({label,value,onChange,min=0,max=100,step=1,unit=''}:{label:string;value:number;onChange:(v:number)=>void;min?:number;max?:number;step?:number;unit?:string}) {return <label className="range-field"><span>{label}<output>{value}{unit}</output></span><input aria-label={label} type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))}/></label>;}
export function ColourInput({label,value,onChange}:{label:string;value:string;onChange:(v:string)=>void}) {return <Field label={label}><div className="colour-input"><input type="color" aria-label={label} value={value} onChange={e=>onChange(e.target.value.toUpperCase())}/><span>{value}</span></div></Field>;}
export function PreviewNotice({children}: {children?:ReactNode}) {return <div className="preview-notice"><span className="small-diamond">◇</span><p>{children||'Preview content. Final brand assets and guidelines will be added here.'}</p><span className="status-tag">Working edition</span></div>;}
export function SectionHeader({eyebrow,title,description,children}:{eyebrow:string;title:string;description:string;children?:ReactNode}) {return <header className="section-hero"><div><div className="eyebrow">{eyebrow}</div><h1>{title}<span className="title-period">.</span></h1><p>{description}</p></div><span className="hero-ornament" aria-hidden="true">✧</span>{children}</header>;}
export function ExportBar({svg,width,height,name,allowTile,tileSvg}:{svg:string;width:number;height:number;name:string;allowTile?:boolean;tileSvg?:string}) {
  const [format,setFormat]=useState('SVG'); const [scale,setScale]=useState('1'); const [busy,setBusy]=useState(false); const notify=useToast();
  return <div className="export-bar"><div><span className="eyebrow">YOUR ARTWORK</span><span className="export-size">{Math.round(width)} × {Math.round(height)} px</span></div><div className="export-actions"><select aria-label="Export format" value={format} onChange={e=>setFormat(e.target.value)}><option>SVG</option><option>PNG</option>{allowTile&&<option value="TILE">Seamless SVG tile</option>}</select>{format==='PNG'&&<select aria-label="PNG resolution" value={scale} onChange={e=>setScale(e.target.value)}><option value="1">1×</option><option value="2">2×</option><option value="4">4×</option></select>}<button className="button dark" disabled={busy} onClick={async()=>{setBusy(true);try{await exportArtwork(format==='TILE'?tileSvg||svg:svg,format==='TILE'?'SVG':format,`${name}${format==='TILE'?'-tile':''}`,width,height,Number(scale));notify('Artwork exported');}catch(e){notify(e instanceof Error?e.message:'Export failed');}finally{setBusy(false);}}}>{busy?<LoaderCircle className="spin" size={15}/>:<Download size={15}/>} Export {format==='TILE'?'tile':format}</button></div></div>;
}

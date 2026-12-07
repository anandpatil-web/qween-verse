'use client';
import { useEffect, useState } from 'react';
export function useStoredState<T>(key: string, initial: T) {
  const [value,setValue] = useState<T>(initial); const [ready,setReady] = useState(false);
  useEffect(()=>{ try { const stored=localStorage.getItem(key); if(stored) setValue({...initial,...JSON.parse(stored)}); } catch {} setReady(true); },[key]); // eslint-disable-line
  useEffect(()=>{if(ready) try { localStorage.setItem(key,JSON.stringify(value)); } catch {}},[key,value,ready]);
  return [value,setValue] as const;
}

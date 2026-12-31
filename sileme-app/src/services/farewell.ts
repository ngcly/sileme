import { readLocal, saveLocal } from '@/services/local'
import { applyCut, type Draft, type Projection, valid } from '@/lib/farewell'

export const staticOnly=import.meta.env.VITE_FAREWELL_MODE==='static'
export interface File {draft?:Draft; saved?:Draft; prior?:Draft;source?:{id:string;base:Draft}}
const key=(normal:boolean)=>'demo:farewell:v1:'+(normal?'preferences':'paper')
export function readFile(normal:boolean):File{
  const f=readLocal<File>(key(normal),{},true)
  const safe=(d?:Draft)=>valid(d,normal)?d:undefined
  return {source:!normal&&f.source&&safe(f.source.base)?f.source:undefined,draft:safe(f.draft),saved:safe(f.saved),prior:safe(f.prior)}
}
export const storeFile=(normal:boolean,file:File)=>saveLocal(key(normal),file,true)
// The saved copy is explicit, local and completely separate from real preferences. See 2026-12-31-m15-returns.md.
const copyKey='farewell:keepsake:v1'
export function keepsake(){
  const d=readLocal<Draft|undefined>(copyKey,undefined)
  return valid(d,false)&&d!.ids.length?d:undefined
}
export function retain(d?:Draft){
  if(!d){
    try{localStorage.removeItem('sileme:'+copyKey);return true}catch{return false}
  }
  if(!valid(d,false)||!d.ids.length)return false
  const {ids,order,guests,budget,bans,dubs}=d
  return saveLocal(copyKey,{ids,order,guests,budget,bans,dubs})
}
export function bindSource(id:string){
  const file=readFile(false)
  return file.saved&&storeFile(false,{...file,source:{id,base:file.saved}})
}
export function finalDraft(id:string,bill:Projection,changed:number[]){
  const file=readFile(false)
  if(!file.source||file.source.id!==id)return
  const base=file.source.base
  const next=applyCut(base,bill,changed)
  return {base,next,save:()=>storeFile(false,{source:file.source,prior:base,draft:next,saved:next})}
}

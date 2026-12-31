import { chapters,titles } from '@/mock/dispatches'
import { dateKey, readLocal, saveLocal } from '@/services/local'
export { issues, titles } from '@/mock/dispatches'
export interface Receipt { choice:number; star?:boolean; edition?:number; taste?:number }
export function week(day:string){
  const r=receipt(day)
  // Existing receipts predate the second script. Never change their meaning.
  if(r)return r.edition!==undefined&&chapters[r.edition]?r.edition:0
  const n=Math.floor((Date.parse(day)-Date.UTC(2026,11,28))/604800000)
  return ((n%chapters.length)+chapters.length)%chapters.length
}
export const chapter=(day:string)=>chapters[week(day)]
export const issueFor=(day:string)=>chapter(day).issues[issueIndex(day)]
export const titleFor=(day:string,index:number)=>week(day)?chapter(day).issues[3][2][index]:titles[index]
export function thread(day:string){
  const d=issueIndex(day)
  const start=shift(day,-d)
  const file=chapter(day)
  const read=(offset:number)=>{
    const key=shift(start,offset)
    return d>=offset&&week(key)===week(day)?receipt(key):null
  }
  const opening=read(0)?.choice??-1
  const drink=read(2)?.taste??-1
  const intention=read(4)?.choice??-1
  const clue=file.clues[opening]
  const flavor=file.issues[2][2][drink]
  return {start,clue,flavor,aside:file.asides[opening],intention,finale:file.finale}
}
export function favorites(){
  const prefix='sileme:dispatch:v1:'
  try{
    return Object.keys(localStorage).filter(k=>k.startsWith(prefix)).map(k=>k.slice(prefix.length))
      .filter(d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&receipt(d)?.star).sort().reverse()
  }catch{return []}
}
export function tryFlavor(day:string,taste:number){
  const r=receipt(day)
  return !!r&&r.choice>=0&&issueIndex(day)===2&&[0,1,2].includes(taste)&&saveLocal('dispatch:v1:'+day,{...r,taste})
}
export function rehearsalStyle(){
  const day=dateKey(),i=issueIndex(day)
  const pick=i>=5?receipt(shift(day,5-i))?.choice:undefined
  return pick!==undefined&&pick>=0?(week(day)?pick:[2,0,1][pick]):undefined
}
export function issueIndex(date:string) { return (new Date(date+'T12:00').getDay()+6)%7 }
export function shift(date:string,n:number){return dateKey(new Date(date+'T12:00'),n)}
export function receipt(day:string){
  const value=readLocal<Receipt|null>('dispatch:v1:'+day,null)
  return value && [-1,0,1,2].includes(value.choice) ? value : null
}
export function submit(day:string,choice:number,star=false,edition=week(day)) {
  const old=receipt(day)
  if (old && old.choice>=0 && !star) return true
  if(!chapters[edition]||![-1,0,1,2].includes(choice))return false
  return saveLocal('dispatch:v1:'+day,star && old?{...old,star:!old.star}:{choice,edition})
}
export function callback(today:string) {
  const yesterday=shift(today,-1)
  const pick=receipt(yesterday)
  return pick && pick.choice>=0 ? issueFor(yesterday)?.[3][pick.choice] : null
}

import { cast, scripts, type Clip } from '@/mock/radio'
import { archive, forks, leads, newClips, themes } from '@/mock/serials'

export const catalogue:Clip[]=[...scripts,...newClips]
const index=new Map(catalogue.map(clip=>[clip[0],clip]))
const anchor=Date.UTC(2026,11,31)
export function dayNumber(day:string){
  const n=Date.parse(day+'T00:00:00Z')
  if(!Number.isFinite(n)||new Date(n).toISOString().slice(0,10)!==day)return NaN
  return (n-anchor)/86400000
}
const mod=(n:number,m:number)=>((n%m)+m)%m
export const lead=(day:string)=>leads[mod(dayNumber(day),leads.length)]
export const series=(day:string)=>themes[Math.floor(mod(dayNumber(day),leads.length)/7)]
export const revived=(day:string)=>dayNumber(day)>=leads.length
export function schedule(day:string,unavailable:readonly string[]=[]){
  const n=dayNumber(day)
  if(!Number.isInteger(n))return []
  const offset=mod(n*2+3*Math.floor(n/7),archive.length)
  return [lead(day),archive[offset],archive[(offset+1)%archive.length]].flatMap(id=>{
    const s=index.get(id)
    return s&&!s[6]&&!unavailable.includes(id)&&Object.prototype.hasOwnProperty.call(cast,s[1])?[s]:[]
  })
}
export function outcome(s:Clip,second:boolean):readonly [string,string]{
  const alt=forks[s[0]]?.second
  return second&&alt?alt:[s[4],s[5]]
}
export function fromPrint(result:string){
  return catalogue.find(s=>[false,true].some(other=>s[2]+' '+outcome(s,other)[1]===result))?.[0]
}

import { readLocal, saveLocal, dateKey } from '@/services/local'

// Fictional paper souvenirs have no effect on the merit ledger or on orders.
export interface Stub {title:string;result:string;date:string}
const key='paper-stubs:v1'
export function stubs(){
  const list=readLocal<Stub[]>(key,[])
  return Array.isArray(list)?list.filter(x=>x&&typeof x.title==='string'&&typeof x.result==='string'&&typeof x.date==='string'):[]
}
export function forgetStub(stub:Stub){
  return saveLocal(key,stubs().filter(x=>x.title!==stub.title||x.result!==stub.result))
}
export const isRadio=(s:Stub)=>s.title.startsWith('地府广播 · ')
export const forgetRadio=()=>saveLocal(key,stubs().filter(x=>!isRadio(x)))
export function keepStub(title:string,result:string){
  const date=dateKey(new Date())
  return saveLocal(key,[{title,result,date},...stubs().filter(x=>x.title!==title||x.result!==result)].slice(0,40))
}

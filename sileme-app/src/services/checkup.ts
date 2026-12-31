import { desk,post } from '@/services/pilot'
import type { PairAction,PairView } from '@/lib/checkup'

export const checkPair=(data:PairAction)=>post<{state?:PairView}>('checkup',data)
export function probeStorage(persistent=false){
  try{
    const store=persistent?localStorage:sessionStorage
    const key='sileme:probe:'+Date.now()
    store.setItem(key,'1')
    const ok=store.getItem(key)==='1'
    store.removeItem(key)
    return ok
  }catch{return false}
}
export async function latency(){
  const first=await desk(true)
  const stable=first.user===(await desk(true)).user
  if(!stable)throw Error('请允许站点 Cookie 后重试')
  const times=[]
  for(let i=0;i<5;i++){
    const start=performance.now()
    await checkPair({op:'probe'})
    times.push(Math.ceil(performance.now()-start))
  }
  return {median:times.sort((a,b)=>a-b)[2],peak:times[4],urls:first.urls}
}

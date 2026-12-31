import type { Business, ChangeOrder, Deal, WorkView } from '@/lib/business'
import type { Connected } from '@/services/care'
import { sectionUrl } from '@/services/care'
export type Client=Connected & {work:WorkView}
export type Group=WorkView['teams'][number]
export const submit=(c:Client,action:Business)=>c.run({type:'business',action})
export const send=(c:Client,d:Deal,a:ChangeOrder)=>submit(c,{...a,id:d.id,version:d.version})
export function path(groupId='',caseId='',panel=''){
  const url=new URL(sectionUrl('orders'))
  if(groupId)url.searchParams.set('groupId',groupId)
  if(caseId)url.searchParams.set('caseId',caseId)
  if(panel)url.searchParams.set('panel',panel)
  return url.href
}
export const titles={writer:'协作家属',reader:'只读家属',provider:'模拟服务方',owner:'主办人'}
export function downloadSummary(d:Deal){
  const data={simulation:true,order:d.order,phase:d.phase,totalCents:d.amount,payments:d.payments}
  const a=document.createElement('a')
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}))
  a.href=url;a.download='模拟对账-'+d.order?.slice(0,8)+'.json';a.click()
  setTimeout(()=>URL.revokeObjectURL(url),5000)
}

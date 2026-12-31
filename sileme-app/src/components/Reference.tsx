import { reference,type Source } from '@/services/guide'

export function Reference({id}:{id:Source}){
  const {name,href,owner,due,checked,review,publisher,region}=reference(id)
  return <div className="text-sm leading-relaxed mt-2">
    {due && <p role="status">已到复核时间，暂时隐藏摘要。请在主管部门官网核对最新信息。</p>}
    {href?<a className="text-brand font-medium underline underline-offset-4 inline-flex min-h-11 items-center py-2" href={href} rel="noopener noreferrer" target="_blank">{name} ↗</a>:name}
    <small className="block">{region?region+' · '+publisher:'本站整理 · '+owner}</small>
    <small className="block"><span className="whitespace-nowrap">{checked} 复核</span>{href && <span className="whitespace-nowrap"> · {review} 前复查</span>}</small>
  </div>
}

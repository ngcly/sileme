import { useProfile } from '@/contexts'
import { visible, type Kind } from '@/components/ContentMark'
export type FilterKind = 'all'|Kind
export const filterLabels:Record<FilterKind,string>={
  all:'全部',practical:'只看实用',demo:'模拟示例',fiction:'纯属虚构',parody:'真假混编',
}
const options=Object.keys(filterLabels) as FilterKind[]
export function Filter({value,change}:{value:FilterKind;change:(value:FilterKind)=>void}){
  const {seriousMode}=useProfile()
  return <div className="filters" role="group" aria-label="按用途筛选">
    {options.filter(v=>v==='all'||visible(v,seriousMode)).map(v=>
      <button key={v} aria-pressed={value===v} onClick={()=>change(v)}>{filterLabels[v]}</button>)}
  </div>
}

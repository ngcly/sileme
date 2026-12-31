import {useNavigation} from '@/contexts'
import { Illustration,Entry} from '@/components/Print'
import { Header } from '@/components/World'
import { Mark } from '@/components/ContentMark'
export default function InsurancePage(){
  const {leaf,showLeaf}=useNavigation()
  const policies=[['周末失踪险','理赔员已亲自去找周末，预计下周六归来。'],['忘带脑子险','索赔时须出示脑子，窗口陷入沉思。'],['早会超时险','按分钟赔付哈欠，开完会到前台领取。']]
  const policy=policies.find(p=>p[0]===leaf)
  if(policy)return <main className="world"><Header title={policy[0]}/><Mark kind="fiction" note="不可投保"/>
    <article className="paper"><img alt="" src="/prints/seal.webp" className="mx-auto w-32"/><h2>地府理赔处</h2><p>{policy[1]}</p>
    <span className="stamp">仅供一笑</span></article></main>
  return <main className="world"><Header title="荒诞保险"/><p>地府段子铺 · 没有保单，不收费，不提供保障。</p>
    {policies.map(([title])=><Entry key={title} title={title} art="seal" tag="看看怎么赔" onOpen={()=>showLeaf(title)}/>)}
  </main>
}

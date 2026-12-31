import { CopyText } from '@/components/World'
import { Reference } from '@/components/Reference'
import { documentScope, materialList, sourceText, stale } from '@/services/guide'
import { useSession } from '@/services/session'

export function Materials(){
  const [ready,choose,failed]=useSession<number[]>('ready-docs',[])
  const status=(i:number)=>ready.includes(i)?'已备':'待备'
  const list=materialList.map((v,i)=>status(i)+' · '+v)
  return <section className="sheet">
    <h2 className="!mt-0">要带什么</h2>
    {!stale('support')&&<>
      <p>{documentScope}</p>
      {materialList.map((v,i)=><label className="border-b py-2" key={v}>
        <input type="checkbox" checked={ready.includes(i)} onChange={e=>choose(e.target.checked?[...ready,i]:ready.filter(x=>x!==i))}/>{v}
      </label>)}
      <small className="mt-2">{failed?'仅本页有效。':'勾选只存本标签页。'}无需上传证件，不会同步给家人。</small>
      <details><summary>查看并复制材料清单</summary><CopyText text={['【实用工具 · 北京材料核对】',documentScope,...list,sourceText('support')].join('\n')}/></details>
    </>}
    <Reference id="support"/>
  </section>
}

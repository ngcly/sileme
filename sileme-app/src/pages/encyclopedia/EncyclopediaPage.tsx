import { nextReading,stale } from '@/services/guide'
import { useListField } from '@/contexts/navigation'
import { BookOpen, Map, Users, Library } from 'lucide-react'
import { Header,LinkRow } from '@/components/World'
import { Filter, type FilterKind } from '@/components/Filter'
import { Mark,visible } from '@/components/ContentMark'
import { useNavigation,useProfile } from '@/contexts'
import { articles } from '@/mock/articles'
export default function EncyclopediaPage(){
  const {seriousMode}=useProfile()
  const {readArticle,focus}=useNavigation()
  const [choice,change]=useListField<FilterKind>('filter',focus?'practical':'all')
  const filter=seriousMode&&(choice==='fiction'||choice==='parody')?'practical':choice
  const [q,search]=useListField<string>('q','')
  const next=nextReading()
  const list=articles.filter(a=>visible(a.kind,seriousMode)&&(filter==='all'||a.kind===filter)&&(a.title+(stale(a.ref)?'':a.content)+a.tag).includes(q.trim()))
  return <main className="world"><Header title="丧葬百科"/>
    <input className="w-full" type="search" placeholder="搜文章、民俗或办事准备" value={q} onChange={e=>search(e.target.value)}/>
    <Filter value={filter} change={change}/>
    {!q && next && (filter==='practical'||filter==='all') && <button className="sheet story" onClick={()=>readArticle(next.article)}>
      <Mark kind="practical" note="北京 · 个人清单下一项"/><strong>{next.text}</strong></button>}
    {!q && (filter==='practical'||filter==='all') && <div className="rows mt-3">
      <LinkRow page="policy" title="办事清单与政策核对" kind="practical" icon={BookOpen}/>
    </div>}

    {!q && (filter==='all'||filter==='practical') && <><h2>专题</h2><div className="rows">
      {!seriousMode&&filter==='all' && <><LinkRow icon={Library} page="customs" title="礼俗趣谈" kind="parody"/>
      <LinkRow icon={Map} page="culture-map" title="文化地图" kind="parody"/></>}
      <LinkRow icon={BookOpen} page="life-edu" title="生命教育" kind="practical"/>
      <LinkRow icon={Users} page="expert" title="整理要问的问题" kind="practical"/>
    </div></>}
    <h2>文章目录</h2>
    {list.map(a=><button className="sheet story" key={a.title} onClick={()=>readArticle(a.id)}>
      <Mark kind={a.kind}/><strong>{a.title}</strong><small>{a.tag} · {stale(a.ref)?'暂待复核':a.content.slice(0,27)+'…'}</small></button>)}
    {!list.length && <p>没有符合条件的文章。</p>}
  </main>
}

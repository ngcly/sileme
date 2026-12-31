import {useSession} from '@/services/session'
import {useListField} from '@/contexts/navigation'
import { useNavigation } from '@/contexts'
import { offices,stale,officeDetails,otherRegion,chooseRegion,selectedService,sourceText,lanternFact } from '@/services/guide'
import { Reference } from '@/components/Reference'
import { useState, useEffect } from 'react'
import { ListChecks } from 'lucide-react'
import { useExplore,useProfile } from '@/contexts'
import { product } from '@/lib/business'
import { Header,LinkRow,CopyText } from '@/components/World'
import { Filter,type FilterKind } from '@/components/Filter'
import { visible, Mark } from '@/components/ContentMark'

export default function NearbyMapPage(){
  const {seriousMode}=useProfile()
  const {filteredNearby,nearbyFilter,setNearbyFilter,nearbyReviews,setNearbyReviews,nearbyMapView,setNearbyMapView}=useExplore()
  const {currentPage,focus,leaf:selected,showLeaf:view}=useNavigation()
  const [layout,layoutAs]=useListField<boolean>('map',currentPage!=='nearby')
  useEffect(()=>setNearbyMapView(layout?'map':'list'),[layout,setNearbyMapView])
  const [area,setArea]=useListField<string>('area',otherRegion()?'其他地区':'北京市')
  const [choice,change]=useListField<FilterKind>('filter',focus?'practical':'all')
  const filter=seriousMode&&(choice==='fiction'||choice==='parody')?'practical':choice
  const [q,search]=useListField<string>('q','')
  const [saved,save,failed]=useSession<string[]>('saved-places',[],false)
  const [favorites,toggle]=useListField<boolean>('stars',false)
  const [text,edit]=useState('')
  const [category,choose]=useListField<string>('placeType','全部')
  useEffect(()=>{setNearbyFilter(category)},[category,setNearbyFilter])
  const list=filteredNearby.filter(p=>(!favorites||selected||saved.includes(p.id))&&visible(p.kind,seriousMode)&&(filter==='all'||p.kind===filter)&&p.name.includes(q.trim()))
  const physical=list.filter(p=>p.kind==='demo')
  const sites=offices.filter(([district,name,id])=> (!favorites||selected||saved.includes(id))&&!stale(id) && (area==='北京市'||area===district)
    && (district+name).includes(q.trim()) && (filter==='practical'||['全部','殡仪馆'].includes(nearbyFilter)))
  const map=nearbyMapView==='map'
  const office=sites.find(x=>x[2]===selected)
  const p=list.find(x=>x.id===selected)
  const topic=product(selectedService())?.title
  const parody=p?.kind==='parody'
  const sourceDue=parody&&stale('lantern')
  const share=office?['【实用工具 · 北京公开名录】',office[1],...officeDetails[office[2]],'出发前请核对接待时间和办理窗口。',sourceText(office[2])]:
    p?['【'+(p.kind==='demo'?'模拟示例 · 不可拨号或导航':parody?'真假混编 · 仅供娱乐':'虚构娱乐')+'】',p.name,
      parody?'民俗资料 · '+lanternFact+'\n'+sourceText('lantern'):'',
      p.kind==='demo'?'示例接待时间 '+p.hours:'故事演绎 · '+p.story]:[]
  if(selected)return <main className="world"><Header title="地点资料"/>
    {office?<><Mark kind="practical" note="官方名录"/><h2>{office[1]}</h2><p>{officeDetails[office[2]][0]}</p><p>名录电话 · {officeDetails[office[2]][1]}</p><small>出发前请核对接待时间和办理窗口。项目与收费以最新公示为准。</small><Reference id={office[2]}/></>:p?<><Mark kind={p.kind} note="模拟地点 · 不可拨号"/>
      <h2>{p.name}</h2>{p.kind==='demo'&&<p>示例距离 {p.distance} · 不提供导航</p>}
      {parody&&<><h2>民俗资料</h2>{!sourceDue&&<p>{lanternFact}</p>}<Reference id="lantern"/></>}
      {p.kind!=='demo'?<><h2>故事演绎</h2><p>{p.story}</p></>:<>
          <p>{p.type} · 示例接待时间 {p.hours}</p>
          <small>模拟评价 · 仅本机预览</small>
          {nearbyReviews[p.id]?.map((r,i)=><p key={i}>{r.user} · {r.text}</p>)}
          <form className="chat" onSubmit={e=>{e.preventDefault();if(!text.trim())return
            setNearbyReviews(prev=>({...prev,[p.id]:[...(prev[p.id]??[]),{user:'我',text,rating:0,date:''}]}));edit('')
          }}><input maxLength={80} value={text} placeholder="写一条示例评价" onChange={e=>edit(e.target.value)}/><button>预览</button></form>
        </>}</>:<p>资料已过期或不在当前筛选范围内，请返回重新选择。</p>}
    {share.length>0&&!sourceDue&&<details className="sheet"><summary>分享预览</summary><CopyText text={share.filter(Boolean).join('\n')}/></details>}
    {(office||p)&&<button className="light" aria-pressed={saved.includes(selected)} onClick={()=>save(saved.includes(selected)?saved.filter(x=>x!==selected):[...saved,selected])}>{saved.includes(selected)?'取消收藏':'收藏地点'}</button>}
    {failed&&<p role="alert">收藏保存失败</p>}
    {office&&<div className="rows"><LinkRow icon={ListChecks} page="expert" title="整理要问的问题" desc={topic?'问问是否提供「'+topic+'」':'准备费用和材料问法'}/><LinkRow icon={ListChecks} page="compare" title="自己核对两份报价"/></div>}
  </main>
  return <main className="world">
    <Header title="周边服务"><button aria-pressed={favorites} onClick={()=>toggle(!favorites)}>{favorites?'全部地点':'只看收藏'}</button></Header>
    <small>手选地区，不读取定位。官方名录与模拟地点分开展示。</small>
    {topic&&(filter==='all'||filter==='practical')&&<small>待询项目 · {topic}，请向窗口确认是否提供。</small>}
    <Filter value={filter} change={v=>{change(v);choose('全部');search('')}}/>
    {(filter==='all'||filter==='practical') && <div className="rows"><LinkRow page="policy" icon={ListChecks} title="联系机构前的清单" kind="practical"/></div>}
    <div className="chat"><input type="search" placeholder="搜索地点" value={q} onChange={e=>search(e.target.value)}/><button onClick={()=>layoutAs(!map)}>{map?'列表':'示意图'}</button></div>
      {(filter==='all'||filter==='demo') && <div className="filters">{['全部','殡仪馆','公墓','花店','殡葬用品'].map(t=><button aria-pressed={t===nearbyFilter} key={t} onClick={()=>choose(t)}>{t}</button>)}</div>}
    {(filter==='all'||filter==='practical') && <section className="sheet">
      <Mark kind="practical" note="公开名录 · 请向机构核实"/>
      <div className="filters">{['北京市','石景山区','朝阳区','其他地区'].map(v=><button key={v} aria-pressed={v===area} onClick={()=>{setArea(v);chooseRegion(v==='其他地区')}}>{v}</button>)}</div>
      {area==='其他地区'?<><p>暂未收录，请访问办理地民政部门官网，搜索「殡葬服务机构名录」，核对机构全名、地址和接待时间。</p><CopyText text="【实用工具 · 窗口核对】请问这里可以办理吗？需要预约吗？地址、窗口和当天接待时间是什么？"/></>:<>
        {map && sites.length>0 && <div className="diagram"><small>分区示意 · 不提供导航</small><div>{sites.map(([d,,id])=><button key={id} onClick={()=>view(id)}>{d}</button>)}</div></div>}
        {sites.map(([d,,id])=><div className="pt-3 border-b pb-3" key={id} id={'site-'+id}><button className="text-brand" onClick={()=>view(id)}>{d} · 查看地点资料 〉</button><small>{officeDetails[id][0]}</small><Reference id={id}/></div>)}
        {!sites.length && <p>未收录匹配机构或资料待复核。可查完整名录。</p>}
        <Reference id="directory"/></>}
    </section>}
    {filter!=='practical' && <>
      <h2>模拟地点与故事</h2>
      {map && !!physical.length && <section className="diagram"><Mark kind="demo" note="分区示意，不能导航"/>
        <div>{physical.map((p,i)=><button key={p.id} onClick={()=>{view(p.id);edit('')}}>{i+1} · {p.type}</button>)}</div></section>}
      {list.map(p=><article key={p.id} id={'place-'+p.id} className="sheet">
        <Mark kind={p.kind} note={p.kind==='demo'?'不可拨号':'非真实地点'}/>
        <button className="product"  onClick={()=>{view(p.id);edit('')}}>
          <strong>{p.kind==='demo'&&physical.indexOf(p)+1+' · '}{p.name}</strong><small>{p.kind==='demo'?'示例 '+p.distance:'看剧情'}</small></button>

      </article>)}
      {!list.length && <p>没有符合条件的地点。</p>}
    </>}
  </main>
}

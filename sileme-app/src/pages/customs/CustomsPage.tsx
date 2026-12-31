import {useNavigation} from '@/contexts'
import {Entry} from '@/components/Print'
import { Map } from 'lucide-react'
import { Header,LinkRow } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { regionsData } from '@/mock/culture'
import Spring from '@/pages/customs/Spring'

export default function CustomsPage(){
  const {leaf,showLeaf}=useNavigation()
  const region=regionsData.find(r=>r.id===leaf)
  if(region)return <main className="world"><Header title={region.name}/><Mark kind="parody" note="未经核实，请勿作为办事依据"/>
    {region.provinces.map(p=><article className="line" key={p.name}><h2>{p.name} · 故事演绎</h2><p>{p.custom}</p></article>)}</main>
  return <main className="world"><Header title="礼俗趣谈"/>
    <Spring/>
    <h2>地域故事</h2>
    <Mark kind="parody" note="未经核实，请勿作为办事依据"/>
    {regionsData.map(r=><Entry key={r.id} art={Map} title={r.name} desc={r.desc} tag={r.provinces.length+' 篇'} onOpen={()=>showLeaf(r.id)}/>)}
    <div className="rows"><LinkRow page="culture-map" title="换成地图看" kind="parody" icon={Map}/></div>
  </main>
}

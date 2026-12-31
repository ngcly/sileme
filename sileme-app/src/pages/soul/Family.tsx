import { BookOpen, Camera, Flag, GitBranch, Landmark, Users } from 'lucide-react'
import { pilot } from '@/services/care'
import { useNavigation, useSoul } from '@/contexts'
import { Entry, Section } from '@/components/Print'

export default function Family(){
  const {setCurrentPage:go,openItem}=useNavigation()
  const {memorials,selectedMemorialId}=useSoul()
  const person=memorials.find(m=>m.id===selectedMemorialId)
  return <>
    <Section title="我的家庭" page="memorial" action="管理"/>
    <Entry art="album" title={pilot?'回忆小屋':(person?.name?person.name+'的':'')+'回忆小屋'} page={pilot?'memorial':'theater'}
      desc={pilot?'选择已授权的家庭小屋':'家庭纪念示例 · 可另选庄重祭拜'} tag="进入"/>
    <Entry art="candles" title="家庭追思会" desc="局域网直播或单机候场" page="family-lobby" tag="候场"/>
    <Entry art={GitBranch} title="家庭树" desc="家人关系与家庭资料" page="family-tree"/>
    <Section title="灵堂发现"/>
    <Entry art={Landmark} title="公开灵堂" desc="搜索公开的纪念空间" page="memorial-online"/>
    <Entry art={Flag} title="线上祭扫" desc="前往云上灵堂" onOpen={()=>pilot?go('memorial'):openItem('theater','altar')}/>
    <Entry art={Camera} title="AR 扫墓" desc="在模拟场景中祭扫" page="ar-sweep"/>
    <Section title="陪伴与共读"/>
    <Entry art={Users} title="生命驿站" desc="给亲友写一句想说的话" page="life-station"/>
    <Entry art={BookOpen} title="家庭共读" desc="选择一个话题一起读" page="life-edu"/>
  </>
}

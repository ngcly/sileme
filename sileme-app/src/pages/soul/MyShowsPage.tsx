import {Header} from '@/components/World'
import {Entry,Section} from '@/components/Print'
import {NetworkNews} from '@/components/LanLink'
import {phaseText,styles} from '@/lib/rehearsal'
import {useNavigation} from '@/contexts'
import {usePlay} from '@/services/playRepository'
import StageHistory from '@/pages/points/StageHistory'
import {Mark} from '@/components/ContentMark'

export default function MyShowsPage(){
  const {shows}=usePlay()
  const {openShow}=useNavigation()
  return <main className="world"><Header title="我的场次"><Mark kind="fiction"/></Header>
    <Section title="本机彩排" page="pickup-custom" action="新开一场"/>
    {!shows.length&&<p>还没开场。亲友守护和家庭纪念单独记录。</p>}
    {shows.map(s=><Entry key={s.id} art={s.phase==='done'?'seal':'bear'} title={s.nickname+' · 第 '+s.edition+' 版'}
      tag={phaseText[s.phase]} desc={styles[s.style][0]+' · '+(s.expires>Date.now()?s.tickets.filter(Boolean).length+' 张有效邀请':'邀请已截止')}
      onOpen={()=>openShow(s.id)}/>)}
    <NetworkNews quiet={false}/>
    <Section title="预约与回看" page="shows" action="节目单"/>
    <StageHistory/>
  </main>
}

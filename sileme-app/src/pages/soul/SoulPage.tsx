import {usePlay} from '@/services/playRepository'
import {phaseText} from '@/lib/rehearsal'
import {results} from '@/services/tickets'
import { ScrollText } from 'lucide-react'
import { useNavigation, useProfile } from '@/contexts'
import { Entry, Section, Title } from '@/components/Print'
import Family from '@/pages/soul/Family'
import DailyEntry from '@/pages/home/DailyEntry'
import { pilot } from '@/services/care'

export default function SoulPage(){
  const {seriousMode,temporary,endPreview}=useProfile()
  const {setCurrentPage:go}=useNavigation()
  const last=usePlay().shows[0]
  const previous=results()[0]
  if(seriousMode)return <main className="world directory">
    <Title title="纪念空间"><button onClick={()=>go('memorial')}>我的灵堂</button></Title>
    <Family/>
    {temporary&&<button className="light" onClick={endPreview}>离开家庭场景，恢复我的偏好</button>}
  </main>
  return <main className="world directory">
    <Title title="地府" stamp="灵魂广场"><button onClick={()=>go('points')}><ScrollText size={17}/>阴间档案</button></Title>
    {(last||previous)&&<Entry art="seal" title="我的场次" desc={last?last.nickname+' · '+phaseText[last.phase]:previous.title} page="my-shows" tag="继续"/>}
    {import.meta.env.VITE_HOME_GRID==='four'&&<Entry art="grill" title="破事回收" desc="送走烦心事" page="recycle"/>}
    <DailyEntry/>
    <Section title="灵魂社交" page="friends" action="好友局"/>
    <div className="duets">
      <Entry art="pair" title="灵魂匹配" desc="同好拼场" page="soul-match"/>
      <Entry art="soup" title="地府茶馆" desc="接个话茬" page="teahouse"/>
    </div>
    <Section title="灵魂游戏" page="games" action="全部游戏"/>
    <div className="duets">
      <Entry art="bear" title="下去抬棺" desc="敲棺叫停" page="carry"/>
      <Entry art="wheel" title="转生模拟器" desc="重填志愿" page="reincarnation"/>
      <Entry art="tree" title="功德林" desc="种树与浇水" page="eco-game"/>
      <Entry art="book" title="剧本工坊" desc="续写小传" page="life-script"/>
    </div>
    <Section title="广场活动" page="shows" action="全部场次"/>
    <Entry art="mic" title="万物戏台" desc="单人试玩或邀请同场" page="shows" tag="选场"/>
    <Section title="灵堂发现" page="family" action="纪念空间"/>
    <Entry art="shrine" title="公开灵堂" desc="读一段生平，献一束花" page="memorial-online" tag="探访"/>
    <Entry art="candles" title="家庭追思会" desc={pilot?'凭邀请进入家庭候场':'单机候场或局域网追思'} page="family-lobby" tag="候场"/>
    <Entry art="album" title="回忆小屋 · 云上灵堂" desc="家庭纪念与相册" page={pilot?'memorial':'theater'}/>
    <Entry art="plain5" title="只看安静内容" desc="设置显示偏好" page="privacy"/>
  </main>
}

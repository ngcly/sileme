import { Header } from '@/components/World'
import { Entry, Section } from '@/components/Print'
import { LanLink, NetworkNews } from '@/components/LanLink'
import { Mark } from '@/components/ContentMark'
import { usePlay } from '@/services/playRepository'

export default function FriendsPage(){
  const book=usePlay()
  return <main className="world"><Header title="好友局"><Mark kind="fiction"/></Header>
    <img className="wide-art" alt="" src="/prints/ride-1.webp"/>
    <h2>我的葬礼，你来安排</h2>
    <p>四位损友抢岗，本人随时揭棺而起。</p>
    <Entry art="bear" title="我的告别式彩排" desc={'本机试玩 · 已开 '+book.shows.length+' 场'} page="pickup-custom"/>
    <LanLink kind="rehearsal" title="好友联机彩排 · 邀朋友抢岗"/>
    <Entry art="seal" title="我的场次" desc="继续彩排、审片或回看判词" page="my-shows"/>
    <Section title="邀朋友同场"/>
    <Entry art="pair" title="灵魂匹配" desc="同好拼场" page="soul-match"/>
    <Entry art="mic" title="万物戏台" desc="单人试玩或局域网开房" page="shows"/>
    <Entry art="soup" title="地府茶馆" desc="和孟婆接梗" page="teahouse"/>
    <NetworkNews quiet={false}/>
    <Entry art="candles" title="家庭追思 · 候场" desc="单独的受邀家庭空间" page="family-lobby"/>
  </main>
}

import { Header } from '@/components/World'
import { Entry } from '@/components/Print'
import { Mark } from '@/components/ContentMark'
export default function GamesPage(){
  return <main className="world"><Header title="灵魂游戏"><Mark kind="fiction"/></Header>
    <Entry art="grill" title="破事回收" desc="送走一件烦心事" page="recycle"/>
    <Entry art="bear" title="下去抬棺" desc="敲棺叫停" page="carry"/>
    <Entry art="wheel" title="投胎志愿" desc="重填来世志愿" page="reincarnation"/>
    <Entry art="tree" title="功德林" desc="种树与浇水" page="eco-game"/>
    <Entry art="book" title="剧本工坊" desc="给第二人生写一篇小传" page="life-script"/>
    <Entry art="plain0" title="趣味人生结算" desc="看看你的时间都去哪儿了" page="life-countdown"/>
    <Entry art="shirt" title="庭院留条" desc="AR 涂鸦 · 贴一张纸条" page="ar-graffiti"/>
    <Entry art="seal" title="荒诞保险" desc="来世保障模拟" page="insurance"/>
    <Entry art="granny" title="地府茶馆" desc="孟婆的八百年年假" page="teahouse"/>
  </main>
}

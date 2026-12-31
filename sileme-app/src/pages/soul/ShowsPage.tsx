import Billboard from '@/pages/soul/Billboard'
import { Header } from '@/components/World'
import { Entry } from '@/components/Print'
import { Mark } from '@/components/ContentMark'
import { NetworkNews } from '@/components/LanLink'

export default function ShowsPage(){
  return <main className="world plaza">
    <Header title="广场活动"><Mark kind="fiction"/></Header>
    <Billboard/>
    <NetworkNews quiet={false}/>
    <Entry art="bear" title="好友局" desc="开一场告别式彩排" page="friends"/>
    <Entry art="granny" title="地府公文" desc="批公文、看回音" page="daily"/>
    <Entry art="candles" title="家庭追思会" desc="进入单独的纪念空间" page="family-lobby"/>
  </main>
}

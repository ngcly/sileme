import Receipts from '@/pages/profile/Receipts'
import { BriefcaseBusiness, ListChecks, Receipt, ShoppingCart } from 'lucide-react'
import { useNavigation, useService } from '@/contexts'
import { Header } from '@/components/World'
import { Entry } from '@/components/Print'
import { status } from '@/pages/coordination/data'
export default function RecordsPage(){
  const {consultation:{phase}}=useService()
  const {visitTasks,openItem}=useNavigation()
  return <main className="world"><Header title="服务与订单"/>
    <small>本机协办演示、购物车与局域网订单分开记录。</small>
    <Entry art={BriefcaseBusiness} title="身后事一条龙" desc={status[phase]+' · 演示'} page="coordination"/>
    <Entry art={ListChecks} title="家属办事" desc="查看指南、材料与费用" onOpen={visitTasks}/>
    <Entry art={Receipt} title="询价与订单" desc="服务项目与履约进度" page="orders"/>
    <Entry art={ShoppingCart} title="模拟购物车" desc="商品示例，不付款、不发货" page="cart"/>
    <Entry art="basket" title="我的拼团" desc="局域网 · 模拟商品与个人记录" onOpen={()=>openItem('deals','mine')}/>
    <Receipts/>
  </main>
}

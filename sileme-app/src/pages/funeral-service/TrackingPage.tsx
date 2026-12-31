import { useNavigation,useService } from '@/contexts'
import { Header } from '@/components/World'
import { OrderTrackingView } from '@/pages/funeral-service/OrderTrackingView'
import { Entry } from '@/components/Print'
export default function TrackingPage(){
  const {goBack,item,showLeaf,leaf}=useNavigation()
  const {receipts,withdraw,storageError}=useService()
  const r=receipts.find(x=>x.id===item)
  if(!item)return <main className="bg-surface"><OrderTrackingView onBack={goBack}/></main>
  return <main className="world"><Header title={leaf?'撤回模拟预约':'模拟记录'}/>
    {!r?<p>此标签页没有这笔记录。</p>:<>
      <article className="paper"><span className="stamp">{r.withdrawn?'已撤回':r.kind+'演示'}</span>
        <h2>{r.name}</h2><small>{r.date} · {r.id}</small>
        {r.lines.map((text,i)=><p key={i}>{text}</p>)}
        <strong>合计 ¥{r.amount.toLocaleString()}</strong></article>
      <small>仅为模拟凭据，不会付款、派单或发货。</small>
      {storageError&&<p role="alert">存储失败，刷新后记录可能丢失。</p>}
      {r.kind==='预约'&&!r.withdrawn&&(leaf?<><p>撤回后保留记录，并标记为已撤回。</p>
        <button className="solid" onClick={()=>{withdraw(r.id);goBack()}}>确认撤回</button><button className="light" onClick={goBack}>保留</button></>:
        <button className="light" onClick={()=>showLeaf('withdraw')}>撤回模拟预约</button>)}
    </>}
    <Entry art="folder" title="服务与订单" page="records"/>
  </main>
}

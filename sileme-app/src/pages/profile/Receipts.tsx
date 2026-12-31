import { useService, useNavigation } from '@/contexts'
import { Entry,Section } from '@/components/Print'
import { ReceiptText } from 'lucide-react'

export default function Receipts(){
  const {receipts,storageError}=useService()
  const {openItem}=useNavigation()
  return <><Section title="本次模拟记录"/>
    <small>{storageError?'保存失败，离开后可能无法恢复。':'仅此标签页保留，不含地址、电话或留言。'}</small>
    {!receipts.length&&<p>暂无预约、协办或结算记录。</p>}
    {receipts.map(r=><Entry key={r.id} art={ReceiptText} title={r.name} tag={r.withdrawn?'已撤回':'¥'+r.amount.toLocaleString()}
      desc={r.kind+' · '+r.date} onOpen={()=>openItem('tracking',r.id)}/>)}
  </>
}

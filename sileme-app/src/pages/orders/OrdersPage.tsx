import { useNavigation } from '@/contexts'
import { ChevronRight, Package } from 'lucide-react'

export default function OrdersPage() {
  const { setCurrentPage } = useNavigation()
const orders = [
      { id: 'ORD20260401', service: '殡仪服务预约', status: '进行中', date: '2026-04-01', amount: '¥8,800', statusColor: 'text-blue-600 bg-blue-50', detail: '专属顾问已联系，等待确认服务时间' },
      { id: 'ORD20260320', service: '墓地认购 — 八达岭陵园', status: '已完成', date: '2026-03-20', amount: '¥32,000', statusColor: 'text-green-600 bg-green-50', detail: '墓地已确认，证书已寄出' },
      { id: 'ORD20260310', service: '白事商品 × 3件', status: '已完成', date: '2026-03-10', amount: '¥1,260', statusColor: 'text-green-600 bg-green-50', detail: '寿衣、白菊花束、佛珠已发货' },
    ]
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('profile')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-medium">我的订单</h1>
          </div>
        </div>
        <div className="p-5 space-y-3">
          {orders.map(order => (
            <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-800">{order.service}</span>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${order.statusColor}`}>{order.status}</span>
              </div>
              <p className="text-xs text-gray-400 mb-2">{order.detail}</p>
              <div className="flex items-center justify-between pt-2 border-t border-gray-50">
                <span className="text-xs text-gray-400">{order.date} · {order.id}</span>
                <span className="text-sm font-bold text-[#2E4E7E]">{order.amount}</span>
              </div>
            </div>
          ))}
          {orders.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>暂无订单</p>
            </div>
          )}
        </div>
      </div>
    )
}

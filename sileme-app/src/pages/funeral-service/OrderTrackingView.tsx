import { useState } from 'react'
import { Bell, Check, ChevronRight, Clock, CreditCard, FileText } from 'lucide-react'
import { BILLING_ITEMS, MOCK_ORDER } from './data'

interface OrderTrackingViewProps {
  onBack: () => void
}

export function OrderTrackingView({ onBack }: OrderTrackingViewProps) {
  const [orderTab, setOrderTab] = useState<'progress' | 'contract' | 'billing'>('progress')
  const [contractSigned, setContractSigned] = useState(false)
  const [notifyEnabled, setNotifyEnabled] = useState(true)

  return (
    <>
      <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="flex items-center text-white/80 text-sm">
            <ChevronRight className="w-5 h-5 rotate-180 mr-1" />
            返回
          </button>
          <h1 className="text-white text-lg font-bold">我的订单</h1>
          <span className="text-white/60 text-xs">{MOCK_ORDER.id}</span>
        </div>
      </div>

      <div className="mx-5 mt-4 bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-base font-bold text-gray-800">
              {MOCK_ORDER.deceasedName} · {MOCK_ORDER.packageName}
            </p>
            <p className="text-xs text-gray-400 mt-1">订单号：{MOCK_ORDER.id}</p>
            <p className="text-xs text-gray-400 mt-0.5">
              总价：¥{MOCK_ORDER.totalPrice.toLocaleString()}
            </p>
            <p className="text-xs text-gray-400 mt-0.5">服务日期：{MOCK_ORDER.date}</p>
          </div>
          <span className="bg-green-50 text-green-600 text-xs font-medium px-2 py-1 rounded-lg">
            服务中
          </span>
        </div>
      </div>

      <div className="flex mx-5 mt-4 bg-white rounded-2xl p-1 shadow-sm">
        {(['progress', 'contract', 'billing'] as const).map((tab) => {
          const labels = { progress: '进度', contract: '合同', billing: '费用' }
          const icons = {
            progress: <Clock className="w-4 h-4" />,
            contract: <FileText className="w-4 h-4" />,
            billing: <CreditCard className="w-4 h-4" />,
          }
          return (
            <button
              key={tab}
              onClick={() => setOrderTab(tab)}
              className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-sm font-medium transition-colors ${
                orderTab === tab ? 'bg-[#2E4E7E] text-white' : 'text-gray-500'
              }`}
            >
              {icons[tab]}
              {labels[tab]}
            </button>
          )
        })}
      </div>

      <div className="mx-5 mt-4">
        {orderTab === 'progress' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-[#2E4E7E]" />
                <span className="text-sm font-medium text-gray-700">推送提醒</span>
              </div>
              <button
                onClick={() => setNotifyEnabled(!notifyEnabled)}
                className={`w-12 h-6 rounded-full transition-colors relative ${
                  notifyEnabled ? 'bg-[#2E4E7E]' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    notifyEnabled ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            <div className="relative">
              {MOCK_ORDER.stages.map((stage, idx) => (
                <div key={idx} className="flex gap-4 relative">
                  {idx < MOCK_ORDER.stages.length - 1 && (
                    <div
                      className={`absolute left-[15px] top-8 w-0.5 h-full -translate-x-1/2 ${
                        stage.status === 'done' ? 'bg-green-300' : 'bg-gray-200'
                      }`}
                    />
                  )}

                  <div className="flex-shrink-0 w-8 h-8 relative z-10">
                    {stage.status === 'done' && (
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                    {stage.status === 'active' && (
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center animate-pulse">
                        <div className="w-3 h-3 bg-white rounded-full" />
                      </div>
                    )}
                    {stage.status === 'pending' && (
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        <div className="w-3 h-3 bg-gray-400 rounded-full" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 pb-6">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-sm font-medium ${
                          stage.status === 'pending' ? 'text-gray-400' : 'text-gray-800'
                        }`}
                      >
                        {stage.name}
                      </span>
                      {stage.status === 'active' && (
                        <span className="bg-blue-50 text-blue-600 text-xs px-2 py-0.5 rounded-full">
                          进行中
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-xs mt-0.5 ${
                        stage.status === 'pending' ? 'text-gray-300' : 'text-gray-400'
                      }`}
                    >
                      {stage.time}
                    </p>
                    {stage.note && (
                      <p className="text-xs text-gray-500 mt-1 bg-gray-50 rounded-lg px-3 py-2">
                        {stage.note}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {orderTab === 'contract' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="bg-gray-50 rounded-2xl p-4 mb-4">
              <h3 className="text-base font-bold text-gray-800 text-center mb-3">殡葬服务协议</h3>
              <div className="space-y-2 text-xs text-gray-600">
                <div className="flex gap-2">
                  <span className="text-gray-400 flex-shrink-0">甲方：</span>
                  <span>家属代表 · {MOCK_ORDER.deceasedName}家属</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-gray-400 flex-shrink-0">乙方：</span>
                  <span>死了么殡葬服务有限公司</span>
                </div>
              </div>
              <div className="mt-3 space-y-3 text-xs text-gray-600">
                <div>
                  <p className="font-medium text-gray-700 mb-1">第一条 服务内容</p>
                  <p>乙方按照{MOCK_ORDER.packageName}套餐约定，为甲方提供完整的殡葬一站式服务，包括遗体接运、火化、告别仪式筹备及现场执行等。</p>
                </div>
                <div>
                  <p className="font-medium text-gray-700 mb-1">第二条 服务费用</p>
                  <p>本次服务总费用为人民币¥{MOCK_ORDER.totalPrice.toLocaleString()}元整。甲方应按约定时间分批支付，首付款不低于总金额的85%。</p>
                </div>
                <div>
                  <p className="font-medium text-gray-700 mb-1">第三条 服务标准</p>
                  <p>乙方承诺所有服务符合国家殡葬服务相关法规，专业人员持证上岗，全程尊重逝者及家属意愿。</p>
                </div>
                <div>
                  <p className="font-medium text-gray-700 mb-1">第四条 违约责任</p>
                  <p>任何一方违约，应按合同总金额的10%承担违约金，并赔偿对方因此遭受的实际损失。</p>
                </div>
              </div>
              <p className="text-xs text-gray-400 text-center mt-3">签署日期：2024-11-05</p>
            </div>

            {!contractSigned ? (
              <button
                onClick={() => setContractSigned(true)}
                className="w-full bg-[#2E4E7E] text-white py-3 rounded-2xl font-medium text-sm"
              >
                电子签署
              </button>
            ) : (
              <div className="flex items-center justify-center gap-2 bg-green-50 rounded-2xl py-3">
                <Check className="w-5 h-5 text-green-600" />
                <span className="text-green-600 font-medium text-sm">已签署</span>
                <span className="text-green-400 text-xs">· 2024-11-05 16:22</span>
              </div>
            )}
          </div>
        )}

        {orderTab === 'billing' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="text-sm font-bold text-gray-700 mb-3">费用明细</h3>
            <div className="space-y-3">
              {BILLING_ITEMS.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 flex-1">{item.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-800">
                      ¥{item.amount.toLocaleString()}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        item.paid ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-500'
                      }`}
                    >
                      {item.paid ? '已付' : '待付'}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">总计</span>
                <span className="font-bold text-gray-800">¥18,800</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">已付</span>
                <span className="font-medium text-green-600">¥15,800</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">待付</span>
                <span className="font-medium text-red-500">¥3,000</span>
              </div>
            </div>

            <button className="mt-4 w-full bg-[#2E4E7E] text-white py-3 rounded-2xl font-medium text-sm">
              在线支付剩余费用
            </button>
          </div>
        )}
      </div>
    </>
  )
}

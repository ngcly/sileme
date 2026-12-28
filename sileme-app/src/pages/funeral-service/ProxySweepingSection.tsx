import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { DEMO_MEMORIALS, PROXY_ADDON_ITEMS, PROXY_BASE_PRICE, PROXY_SUPPLY_ITEMS } from './data'

export function ProxySweepingSection() {
  const [proxyMemorial, setProxyMemorial] = useState('')
  const [proxyDateType, setProxyDateType] = useState<'qingming' | 'chongyang' | 'custom'>('qingming')
  const [proxyCustomDate, setProxyCustomDate] = useState('')
  const [proxyCemetery, setProxyCemetery] = useState('')
  const [proxySupplies, setProxySupplies] = useState<Set<string>>(new Set())
  const [proxyAddons, setProxyAddons] = useState<Set<string>>(new Set())
  const [proxyNote, setProxyNote] = useState('')
  const [showProxyConfirm, setShowProxyConfirm] = useState(false)
  const [proxyDone, setProxyDone] = useState(false)

  const toggleProxySupply = (id: string) =>
    setProxySupplies((prev) => {
      const n = new Set(prev)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })

  const toggleProxyAddon = (id: string) =>
    setProxyAddons((prev) => {
      const n = new Set(prev)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })

  const proxyTotal =
    PROXY_BASE_PRICE +
    PROXY_SUPPLY_ITEMS.filter((s) => proxySupplies.has(s.id)).reduce((sum, s) => sum + s.price, 0) +
    PROXY_ADDON_ITEMS.filter((a) => proxyAddons.has(a.id)).reduce((sum, a) => sum + a.price, 0)

  const proxyReady =
    proxyMemorial !== '' &&
    proxyCemetery !== '' &&
    (proxyDateType !== 'custom' || proxyCustomDate !== '')

  return (
    <>
      <div className="mx-5 mt-3 pb-40 space-y-4">
        <div className="bg-gradient-to-r from-[#C9A962]/15 to-amber-50 rounded-2xl px-4 py-3 border border-[#C9A962]/25 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-[#8B6914]">🌿 清明节将近</p>
            <p className="text-xs text-[#8B6914]/70 mt-0.5">提前预约，确保节日顺利祭扫</p>
          </div>
          <div className="text-center bg-white/60 rounded-xl px-3 py-1">
            <p className="text-xl font-bold text-[#8B6914]">12</p>
            <p className="text-[10px] text-[#8B6914]/70">天后</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-sm font-bold text-gray-800 mb-3">为谁祭扫</p>
          <div className="flex flex-wrap gap-2 mb-3">
            {DEMO_MEMORIALS.map((m) => (
              <button
                key={m}
                onClick={() => setProxyMemorial(proxyMemorial === m ? '' : m)}
                className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                  proxyMemorial === m
                    ? 'bg-[#C9A962] border-[#C9A962] text-white'
                    : 'border-gray-200 text-gray-600'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          {proxyMemorial === '' && (
            <input
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
              placeholder="或手动输入逝者姓名"
              onChange={(e) => setProxyMemorial(e.target.value)}
            />
          )}
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-sm font-bold text-gray-800 mb-3">祭扫日期</p>
          <div className="flex gap-2 mb-3">
            {(
              [
                { id: 'qingming', label: '清明节', sub: '4月5日' },
                { id: 'chongyang', label: '重阳节', sub: '10月2日' },
                { id: 'custom', label: '自定义', sub: '选择日期' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                onClick={() => setProxyDateType(opt.id)}
                className={`flex-1 py-2 rounded-xl border text-center transition-colors ${
                  proxyDateType === opt.id
                    ? 'bg-[#C9A962] border-[#C9A962] text-white'
                    : 'border-gray-200 text-gray-600'
                }`}
              >
                <p className="text-xs font-medium">{opt.label}</p>
                <p
                  className={`text-[10px] mt-0.5 ${
                    proxyDateType === opt.id ? 'text-white/80' : 'text-gray-400'
                  }`}
                >
                  {opt.sub}
                </p>
              </button>
            ))}
          </div>
          {proxyDateType === 'custom' && (
            <input
              type="date"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
              value={proxyCustomDate}
              onChange={(e) => setProxyCustomDate(e.target.value)}
            />
          )}
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-sm font-bold text-gray-800 mb-3">墓地信息</p>
          <input
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm"
            placeholder="公墓名称 + 墓区 / 编号，如：八达岭陵园 A3-0256"
            value={proxyCemetery}
            onChange={(e) => setProxyCemetery(e.target.value)}
          />
          <p className="text-xs text-gray-400 mt-2">
            合作公墓可免费核查位置，非合作公墓需提供详细地址
          </p>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-bold text-gray-800">供品偏好</p>
            <span className="text-xs text-gray-400">可多选</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {PROXY_SUPPLY_ITEMS.map((s) => (
              <button
                key={s.id}
                onClick={() => toggleProxySupply(s.id)}
                className={`flex flex-col items-center py-3 rounded-xl border transition-colors ${
                  proxySupplies.has(s.id)
                    ? 'bg-[#C9A962]/10 border-[#C9A962] text-[#8B6914]'
                    : 'border-gray-100 text-gray-600'
                }`}
              >
                <span className="text-xl">{s.emoji}</span>
                <span className="text-xs mt-1">{s.label}</span>
                <span
                  className={`text-[10px] mt-0.5 ${
                    proxySupplies.has(s.id) ? 'text-[#C9A962]' : 'text-gray-400'
                  }`}
                >
                  +¥{s.price}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-bold text-gray-800">附加服务</p>
            <span className="text-xs text-gray-400">可多选</span>
          </div>
          <div className="space-y-2">
            {PROXY_ADDON_ITEMS.map((a) => (
              <button
                key={a.id}
                onClick={() => toggleProxyAddon(a.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border transition-colors ${
                  proxyAddons.has(a.id) ? 'bg-[#C9A962]/10 border-[#C9A962]' : 'border-gray-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{a.emoji}</span>
                  <div className="text-left">
                    <p
                      className={`text-sm font-medium ${
                        proxyAddons.has(a.id) ? 'text-[#8B6914]' : 'text-gray-700'
                      }`}
                    >
                      {a.label}
                    </p>
                    <p className="text-xs text-gray-400">{a.desc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-sm font-bold ${
                      proxyAddons.has(a.id) ? 'text-[#C9A962]' : 'text-gray-500'
                    }`}
                  >
                    +¥{a.price}
                  </span>
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      proxyAddons.has(a.id) ? 'bg-[#C9A962] border-[#C9A962]' : 'border-gray-300'
                    }`}
                  >
                    {proxyAddons.has(a.id) && <Check className="w-3 h-3 text-white" />}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-sm font-bold text-gray-800 mb-3">
            给逝者留言 <span className="text-gray-400 font-normal">（可选）</span>
          </p>
          <textarea
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm resize-none"
            rows={4}
            placeholder="写下想对逝者说的话。如选择了「代诵祭文」，代祭师将于墓前朗诵。"
            value={proxyNote}
            onChange={(e) => setProxyNote(e.target.value)}
          />
        </div>
      </div>

      {!showProxyConfirm && (
        <div className="fixed bottom-20 left-0 right-0 z-30 px-5 pb-3">
          <div className="bg-white rounded-2xl shadow-lg px-5 py-3 flex items-center justify-between border border-gray-100">
            <div>
              <p className="text-xs text-gray-400">预计费用</p>
              <p className="text-xl font-bold text-[#C9A962]">
                ¥{proxyTotal}
                <span className="text-xs text-gray-400 font-normal ml-1">起</span>
              </p>
            </div>
            <button
              disabled={!proxyReady}
              onClick={() => setShowProxyConfirm(true)}
              className="bg-[#C9A962] text-white px-6 py-3 rounded-xl font-medium text-sm disabled:opacity-40 transition-opacity"
            >
              确认预约
            </button>
          </div>
        </div>
      )}

      {showProxyConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white rounded-t-3xl w-full max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-gray-100">
              <h2 className="text-base font-bold text-gray-800">
                {proxyDone ? '预约成功' : '确认预约信息'}
              </h2>
              {!proxyDone && (
                <button
                  onClick={() => setShowProxyConfirm(false)}
                  className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              )}
            </div>

            <div className="px-5 py-5">
              {proxyDone ? (
                <div className="flex flex-col items-center py-6 gap-3">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <Check className="w-8 h-8 text-green-500" />
                  </div>
                  <p className="text-lg font-bold text-gray-800">预约成功</p>
                  <p className="text-sm text-gray-500 text-center">
                    我们将安排专业代祭师按您的心意完成这次祭扫，并通过照片或直播与您分享全程。
                  </p>
                  <button
                    onClick={() => {
                      setShowProxyConfirm(false)
                      setProxyDone(false)
                    }}
                    className="mt-4 w-full bg-[#C9A962] text-white py-3 rounded-2xl font-medium text-sm"
                  >
                    完成
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">为</span>
                      <span className="font-medium text-gray-800">{proxyMemorial}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">日期</span>
                      <span className="font-medium text-gray-800">
                        {proxyDateType === 'qingming'
                          ? '清明节 4月5日'
                          : proxyDateType === 'chongyang'
                          ? '重阳节 10月2日'
                          : proxyCustomDate}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">墓地</span>
                      <span className="font-medium text-gray-800 text-right max-w-[60%]">
                        {proxyCemetery}
                      </span>
                    </div>
                    {proxySupplies.size > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">供品</span>
                        <span className="font-medium text-gray-800">
                          {PROXY_SUPPLY_ITEMS.filter((s) => proxySupplies.has(s.id))
                            .map((s) => s.label)
                            .join('、')}
                        </span>
                      </div>
                    )}
                    {proxyAddons.size > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">附加</span>
                        <span className="font-medium text-gray-800">
                          {PROXY_ADDON_ITEMS.filter((a) => proxyAddons.has(a.id))
                            .map((a) => a.label)
                            .join('、')}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm pt-3 border-t border-gray-200">
                      <span className="text-gray-500">代祭师上门</span>
                      <span className="text-gray-800">¥{PROXY_BASE_PRICE}</span>
                    </div>
                    {PROXY_SUPPLY_ITEMS.filter((s) => proxySupplies.has(s.id)).map((s) => (
                      <div key={s.id} className="flex justify-between text-sm">
                        <span className="text-gray-500">{s.label}</span>
                        <span className="text-gray-800">¥{s.price}</span>
                      </div>
                    ))}
                    {PROXY_ADDON_ITEMS.filter((a) => proxyAddons.has(a.id)).map((a) => (
                      <div key={a.id} className="flex justify-between text-sm">
                        <span className="text-gray-500">{a.label}</span>
                        <span className="text-gray-800">¥{a.price}</span>
                      </div>
                    ))}
                    <div className="flex justify-between font-bold text-base pt-3 border-t border-gray-200">
                      <span className="text-gray-700">合计</span>
                      <span className="text-[#C9A962]">¥{proxyTotal}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setProxyDone(true)}
                    className="w-full bg-[#C9A962] text-white py-3 rounded-2xl font-medium text-sm"
                  >
                    确认并支付
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

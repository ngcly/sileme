import { useNavigation, useService, useAR, useExplore } from '@/contexts'
import { ChevronRight, Check, Image, MapPin, Music, Users } from 'lucide-react'

export default function ServiceCustomPage() {
  const { setCurrentPage, activeTab, setActiveTab } = useNavigation()
  const { selectedDisposal, setSelectedDisposal, additionalServices, toggleService } = useService()
  const { setArOriginTab, setArPurpose, setShowARView } = useAR()
  const { installmentPlan, setInstallmentPlan } = useExplore()

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('home')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-medium">定制您的告别仪式</h1>
        </div>
      </div>

      <div className="p-5">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-4">遗体处理方式</h3>
          <div className="flex gap-3">
            {['火化', '土葬', '生态葬'].map(item => (
              <button
                key={item}
                onClick={() => setSelectedDisposal(item)}
                className={`flex-1 py-3 rounded-xl font-medium transition-all ${
                  selectedDisposal === item 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-5 pt-0">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-4">增值服务</h3>
          <div className="space-y-3">
            <div
              onClick={() => { setArOriginTab(activeTab); setActiveTab('soul'); setCurrentPage('soul'); setArPurpose('select'); setShowARView(true); }}
              className="flex items-center justify-between p-4 rounded-xl border-2 border-gray-100 active:scale-95 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#2E4E7E]" />
                <div>
                  <div className="text-sm font-medium">AR选墓</div>
                  <div className="text-xs text-gray-400">扫描实景叠加虚拟墓碑，沉浸选墓</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
            <div
              onClick={() => toggleService('music')}
              className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                additionalServices.includes('music') ? 'border-[#2E4E7E] bg-blue-50' : 'border-gray-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <Music className="w-5 h-5 text-[#2E4E7E]" />
                <div>
                  <div className="text-sm font-medium">哀乐选择</div>
                  <div className="text-xs text-gray-400">传统哀乐 / 定制音乐</div>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                additionalServices.includes('music') ? 'bg-[#2E4E7E] border-[#2E4E7E]' : 'border-gray-300'
              }`}>
                {additionalServices.includes('music') && <Check className="w-3 h-3 text-white" />}
              </div>
            </div>

            <div 
              onClick={() => toggleService('ritual')}
              className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                additionalServices.includes('ritual') ? 'border-[#2E4E7E] bg-blue-50' : 'border-gray-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-[#2E4E7E]" />
                <div>
                  <div className="text-sm font-medium">法事类型</div>
                  <div className="text-xs text-gray-400">佛教 / 道教 / 基督教</div>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                additionalServices.includes('ritual') ? 'bg-[#2E4E7E] border-[#2E4E7E]' : 'border-gray-300'
              }`}>
                {additionalServices.includes('ritual') && <Check className="w-3 h-3 text-white" />}
              </div>
            </div>

            <div 
              onClick={() => toggleService('scene')}
              className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                additionalServices.includes('scene') ? 'border-[#2E4E7E] bg-blue-50' : 'border-gray-100'
              }`}
            >
              <div className="flex items-center gap-3">
                <Image className="w-5 h-5 text-[#2E4E7E]" />
                <div>
                  <div className="text-sm font-medium">场景布置</div>
                  <div className="text-xs text-gray-400">3D预览 / 个性化定制</div>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                additionalServices.includes('scene') ? 'bg-[#2E4E7E] border-[#2E4E7E]' : 'border-gray-300'
              }`}>
                {additionalServices.includes('scene') && <Check className="w-3 h-3 text-white" />}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100">
        {/* 升天宝分期付款 */}
        <div className="px-5 pt-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium text-[#C9A962]">✨ 升天宝·分期付款</span>
            <span className="text-[10px] text-gray-400">最高 12 期免息</span>
          </div>
          <div className="flex gap-2">
            {([null, 3, 6, 12] as const).map(plan => (
              <button
                key={String(plan)}
                onClick={() => setInstallmentPlan(plan)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  installmentPlan === plan
                    ? 'bg-[#C9A962] border-[#C9A962] text-white'
                    : 'bg-gray-50 border-gray-200 text-gray-600'
                }`}
              >
                {plan === null ? '一次付清' : `${plan}期免息`}
              </button>
            ))}
          </div>
          {installmentPlan && (
            <p className="text-[10px] text-gray-400 mt-1">
              每期约 ¥{Math.round(9800 / installmentPlan).toLocaleString()} · 到期自动扣款
            </p>
          )}
        </div>
        <div className="p-5 pt-3">
          <button className="w-full py-4 bg-[#2E4E7E] text-white rounded-2xl font-medium">
            生成预算与协议
          </button>
        </div>
      </div>
    </div>
  
  )
}

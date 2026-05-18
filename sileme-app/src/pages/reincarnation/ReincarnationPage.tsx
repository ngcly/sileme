import { useNavigation } from '@/contexts'
import { ChevronRight } from 'lucide-react'

export default function ReincarnationPage() {
  const { setCurrentPage } = useNavigation()
const report = { animal: '挪威森林猫', prob: 73, country: '🇳🇴 挪威', era: '现代', trait: '独立、慵懒、擅长伪装深沉', lifespan: '15年', highlight: '将在奥斯陆某咖啡馆度过大半生，偶尔被游客拍照上传社媒' }
    return (
      <div className="bg-gradient-to-b from-gray-900 to-amber-950 min-h-screen pb-20">
        <div className="pt-12 pb-6 px-5">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('soul')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">转生模拟器</h1>
          </div>
          <p className="text-white/50 text-sm mt-2">基于社交数据的AI投胎报告</p>
        </div>

        {/* 投胎报告卡 */}
        <div className="mx-5 bg-gradient-to-br from-amber-900/60 to-gray-900 rounded-3xl p-6 border border-amber-500/20">
          <div className="text-center mb-5">
            <div className="text-7xl mb-3">🐱</div>
            <div className="text-2xl font-bold text-amber-300">下一世：{report.animal}</div>
            <div className="mt-2 inline-flex items-center gap-2 bg-amber-500/20 rounded-full px-4 py-1.5">
              <div className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="text-amber-300 text-sm font-medium">概率 {report.prob}%</span>
            </div>
          </div>
          <div className="space-y-2">
            {[
              { label: '转生地点', value: report.country },
              { label: '所处年代', value: report.era },
              { label: '核心性格', value: report.trait },
              { label: '预期寿命', value: report.lifespan },
            ].map(row => (
              <div key={row.label} className="flex justify-between py-2 border-b border-white/5">
                <span className="text-white/40 text-sm">{row.label}</span>
                <span className="text-white/80 text-sm">{row.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 bg-black/30 rounded-xl p-3">
            <p className="text-white/60 text-xs leading-relaxed">💫 {report.highlight}</p>
          </div>
        </div>

        {/* 影响因素 */}
        <div className="mx-5 mt-4 bg-white/10 rounded-2xl p-4 border border-white/10">
          <div className="text-white/70 text-sm font-medium mb-3">影响转生结果的因素</div>
          <div className="space-y-2">
            {[
              { label: '社交活跃度', value: 82, color: 'bg-pink-500' },
              { label: '利他行为指数', value: 65, color: 'bg-blue-500' },
              { label: '创造力', value: 91, color: 'bg-purple-500' },
              { label: '执念指数', value: 44, color: 'bg-amber-500' },
            ].map(f => (
              <div key={f.label}>
                <div className="flex justify-between text-xs text-white/50 mb-1">
                  <span>{f.label}</span><span>{f.value}%</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className={`h-full ${f.color} rounded-full`} style={{ width: `${f.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-5 mt-5">
          <button className="w-full py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-2xl font-medium active:scale-95 transition-transform">
            重新测算转生命运
          </button>
        </div>
      </div>
    )
}

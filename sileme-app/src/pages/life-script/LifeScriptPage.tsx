import { useNavigation } from '@/contexts'
import { ChevronRight, Edit3, MapPin, Smartphone } from 'lucide-react'

export default function LifeScriptPage() {
  const { setCurrentPage } = useNavigation()
const scripts = [
      { id: '1', author: '李明远', title: '唐朝诗人李白转世', era: '唐朝', coord: '陕西·西安', unlocks: 234, preview: '身为诗仙转世，游历山河，醉卧长安…' },
      { id: '2', author: '张晓雨', title: '宋代女词人', era: '宋朝', coord: '浙江·杭州', unlocks: 187, preview: '临安烟雨，执笔绘下那片江南…' },
      { id: '3', author: '王浩然', title: '明代航海家郑和随行', era: '明朝', coord: '福建·泉州', unlocks: 312, preview: '七下西洋，见过比大明更大的世界…' },
    ]
    return (
      <div className="bg-gradient-to-b from-gray-900 to-indigo-950 min-h-screen pb-20">
        <div className="pt-12 pb-6 px-5">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('soul')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">人生剧本工坊</h1>
          </div>
          <p className="text-white/50 text-sm mt-2">创作第二人生 · AR地理坐标解密</p>
        </div>

        <div className="mx-5">
          <button className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-sky-600 text-white rounded-2xl font-medium text-sm active:scale-95 transition-transform flex items-center justify-center gap-2 mb-5">
            <Edit3 className="w-4 h-4" /> 创作我的第二人生
          </button>

          <div className="text-white/70 text-sm font-medium mb-3">热门剧本</div>
          <div className="space-y-3">
            {scripts.map(s => (
              <div key={s.id} className="bg-white/10 rounded-2xl p-4 border border-white/5 cursor-pointer active:scale-95 transition-transform">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="text-white font-medium text-sm">{s.title}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] bg-indigo-500/30 text-indigo-300 px-2 py-0.5 rounded-full">{s.era}</span>
                      <span className="text-[10px] text-white/40 flex items-center gap-0.5"><MapPin className="w-3 h-3" />{s.coord}</span>
                    </div>
                    <p className="text-white/50 text-xs mt-2 line-clamp-2">{s.preview}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                  <span className="text-white/30 text-xs">by {s.author}</span>
                  <div className="flex items-center gap-1 text-sky-400 text-xs">
                    <Smartphone className="w-3 h-3" />
                    <span>{s.unlocks} 次AR解密</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
}

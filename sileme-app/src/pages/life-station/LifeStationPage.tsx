import { useState } from 'react'
import { useAppContext } from '@/hooks/useAppContext'
import { ChevronRight, Heart, Smile, Phone } from 'lucide-react'

const MOODS = [
  { emoji: '😔', label: '悲伤' },
  { emoji: '😰', label: '焦虑' },
  { emoji: '😶', label: '麻木' },
  { emoji: '😤', label: '愤怒' },
  { emoji: '🙂', label: '平静' },
]

const MOOD_TIPS: Record<string, string> = {
  悲伤: '悲伤是爱的另一种形式。心理援助能帮你走过这段时光。',
  焦虑: '面对未知感到焦虑很正常。生命教育帮你找到内心的笃定。',
  麻木: '麻木也是哀伤的一部分，给自己一点时间，也可以寻求专业陪伴。',
  愤怒: '愤怒背后往往是深深的爱。专业辅导能帮你疏导这份情绪。',
  平静: '平静是一种力量。生命教育能让你更从容地理解生死。',
}

const HOTLINES = [
  { name: '北京心理危机研究与干预中心', number: '010-82951332' },
  { name: '全国心理援助热线', number: '400-161-9995' },
  { name: '希望24热线', number: '400-821-1215' },
]

export default function LifeStationPage() {
  const { setCurrentPage } = useAppContext()
  const [mood, setMood] = useState<string | null>(null)

  return (
    <div className="bg-gray-50 min-h-screen pb-20">

      {/* Header + 情绪打卡 */}
      <div className="bg-gradient-to-b from-rose-700 to-rose-500 pt-12 pb-6 px-5">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={() => setCurrentPage('home')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-xl">生命驿站</h1>
        </div>
        <p className="text-white/70 text-sm mb-5">你不是一个人在面对</p>

        <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4">
          <p className="text-white/90 text-sm font-medium mb-3">今天，你还好吗？</p>
          <div className="flex justify-between">
            {MOODS.map(m => (
              <button
                key={m.label}
                onClick={() => setMood(mood === m.label ? null : m.label)}
                className={`flex flex-col items-center gap-1 px-2 py-1.5 rounded-xl transition-all ${mood === m.label ? 'bg-white/25' : ''}`}
              >
                <span className="text-2xl">{m.emoji}</span>
                <span className={`text-xs ${mood === m.label ? 'text-white font-medium' : 'text-white/60'}`}>{m.label}</span>
              </button>
            ))}
          </div>
          {mood && (
            <p className="text-white/85 text-xs mt-3 pt-3 border-t border-white/20 leading-relaxed">
              {MOOD_TIPS[mood]}
            </p>
          )}
        </div>
      </div>

      <div className="p-5 space-y-4">

        {/* 心理援助 */}
        <div
          onClick={() => setCurrentPage('counsel')}
          className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer active:scale-98 transition-transform"
        >
          <div className="bg-gradient-to-r from-rose-500 to-rose-400 px-5 pt-5 pb-10">
            <Heart className="w-7 h-7 text-white mb-2" />
            <h3 className="text-white font-bold text-lg">心理援助</h3>
            <p className="text-white/80 text-sm mt-1">专业哀伤辅导，情绪陪伴与悲伤疏导</p>
          </div>
          <div className="-mt-5 mx-4 mb-4 bg-white rounded-xl shadow-sm px-4 py-3 flex items-center justify-between">
            <div className="flex gap-2">
              <span className="text-xs bg-rose-50 text-rose-500 px-2 py-1 rounded-full">在线咨询</span>
              <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full">专业认证</span>
              <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full">匿名保密</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
          </div>
        </div>

        {/* 生命教育 */}
        <div
          onClick={() => setCurrentPage('life-edu')}
          className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer active:scale-98 transition-transform"
        >
          <div className="bg-gradient-to-r from-amber-500 to-amber-400 px-5 pt-5 pb-10">
            <Smile className="w-7 h-7 text-white mb-2" />
            <h3 className="text-white font-bold text-lg">生命教育</h3>
            <p className="text-white/80 text-sm mt-1">正视生死，理解告别，更好地活着</p>
          </div>
          <div className="-mt-5 mx-4 mb-4 bg-white rounded-xl shadow-sm px-4 py-3 flex items-center justify-between">
            <div className="flex gap-2">
              <span className="text-xs bg-amber-50 text-amber-500 px-2 py-1 rounded-full">6大主题</span>
              <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full">图文课程</span>
              <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full">免费阅读</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
          </div>
        </div>

        {/* 紧急援助热线 */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 bg-[#2E4E7E]/10 rounded-lg flex items-center justify-center">
              <Phone className="w-4 h-4 text-[#2E4E7E]" />
            </div>
            <h3 className="font-medium text-gray-800">紧急援助热线</h3>
            <span className="ml-auto text-xs text-gray-400">24小时 · 免费</span>
          </div>
          <div className="space-y-3">
            {HOTLINES.map((h, i) => (
              <div key={i} className="flex items-center justify-between gap-3">
                <p className="text-sm text-gray-600 flex-1">{h.name}</p>
                <a
                  href={`tel:${h.number}`}
                  onClick={e => e.stopPropagation()}
                  className="flex items-center gap-1.5 bg-[#2E4E7E]/8 text-[#2E4E7E] px-3 py-1.5 rounded-full text-xs font-medium flex-shrink-0"
                >
                  <Phone className="w-3 h-3" />{h.number}
                </a>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

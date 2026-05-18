import { useNavigation } from '@/contexts'
import { ChevronRight } from 'lucide-react'

export default function CustomsPage() {
  const { setCurrentPage } = useNavigation()
const regions = [
      { name: '北京', custom: '讲究"三七"烧纸、头七守灵，土葬向火化过渡，注重告别仪式排场。', color: 'bg-red-50 text-red-700 border-red-100' },
      { name: '广东', custom: '潮汕地区保留传统纸扎祭品文化，客家人重视"捡金"迁葬习俗，粤语地区流行海葬。', color: 'bg-orange-50 text-orange-700 border-orange-100' },
      { name: '四川', custom: '川西坝子盛行"坐夜"守灵，道教影响深，纸钱焚烧量大，出殡队伍讲究仪仗规模。', color: 'bg-blue-50 text-blue-700 border-blue-100' },
      { name: '山东', custom: '儒家文化影响下重孝道，丧期穿麻衣戴孝，三年忌期有多项祭祀节点。', color: 'bg-green-50 text-green-700 border-green-100' },
      { name: '西藏', custom: '天葬为藏传佛教传统，视为灵魂升天之路；水葬和火葬因身份地位而异。', color: 'bg-purple-50 text-purple-700 border-purple-100' },
      { name: '新疆', custom: '穆斯林聚居区遵循伊斯兰土葬礼仪，亡者三日内下葬，禁止焚烧纸钱。', color: 'bg-teal-50 text-teal-700 border-teal-100' },
    ]
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setCurrentPage('encyclopedia')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">地域风俗</h1>
          </div>
          <p className="text-white/70 text-sm">中国各地殡葬文化与民间习俗</p>
        </div>
        <div className="p-5 space-y-3">
          {regions.map(r => (
            <div key={r.name} className={`rounded-2xl p-4 border ${r.color}`}>
              <div className="font-medium text-base mb-1">{r.name}</div>
              <p className="text-sm leading-relaxed opacity-90">{r.custom}</p>
            </div>
          ))}
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="font-medium text-gray-800 mb-2">通用禁忌</h3>
            <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
              <li>忌在丧期举办喜事</li>
              <li>白事期间忌穿红色</li>
              <li>守灵期间不可熄灯</li>
              <li>头七前避免过多迁动遗体</li>
            </ul>
          </div>
        </div>
      </div>
    )
}

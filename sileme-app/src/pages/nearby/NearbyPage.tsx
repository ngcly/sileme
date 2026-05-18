import { useNavigation, useExplore } from '@/contexts'
import { ChevronRight, MapPin, Navigation, Star } from 'lucide-react'

export default function NearbyPage() {
  const { setCurrentPage } = useNavigation()
  const {
    nearbyFilter, setNearbyFilter, filteredNearby,
    nearbyMapView, setNearbyMapView, nearbyMapCategory, setNearbyMapCategory,
    nearbyMapSelected, setNearbyMapSelected, nearbyReviewInput, setNearbyReviewInput,
    nearbyReviews, setNearbyReviews,
  } = useExplore()

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('encyclopedia')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-xl">周边服务</h1>
        </div>
        <p className="text-white/70 text-sm mt-1">附近殡葬服务机构一览</p>
      </div>

      {/* 地图占位 */}
      <div className="mx-5 mt-4 bg-white rounded-2xl shadow-sm overflow-hidden h-44 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
          {/* 简易地图网格 */}
          <svg width="100%" height="100%" className="opacity-20">
            {[0,1,2,3,4,5,6,7].map(i => (
              <line key={`h${i}`} x1="0" y1={`${i*14}%`} x2="100%" y2={`${i*14}%`} stroke="#666" strokeWidth="0.5" />
            ))}
            {[0,1,2,3,4,5,6,7,8,9,10].map(i => (
              <line key={`v${i}`} x1={`${i*10}%`} y1="0" x2={`${i*10}%`} y2="100%" stroke="#666" strokeWidth="0.5" />
            ))}
          </svg>
          <div className="absolute flex flex-col items-center gap-1">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            <div className="w-2 h-2 bg-blue-500 rounded-full absolute top-8 left-12" />
            <div className="w-2 h-2 bg-blue-500 rounded-full absolute top-4 right-10" />
            <div className="w-2 h-2 bg-green-500 rounded-full absolute bottom-4 left-6" />
            <MapPin className="w-5 h-5 text-red-500" />
            <span className="text-xs text-gray-500 bg-white/80 px-2 py-0.5 rounded-full">您的位置</span>
          </div>
        </div>
        <div className="absolute top-3 right-3 bg-white rounded-xl px-3 py-1.5 shadow text-xs text-gray-500 flex items-center gap-1">
          <Navigation className="w-3 h-3" />
          北京市朝阳区
        </div>
      </div>

      {/* 分类筛选 */}
      <div className="px-5 mt-4 flex gap-2 overflow-x-auto pb-1">
        {['全部', '殡仪馆', '公墓', '殡葬用品', '花店'].map(cat => (
          <button
            key={cat}
            onClick={() => setNearbyFilter(cat)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm transition-all ${nearbyFilter === cat ? 'bg-[#2E4E7E] text-white' : 'bg-white text-gray-600 shadow-sm'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 服务列表 */}
      <div className="px-5 mt-4 space-y-3">
        {filteredNearby.map(svc => (
          <div key={svc.id} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-start gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${
                svc.type === '殡仪馆' ? 'bg-blue-50' :
                svc.type === '公墓' ? 'bg-green-50' :
                svc.type === '花店' ? 'bg-pink-50' : 'bg-orange-50'
              }`}>
                {svc.type === '殡仪馆' ? '🏛️' : svc.type === '公墓' ? '⛪' : svc.type === '花店' ? '💐' : '🧧'}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-800 truncate">{svc.name}</span>
                  <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full flex-shrink-0">{svc.type}</span>
                </div>
                <div className="flex items-center gap-3 mt-1.5">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span className="text-xs text-gray-500">{svc.rating}</span>
                  </div>
                  <span className="text-xs text-gray-400">📍 {svc.distance}</span>
                  <span className="text-xs text-gray-400">🕐 {svc.hours}</span>
                </div>
                <div className="text-xs text-gray-400 mt-1">📞 {svc.phone}</div>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <button className="flex-1 py-2 bg-[#2E4E7E]/10 text-[#2E4E7E] rounded-xl text-sm">导航前往</button>
              <button className="flex-1 py-2 bg-gray-100 text-gray-600 rounded-xl text-sm">拨打电话</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

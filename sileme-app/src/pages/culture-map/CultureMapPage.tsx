import { PageHeader } from '@/components/layout/PageHeader'
import { regionsData } from '@/mock/culture'
import Spring from '@/pages/customs/Spring'
import { usePlay, balance, record, transact } from '@/services/playRepository'
import { useNavigation } from '@/contexts'
import { Award, BookOpen, ChevronRight } from 'lucide-react'

export default function CultureMapPage() {
  const { goBack, setCurrentPage,leaf,showLeaf } = useNavigation()
  const [cultureMapRegion,cultureMapProvince]=leaf.split('/')
  const setCultureMapRegion=(id:string|null)=>id?showLeaf(id):goBack()
  const setCultureMapProvince=(name:string|null)=>name?showLeaf(cultureMapRegion+'/'+name):goBack()
  const book=usePlay()
  const merit=balance(book)
  const cultureUnlocked=Object.keys(book.ledger).filter(k=>k.startsWith('map:')).map(k=>k.slice(4))
    const selectedRegionData = regionsData.find(r => r.id === cultureMapRegion)
    const selectedProvinceData = selectedRegionData?.provinces.find(p => p.name === cultureMapProvince)

    // ── 省份详情层 ──────────────────────────────────────────
    if (cultureMapProvince && selectedProvinceData) {
      const hasSpecial = 'special' in selectedProvinceData && selectedProvinceData.special
      const isUnlocked = hasSpecial && cultureUnlocked.includes((selectedProvinceData as typeof selectedProvinceData & { special?: { id: string } }).special!.id)
      const sp = hasSpecial ? (selectedProvinceData as typeof selectedProvinceData & { special: { id: string; name: string; requiredPts: number; content: string } }).special : null

      return (
        <div className="bg-surface min-h-screen pb-20">
          <div className="bg-brand pt-6 pb-5 px-5">
            <div className="flex items-center gap-3 mb-1">
              <button onClick={() => setCultureMapProvince(null)} aria-label="返回" className="text-white">
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <span className="text-white/70 text-sm">{selectedRegionData!.name}</span>
              <span className="text-white/40 text-sm">/</span>
              <h1 className="text-white font-bold text-lg">{cultureMapProvince}</h1>
            </div>
          </div>
          <div className="p-5 space-y-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="font-medium text-gray-800 mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-brand" />
                民俗演绎 · 故事未经核实
              </h3>
              <p className="text-sm text-gray-600 leading-7">{selectedProvinceData.custom}</p>
            </div>

            {sp && (
              <div className={`rounded-2xl overflow-hidden border-2 ${isUnlocked ? 'border-amber-300' : 'border-dashed border-gray-300'}`}>
                {isUnlocked ? (
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-lg">🔓</span>
                      <h3 className="font-bold text-amber-700">{sp.name}</h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-7 whitespace-pre-line">{sp.content}</p>
                  </div>
                ) : (
                  <div className="bg-gray-900/5 p-5 text-center">
                    <div className="text-3xl mb-2">🔒</div>
                    <h3 className="font-bold text-gray-700 mb-1">{sp.name}</h3>
                    <p className="text-xs text-gray-400 mb-4">此内容涉及敏感民俗文化，需消耗虚拟功德解锁</p>
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-3 ${merit >= sp.requiredPts ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-400'}`}>
                      <Award className="w-4 h-4" />
                      需要 {sp.requiredPts} 虚拟功德（当前 {merit} 分）
                    </div>
                    <button
                      disabled={merit < sp.requiredPts}
                      onClick={() => {
                        void transact(b=>record(b,'map:'+sp.id,'民俗地图 · 解锁插页',-sp.requiredPts)).catch(err=>window.alert(String(err)))
                      }}
                      className={`w-full py-3 rounded-xl font-medium text-sm ${merit >= sp.requiredPts ? 'bg-amber-500 text-white active:scale-95 transition-transform' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                    >
                      {merit >= sp.requiredPts ? '消耗虚拟功德·立即解锁' : '虚拟功德不足，去赚取'}
                    </button>
                    {merit < sp.requiredPts && (
                      <button onClick={() => setCurrentPage('points')} className="mt-2 text-xs text-brand underline">
                        前往阴间档案
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}


          </div>
        </div>
      )
    }

    // ── 大区层 ──────────────────────────────────────────────
    if (cultureMapRegion && selectedRegionData) {
      return (
        <div className="bg-surface min-h-screen pb-20">
          <div className="bg-brand pt-6 pb-5 px-5">
            <div className="flex items-center gap-3 mb-1">
              <button onClick={() => setCultureMapRegion(null)} aria-label="返回" className="text-white">
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>

              <h1 className="text-white font-bold text-xl">{selectedRegionData.name}</h1>
            </div>
            <p className="text-white/70 text-sm">{selectedRegionData.desc}</p>
          </div>
          <div className="p-5 space-y-3">
            {selectedRegionData.provinces.map(prov => {
              const hasSpecial = 'special' in prov
              const unlocked = hasSpecial && prov.special && cultureUnlocked.includes(prov.special.id)
              return (
                <div
                  key={prov.name}
                  onClick={() => setCultureMapProvince(prov.name)}
                  className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3 cursor-pointer active:bg-gray-50"
                >
                  <div className={`w-10 h-10 rounded-xl ${selectedRegionData.bg} flex items-center justify-center`}>
                    <span className={`text-sm font-bold text-brand`}>{prov.name[0]}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-800">{prov.name}</span>
                      {hasSpecial && (
                        <span className="text-[10px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                          {unlocked?'已解锁':'虚拟功德解锁'}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{prov.custom}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-300 shrink-0" />
                </div>
              )
            })}
          </div>
        </div>
      )
    }

    // ── 全国地图层 ───────────────────────────────────────────
    return (
      <div className="bg-surface min-h-screen pb-20">
        <PageHeader title="文化地图" onBack={goBack}
          subtitle="真假混编，请勿当作办事依据 · 部分内容需虚拟功德解锁"/>
        <div className="mx-5"><Spring/></div>
        <div className="relative mx-5 mt-4 ink-atlas overflow-hidden border border-brand/10" style={{ height: 280 }}>
          {/* 背景网格 */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle, var(--brand-primary) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }} />
          <div className="relative w-full h-full">
            {/* 海洋背景提示 */}
            <span className="absolute bottom-3 right-3 text-[10px] text-brand/30 font-medium">太平洋</span>
            <span className="absolute bottom-12 left-3 text-[10px] text-brand/30 font-medium">印度洋</span>
            {regionsData.map(r => (
              <button
                key={r.id}
                onClick={() => setCultureMapRegion(r.id)}
                style={{ position: 'absolute', left: r.mapPos.left, top: r.mapPos.top }}
                className="bg-brand rounded px-2 py-1"
              >
                <div className="flex items-center gap-1">

                  <span className="text-white text-xs font-bold whitespace-nowrap">{r.name}</span>
                </div>
                <div className="text-white/60 text-[9px] mt-0.5">{r.provinces.length} 省市</div>
              </button>
            ))}
          </div>
        </div>

        {/* 大区卡片列表 */}
        <div className="px-5 mt-4 space-y-2">
          <p className="text-xs text-gray-400 mb-2">全部大区 — 点击任意区域开始探索</p>
          <div className="grid grid-cols-2 gap-2">
            {regionsData.map(r => {
              const lockedCount = r.provinces.filter(p => 'special' in p).length
              return (
                <div
                  key={r.id}
                  onClick={() => setCultureMapRegion(r.id)}
                  className="border-b border-brand/20 p-3 cursor-pointer"
                >
                  <div className="flex items-center gap-2 mb-1">

                    <span className={`font-bold text-sm text-brand`}>{r.name}</span>
                  </div>
                  <p className={`text-xs text-brand opacity-70 leading-tight`}>{r.desc}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] text-gray-400">{r.provinces.length} 省市</span>
                    {lockedCount > 0 && (
                      <span className="text-[10px] bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded-full">
                        {lockedCount} 神秘内容
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
}

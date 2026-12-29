import { useNavigation, useAR, useSoul, useProfile } from '@/contexts'
import { PageHeader } from '@/components/layout/PageHeader'
import { SectionHeading, StampBadge } from '@/components/ui/EditorialPrimitives'
import { getCopy } from '@/lib/copy'
import { cemeteryPlots, PLOT_TYPE_META } from '@/mock/cemetery'
import {
  Check,
  ChevronRight,
  GitBranch,
  Heart,
  HeartHandshake,
  Hourglass,
  MapPin,
  ScrollText,
  Search,
  Sparkles,
  Sprout,
  Tv,
  Video,
  X,
  Zap,
} from 'lucide-react'

export default function SoulPage() {
  const { activeTab, setActiveTab, currentPage, setCurrentPage, prevPage, setPrevPage } = useNavigation()
  const { seriousMode } = useProfile()
  const copy = getCopy(seriousMode)
  const { showARView, setShowARView, arScanning, arScanDone, arSelectedPlotId, setArSelectedPlotId, arViewMode, setArViewMode, arPlotFilter, setArPlotFilter, favoritePlotIds, arActionMode, setArActionMode, arBookingDate, setArBookingDate, arBookingTime, setArBookingTime, arDoneType, setArDoneType, arPurpose, setArPurpose, arOriginTab, setArOriginTab, arSweepMemorialId, setArSweepMemorialId, arSweepActions, setArSweepActions, arSweepMessage, setArSweepMessage, arSweepShowMsg, setArSweepShowMsg, arSweepFeedback, setArSweepFeedback, arSweepStage, setArSweepStage, arSweepScanning, setArSweepScanning, arSweepOfferings, setArSweepOfferings, arSweepAiPrayer, setArSweepAiPrayer, arSweepAiPrayerLoading, setArSweepAiPrayerLoading, arSweepFamilyShared, setArSweepFamilyShared, handleArStartScan, handleArExit, handleArSweepAction, handleArSweepAiPrayer, handleToggleFavoritePlot, getBookingDates } = useAR()
  const { memorials, memorialInviteId, setMemorialInviteId, matchState, setMatchState, handleSoulMatch, treePoints, setTreePoints, waterCooldown, handleWaterTree, getTreeStage, familyMembers, setFamilyMembers, aiGenerating, showAddMember, setShowAddMember, newMemberName, setNewMemberName, newMemberRelation, setNewMemberRelation, handleAiGenerate, handleAddFamilyMember, barrageInput, setBarrageInput, barrageMessages, candleCount, setCandleCount, flowerCount, setFlowerCount, handleSendBarrage } = useSoul()

  return (
    <div className="bg-surface min-h-screen pb-24">
      {showARView ? (
        <div className="fixed inset-0 z-50 bg-immersive flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-4 pt-12 pb-3 bg-immersive/90 backdrop-blur-sm flex-shrink-0">
            <button
              onClick={arPurpose === 'sweep' && arSweepMemorialId
                ? () => { setArSweepMemorialId(null); setArSweepStage('ar-scan'); setArSweepScanning(false); setArSweepOfferings([]); setArSweepAiPrayer('') }
                : handleArExit}
              className="text-white flex items-center gap-1"
            >
              <ChevronRight className="w-5 h-5 rotate-180" />
              <span className="text-sm">{arPurpose === 'sweep' && arSweepMemorialId ? '返回' : '退出'}</span>
            </button>
            <h1 className="text-white font-medium">
              {arPurpose === 'sweep'
                ? (arSweepMemorialId ? 'AR扫墓' : '选择纪念馆')
                : (arViewMode === 'ar' ? 'AR选墓' : '墓地列表')}
            </h1>
            {arPurpose === 'select' ? (
              <button
                onClick={() => { setArViewMode(arViewMode === 'ar' ? 'list' : 'ar'); setArSelectedPlotId(null) }}
                className="text-accent text-sm"
              >
                {arViewMode === 'ar' ? '列表模式' : 'AR模式'}
              </button>
            ) : <div className="w-16" />}
          </div>

          {arPurpose === 'sweep' ? (
            /* ===== AR扫墓 ===== */
            arSweepMemorialId ? (() => {
              const m = memorials.find(x => x.id === arSweepMemorialId)
              if (!m) return null
              const totalActions = arSweepActions.incense + arSweepActions.flower + arSweepActions.bow
              return (
                <div className="flex-1 relative overflow-hidden">
                  <div
                    className="absolute inset-0 bg-immersive"
                    style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(201,169,98,0.04) 3px, rgba(201,169,98,0.04) 4px)' }}
                  />
                  {/* Deceased info */}
                  <div className="absolute top-3 left-3 right-3 z-10">
                    <div className="bg-black/60 backdrop-blur-sm rounded-2xl p-3 flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-2xl flex-shrink-0">{m.avatar}</div>
                      <div className="flex-1">
                        <div className="text-white font-medium">{m.name}</div>
                        <div className="text-white/50 text-xs">{m.birthDate} — {m.deathDate}</div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-accent text-sm">❤️ {m.visits + totalActions}</div>
                        <div className="text-white/30 text-xs">祭扫次数</div>
                      </div>
                    </div>
                  </div>
                  {/* Tombstone visual */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-8xl mb-3" style={{ filter: 'drop-shadow(0 0 24px rgba(201,169,98,0.5))' }}>🪦</div>
                    <div className="text-accent/80 font-medium text-lg">{m.name}</div>
                    <div className="text-white/30 text-sm mt-1">{m.birthDate} — {m.deathDate}</div>
                    {arSweepFeedback ? (
                      <div className="mt-4 px-4 py-2 bg-white/10 rounded-full text-white font-medium">{arSweepFeedback}</div>
                    ) : totalActions > 0 ? (
                      <div className="mt-4 flex gap-3">
                        {arSweepActions.incense > 0 && <span className="text-white/50 text-sm">🕯️ ×{arSweepActions.incense}</span>}
                        {arSweepActions.flower > 0 && <span className="text-white/50 text-sm">💐 ×{arSweepActions.flower}</span>}
                        {arSweepActions.bow > 0 && <span className="text-white/50 text-sm">🙏 ×{arSweepActions.bow}</span>}
                      </div>
                    ) : <p className="text-white/30 text-sm mt-4">点击下方按钮进行祭扫</p>}
                  </div>
                  {/* Message input */}
                  {arSweepShowMsg && (
                    <div className="absolute bottom-24 left-4 right-4 z-10">
                      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 flex gap-2 items-center">
                        <input
                          value={arSweepMessage}
                          onChange={e => setArSweepMessage(e.target.value)}
                          placeholder="写下您想说的话..."
                          className="flex-1 bg-transparent text-white text-sm placeholder-white/40 outline-none"
                        />
                        <button
                          onClick={() => {
                            setArSweepShowMsg(false)
                            setArSweepMessage('')
                            setArSweepFeedback('✉️ 留言已送达')
                            setTimeout(() => setArSweepFeedback(''), 2000)
                          }}
                          className="text-accent text-sm font-medium flex-shrink-0"
                        >发送</button>
                      </div>
                    </div>
                  )}
                  {/* Action bar */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-around bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                    <button onClick={() => handleArSweepAction('incense')} className="flex flex-col items-center gap-1">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl">🕯️</div>
                      <span className="text-xs text-white">上香</span>
                    </button>
                    <button onClick={() => handleArSweepAction('flower')} className="flex flex-col items-center gap-1">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl">💐</div>
                      <span className="text-xs text-white">献花</span>
                    </button>
                    <button onClick={() => handleArSweepAction('bow')} className="flex flex-col items-center gap-1">
                      <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl">🙏</div>
                      <span className="text-xs text-white">鞠躬</span>
                    </button>
                    <button onClick={() => setArSweepShowMsg(!arSweepShowMsg)} className="flex flex-col items-center gap-1">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${arSweepShowMsg ? 'bg-accent/30' : 'bg-white/20'}`}>✉️</div>
                      <span className="text-xs text-white">留言</span>
                    </button>
                  </div>
                </div>
              )
            })() : (
              /* Memorial picker */
              <div className="flex-1 overflow-y-auto bg-gray-900 px-4 py-4">
                <p className="text-white/60 text-sm mb-4">选择要扫墓的纪念馆</p>
                {memorials.length === 0 ? (
                  <div className="text-center py-16">
                    <div className="text-4xl mb-3">🪦</div>
                    <p className="text-white/40 text-sm">暂无纪念馆，请先添加</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {memorials.map(m => (
                      <div
                        key={m.id}
                        onClick={() => { setArSweepMemorialId(m.id); setArSweepActions({ incense: 0, flower: 0, bow: 0 }) }}
                        className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-4 cursor-pointer active:scale-95 transition-transform border border-white/5"
                      >
                        <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-2xl flex-shrink-0">{m.avatar}</div>
                        <div className="flex-1">
                          <div className="text-white font-medium">{m.name}</div>
                          <div className="text-white/50 text-xs mt-0.5">{m.birthDate} — {m.deathDate}</div>
                          <div className="text-accent/70 text-xs mt-1">❤️ {m.visits} 次祭扫</div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-white/30 flex-shrink-0" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          ) : (
            /* ===== AR选墓 ===== */
            <>
              {arViewMode === 'ar' ? (
            /* AR Camera View */
            <div className="flex-1 relative overflow-hidden">
              {/* Simulated camera with scan-line texture */}
              <div
                className="absolute inset-0 bg-immersive"
                style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,255,100,0.03) 3px, rgba(0,255,100,0.03) 4px)' }}
              />
              {/* Crosshair corners */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-green-400/50 pointer-events-none" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-green-400/50 pointer-events-none" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-green-400/50 pointer-events-none" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-green-400/50 pointer-events-none" />

              {/* Initial state */}
              {!arScanDone && !arScanning && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-28 h-28 rounded-full border-2 border-dashed border-accent/60 flex items-center justify-center mb-6">
                    <MapPin className="w-12 h-12 text-accent" />
                  </div>
                  <p className="text-white font-semibold text-xl mb-2">AR墓地选位</p>
                  <p className="text-white/50 text-sm mb-8 text-center px-8">将手机朝向周围，扫描附近可用墓地</p>
                  <button onClick={handleArStartScan} className="px-10 py-3 bg-accent text-white rounded-full font-medium text-base">
                    开始扫描
                  </button>
                </div>
              )}

              {/* Scanning animation */}
              {arScanning && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-48 h-48 relative mb-6">
                    <div className="absolute inset-0 rounded-full border-2 border-green-400/20" />
                    <div className="absolute inset-4 rounded-full border-2 border-green-400/15" />
                    <div className="absolute inset-0 rounded-full border-t-2 border-green-400"
                      style={{ animation: 'spin 1s linear infinite' }} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Search className="w-12 h-12 text-green-400" />
                    </div>
                  </div>
                  <p className="text-green-400 font-medium text-lg">正在扫描周边墓地...</p>
                  <p className="text-white/40 text-sm mt-2">已发现 {cemeteryPlots.filter(p => p.available).length} 处候选位置</p>
                </div>
              )}

              {/* Markers after scan */}
              {arScanDone && (
                <>
                  <div className="absolute top-3 left-3 right-3 z-10">
                    <div className="bg-black/60 backdrop-blur-sm rounded-xl px-3 py-2 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-400" style={{ animation: 'pulse 2s ease-in-out infinite' }} />
                      <span className="text-green-400 text-xs">已识别 {cemeteryPlots.filter(p => p.available).length} 处墓地</span>
                      <span className="text-white/40 text-xs ml-auto">点击标记查看详情</span>
                    </div>
                  </div>
                  {cemeteryPlots.map(plot => {
                    const meta = PLOT_TYPE_META[plot.type]
                    const isSelected = arSelectedPlotId === plot.id
                    return (
                      <button
                        key={plot.id}
                        onClick={() => setArSelectedPlotId(isSelected ? null : plot.id)}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                        style={{ left: `${plot.position.x}%`, top: `${plot.position.y}%` }}
                      >
                        <div
                          className={`rounded-full flex items-center justify-center transition-all duration-200 ${isSelected ? 'w-11 h-11' : 'w-8 h-8'} ${!plot.available ? 'opacity-40' : ''}`}
                          style={{
                            backgroundColor: meta.markerColor,
                            boxShadow: isSelected ? `0 0 0 4px ${meta.markerColor}50` : 'none',
                          }}
                        >
                          <MapPin className={`text-white ${isSelected ? 'w-5 h-5' : 'w-4 h-4'}`} />
                        </div>
                        <div
                          className="mt-1 px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap"
                          style={{ backgroundColor: `${meta.markerColor}30`, color: meta.markerColor }}
                        >
                          {isSelected ? `¥${plot.price.toLocaleString()}` : plot.name.substring(0, 5)}
                        </div>
                        {!plot.available && (
                          <div className="text-gray-400 text-xs mt-0.5">已售</div>
                        )}
                      </button>
                    )
                  })}
                </>
              )}
            </div>
          ) : (
            /* List View */
            <div className="flex-1 overflow-y-auto bg-gray-50">
              <div className="flex gap-2 px-4 py-3 bg-white border-b border-gray-100 overflow-x-auto">
                {[
                  { key: 'all', label: '全部' },
                  { key: 'normal', label: '传统墓' },
                  { key: 'eco', label: '生态葬' },
                  { key: 'art', label: '艺术墓' },
                  { key: 'sea', label: '海葬' },
                ].map(f => (
                  <button
                    key={f.key}
                    onClick={() => setArPlotFilter(f.key)}
                    className={`px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors flex-shrink-0 ${arPlotFilter === f.key ? 'bg-brand text-white' : 'bg-gray-100 text-gray-600'}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <div className="p-4 space-y-3 pb-48">
                {cemeteryPlots
                  .filter(p => arPlotFilter === 'all' || p.type === arPlotFilter)
                  .map(plot => {
                    const meta = PLOT_TYPE_META[plot.type]
                    const isSelected = arSelectedPlotId === plot.id
                    return (
                      <div
                        key={plot.id}
                        onClick={() => setArSelectedPlotId(isSelected ? null : plot.id)}
                        className={`bg-white rounded-2xl p-4 cursor-pointer transition-all ${isSelected ? 'ring-2 ring-brand' : 'shadow-sm'} ${!plot.available ? 'opacity-60' : ''}`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-medium text-gray-800">{plot.name}</h3>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${meta.color}`}>{meta.label}</span>
                            {!plot.available && <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-400">已售</span>}
                          </div>
                          <div className="text-right ml-3 flex-shrink-0">
                            <div className="text-accent font-bold">¥{plot.price.toLocaleString()}</div>
                            <div className="text-gray-400 text-xs">起</div>
                          </div>
                        </div>
                        <p className="text-gray-400 text-xs mb-2">{plot.area} · {plot.orientation}</p>
                        <div className="flex gap-1 flex-wrap">
                          {plot.features.map((f, i) => (
                            <span key={i} className="text-xs px-2 py-0.5 bg-gray-50 text-gray-500 rounded">{f}</span>
                          ))}
                        </div>
                      </div>
                    )
                  })}
              </div>
            </div>
          )}

          {/* Plot Detail Drawer */}
          {(() => {
            if (!arSelectedPlotId) return null
            const plot = cemeteryPlots.find(p => p.id === arSelectedPlotId)
            if (!plot) return null
            const meta = PLOT_TYPE_META[plot.type]
            const isFav = favoritePlotIds.includes(plot.id)
            return (
              <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl px-5 pt-4 pb-8 z-10">
                <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-2xl">{meta.emoji}</div>
                    <div>
                      <h3 className="font-bold text-gray-800">{plot.name}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${meta.color}`}>{meta.label}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-accent font-bold text-xl">¥{plot.price.toLocaleString()}</div>
                    <div className="text-gray-400 text-xs">参考价格</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <div className="text-gray-400 text-xs mb-0.5">面积</div>
                    <div className="font-medium text-gray-800 text-sm">{plot.area}</div>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <div className="text-gray-400 text-xs mb-0.5">朝向</div>
                    <div className="font-medium text-gray-800 text-sm">{plot.orientation}</div>
                  </div>
                </div>
                <div className="flex gap-1 flex-wrap mb-4">
                  {plot.features.map((f, i) => (
                    <span key={i} className="text-xs px-2 py-1 bg-brand/10 text-brand rounded-lg">{f}</span>
                  ))}
                </div>
                {plot.available ? (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleToggleFavoritePlot(plot.id)}
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center flex-shrink-0 ${isFav ? 'border-red-200 bg-red-50 text-red-500' : 'border-gray-200 text-gray-400'}`}
                    >
                      <Heart className="w-5 h-5" fill={isFav ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      onClick={() => { setArBookingDate(''); setArBookingTime(''); setArActionMode('booking') }}
                      className="flex-1 py-3 border border-brand text-brand rounded-xl text-sm font-medium"
                    >
                      预约参观
                    </button>
                    <button
                      onClick={() => setArActionMode('selecting')}
                      className="flex-1 py-3 bg-brand text-white rounded-xl text-sm font-medium"
                    >
                      立即选定
                    </button>
                  </div>
                ) : (
                  <div className="py-3 bg-gray-100 text-gray-400 rounded-xl text-sm text-center">该墓位已售出</div>
                )}
              </div>
            )
          })()}

          {/* 预约参观弹窗 */}
          {arActionMode === 'booking' && (() => {
            const plot = cemeteryPlots.find(p => p.id === arSelectedPlotId)
            if (!plot) return null
            const meta = PLOT_TYPE_META[plot.type]
            const dates = getBookingDates()
            const times = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']
            return (
              <div className="absolute inset-0 z-20 bg-black/60 flex items-end">
                <div className="w-full bg-white rounded-t-3xl px-5 pt-4 pb-8">
                  <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-bold text-gray-800 text-lg">预约参观</h2>
                    <button onClick={() => setArActionMode('none')} className="text-gray-400">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-3 mb-4">
                    <span className="text-xl">{meta.emoji}</span>
                    <div>
                      <div className="font-medium text-gray-800 text-sm">{plot.name}</div>
                      <div className="text-gray-400 text-xs">{meta.label} · ¥{plot.price.toLocaleString()}</div>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm mb-2">选择参观日期</p>
                  <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
                    {dates.map(d => (
                      <button
                        key={d.value}
                        onClick={() => setArBookingDate(d.value)}
                        className={`flex flex-col items-center px-3 py-2 rounded-xl border flex-shrink-0 transition-colors ${arBookingDate === d.value ? 'bg-brand border-brand text-white' : 'border-gray-200 text-gray-600'}`}
                      >
                        <span className="text-xs">{d.weekday}</span>
                        <span className="font-medium text-sm">{d.label}</span>
                      </button>
                    ))}
                  </div>
                  <p className="text-gray-500 text-sm mb-2">选择参观时间</p>
                  <div className="grid grid-cols-3 gap-2 mb-5">
                    {times.map(t => (
                      <button
                        key={t}
                        onClick={() => setArBookingTime(t)}
                        className={`py-2 rounded-xl border text-sm transition-colors ${arBookingTime === t ? 'bg-brand border-brand text-white' : 'border-gray-200 text-gray-600'}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => {
                      if (arBookingDate && arBookingTime) {
                        setArDoneType('booking')
                        setArActionMode('done')
                      }
                    }}
                    className={`w-full py-3 rounded-xl text-white font-medium text-sm transition-colors ${arBookingDate && arBookingTime ? 'bg-brand' : 'bg-gray-300'}`}
                  >
                    确认预约
                  </button>
                </div>
              </div>
            )
          })()}

          {/* 立即选定确认弹窗 */}
          {arActionMode === 'selecting' && (() => {
            const plot = cemeteryPlots.find(p => p.id === arSelectedPlotId)
            if (!plot) return null
            const meta = PLOT_TYPE_META[plot.type]
            return (
              <div className="absolute inset-0 z-20 bg-black/60 flex items-center justify-center px-5">
                <div className="w-full bg-white rounded-3xl px-5 pt-6 pb-6">
                  <div className="text-center mb-5">
                    <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-3xl mx-auto mb-3">{meta.emoji}</div>
                    <h2 className="font-bold text-gray-800 text-lg">确认选定</h2>
                    <p className="text-gray-400 text-sm mt-1">请确认您的选择</p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-4 mb-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-500 text-sm">墓地名称</span>
                      <span className="text-gray-800 text-sm font-medium">{plot.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 text-sm">墓地类型</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${meta.color}`}>{meta.label}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 text-sm">参考价格</span>
                      <span className="text-accent font-bold">¥{plot.price.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 text-sm">面积 / 朝向</span>
                      <span className="text-gray-800 text-sm">{plot.area} · {plot.orientation}</span>
                    </div>
                  </div>
                  <p className="text-gray-400 text-xs text-center mb-5">选定后将安排专属顾问与您联系，完成正式签约手续</p>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setArActionMode('none')}
                      className="flex-1 py-3 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium"
                    >
                      取消
                    </button>
                    <button
                      onClick={() => { setArDoneType('selecting'); setArActionMode('done') }}
                      className="flex-1 py-3 bg-brand text-white rounded-xl text-sm font-medium"
                    >
                      确认选定
                    </button>
                  </div>
                </div>
              </div>
            )
          })()}

          {/* 完成状态 */}
          {arActionMode === 'done' && (() => {
            const plot = cemeteryPlots.find(p => p.id === arSelectedPlotId)
            if (!plot) return null
            const isBooking = arDoneType === 'booking'
            return (
              <div className="absolute inset-0 z-20 bg-black/60 flex items-center justify-center px-5">
                <div className="w-full bg-white rounded-3xl px-5 pt-8 pb-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8 text-green-500" />
                  </div>
                  <h2 className="font-bold text-gray-800 text-xl mb-2">
                    {isBooking ? '预约成功！' : '选定成功！'}
                  </h2>
                  <p className="text-gray-500 text-sm mb-1">{plot.name}</p>
                  {isBooking ? (
                    <p className="text-brand font-medium text-sm mb-6">{arBookingDate} {arBookingTime}</p>
                  ) : (
                    <p className="text-gray-400 text-sm mb-6">专属顾问将在1个工作日内联系您</p>
                  )}
                  <button
                    onClick={() => { setArActionMode('none'); setArSelectedPlotId(null) }}
                    className="w-full py-3 bg-brand text-white rounded-xl font-medium"
                  >
                    完成
                  </button>
                </div>
              </div>
            )
          })()}
            </>
          )}
        </div>
      ) : (
        <PageHeader
          title={copy.soulTitle}
          subtitle={copy.soulSubtitle}
          variant="gradient"
        />
      )}

      <div className="px-5 mt-6 space-y-6">
        {/* 纪念空间 */}
        <section>
          <SectionHeading title="纪念与追思" meta="家庭私密 · 公开灵堂" />

          <div className="space-y-2.5">
            <button
              onClick={() => {
                setPrevPage('soul')
                setCurrentPage('theater')
              }}
              className="w-full surface-card p-4 flex items-center justify-between text-left active:scale-98 transition-transform"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
                  <Heart className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-gray-800 text-sm font-semibold">进入云上灵堂</p>
                  <p className="text-gray-400 text-xs mt-0.5 tabular-nums">
                    已建 {memorials.length} 座灵位 · 点进去直接上香祭奠与追思
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" strokeWidth={1.75} />
            </button>

            <div
              onClick={() => setCurrentPage('memorial-online')}
              className="surface-card p-4 cursor-pointer active:scale-98 transition-transform"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="flex -space-x-2">
                  {[
                    { char: '李', cls: 'bg-brand/15 text-brand border-brand/20' },
                    { char: '王', cls: 'bg-accent/20 text-accent-deep border-accent/30' },
                    { char: '陈', cls: 'bg-surface-subtle text-gray-600 border-surface-border' },
                  ].map((avatar) => (
                    <div
                      key={avatar.char}
                      className={`w-9 h-9 rounded-full border-2 flex items-center justify-center font-editorial text-xs font-bold flex-shrink-0 ${avatar.cls}`}
                    >
                      {avatar.char}
                    </div>
                  ))}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-800 text-sm font-semibold">公开灵堂</p>
                  <p className="text-gray-400 text-xs">探索他人的纪念空间，上香留念</p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" strokeWidth={1.75} />
              </div>
              <div className="flex gap-2 flex-wrap">
                <StampBadge variant="neutral">搜索逝者</StampBadge>
                <StampBadge variant="gold">AI 数字分身</StampBadge>
                <StampBadge variant="neutral">关注灵堂</StampBadge>
              </div>
            </div>
          </div>
        </section>

        {/* 追思仪式与互动 */}
        <section>
          <SectionHeading title={seriousMode ? '追思与疗愈服务' : '追思仪式与互动'} />
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => setCurrentPage('vigil')}
              className="surface-card p-4 text-left active:scale-95 transition-transform"
            >
              <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center mb-2.5">
                <Tv className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <div className="text-gray-800 text-sm font-semibold">在线追思会</div>
              <div className="text-gray-400 text-xs mt-1">
                {seriousMode ? '线上庄重守灵与缅怀' : '直播缅怀，温情互动'}
              </div>
            </button>

            <button
              onClick={() => {
                setPrevPage('soul')
                setCurrentPage('memorial')
              }}
              className="surface-card p-4 text-left active:scale-95 transition-transform"
            >
              <div className="w-10 h-10 rounded-xl bg-accent/15 text-accent-deep flex items-center justify-center mb-2.5">
                <Video className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <div className="text-gray-800 text-sm font-semibold">纪念馆管理</div>
              <div className="text-gray-400 text-xs mt-1">编辑生平、忌日提醒与家族协作</div>
            </button>

            {seriousMode ? (
              <>
                <button
                  onClick={() => setCurrentPage('life-station')}
                  className="surface-card p-4 text-left active:scale-95 transition-transform"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center mb-2.5">
                    <HeartHandshake className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div className="text-gray-800 text-sm font-semibold">生命驿站</div>
                  <div className="text-gray-400 text-xs mt-1">心理援助与悲伤抚慰</div>
                </button>
                <button
                  onClick={() => setCurrentPage('counsel')}
                  className="surface-card p-4 text-left active:scale-95 transition-transform"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center mb-2.5">
                    <Heart className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div className="text-gray-800 text-sm font-semibold">悲伤疗愈</div>
                  <div className="text-gray-400 text-xs mt-1">专业心理咨询支持</div>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setCurrentPage('soul-match')}
                  className="surface-card p-4 text-left active:scale-95 transition-transform"
                >
                  <div className="w-10 h-10 rounded-xl bg-alert/10 text-alert flex items-center justify-center mb-2.5">
                    <Zap className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div className="text-gray-800 text-sm font-semibold">灵魂匹配</div>
                  <div className="text-gray-400 text-xs mt-1">摇一摇连接相似人生</div>
                </button>
                <button
                  onClick={() => setCurrentPage('ar-graffiti')}
                  className="surface-card p-4 text-left active:scale-95 transition-transform"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center mb-2.5">
                    <Sparkles className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div className="text-gray-800 text-sm font-semibold">AR涂鸦墓碑</div>
                  <div className="text-gray-400 text-xs mt-1">授权空域投射光影艺术</div>
                </button>
                <button
                  onClick={() => setCurrentPage('reincarnation')}
                  className="surface-card p-4 text-left active:scale-95 transition-transform col-span-2 flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/15 text-accent-deep flex items-center justify-center flex-shrink-0">
                    <GitBranch className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-gray-800 text-sm font-semibold">转生模拟器</div>
                    <div className="text-gray-400 text-xs mt-0.5">AI 预测你的下一世人生</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-300" strokeWidth={1.75} />
                </button>
              </>
            )}
          </div>
        </section>

        {/* 灵魂游戏（正经版隐藏） */}
        {!seriousMode && (
          <section className="pb-4">
            <SectionHeading title="灵魂游戏" meta="赚取积分 · 兑换纪念供品" />
            <div className="space-y-2.5">
              <button
                onClick={() => setCurrentPage('eco-game')}
                className="w-full surface-card p-4 flex items-center gap-3.5 text-left active:scale-98 transition-transform"
              >
                <span className="w-10 h-10 rounded-xl bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
                  <Sprout className="w-5 h-5" strokeWidth={1.75} />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-gray-800 text-sm font-semibold">生态葬小游戏</div>
                  <div className="text-gray-400 text-xs mt-0.5">种树积分 · 兑换现实墓地维护服务</div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" strokeWidth={1.75} />
              </button>
              <button
                onClick={() => setCurrentPage('life-countdown')}
                className="w-full surface-card p-4 flex items-center gap-3.5 text-left active:scale-98 transition-transform"
              >
                <span className="w-10 h-10 rounded-xl bg-alert/10 text-alert flex items-center justify-center flex-shrink-0">
                  <Hourglass className="w-5 h-5" strokeWidth={1.75} />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-gray-800 text-sm font-semibold">生命倒计时挑战</div>
                  <div className="text-gray-400 text-xs mt-0.5">完成人生任务延长寿命 · 积分兑墓地折扣</div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" strokeWidth={1.75} />
              </button>
              <button
                onClick={() => setCurrentPage('life-script')}
                className="w-full surface-card p-4 flex items-center gap-3.5 text-left active:scale-98 transition-transform"
              >
                <span className="w-10 h-10 rounded-xl bg-accent/15 text-accent-deep flex items-center justify-center flex-shrink-0">
                  <ScrollText className="w-5 h-5" strokeWidth={1.75} />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-gray-800 text-sm font-semibold">人生剧本工坊</div>
                  <div className="text-gray-400 text-xs mt-0.5">创作第二人生 · AR地理坐标解密</div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" strokeWidth={1.75} />
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

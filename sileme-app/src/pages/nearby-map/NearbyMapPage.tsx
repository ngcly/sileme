import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function NearbyMapPage() {
  const {
    activeTab, setActiveTab, currentPage, setCurrentPage, prevPage, setPrevPage,
    expandedSection, setExpandedSection, isLongPressing, longPressProgress,
    showConfirmModal, setShowConfirmModal, handleLongPressStart, handleLongPressEnd,
    selectedDisposal, setSelectedDisposal, additionalServices, toggleService,
    showARView, setShowARView, arScanning, arScanDone, arSelectedPlotId, setArSelectedPlotId,
    arViewMode, setArViewMode, arPlotFilter, setArPlotFilter, favoritePlotIds,
    arActionMode, setArActionMode, arBookingDate, setArBookingDate,
    arBookingTime, setArBookingTime, arDoneType, setArDoneType,
    arPurpose, setArPurpose, arOriginTab, setArOriginTab,
    arSweepMemorialId, setArSweepMemorialId, arSweepActions, setArSweepActions,
    arSweepMessage, setArSweepMessage, arSweepShowMsg, setArSweepShowMsg,
    arSweepFeedback, setArSweepFeedback, arSweepStage, setArSweepStage,
    arSweepScanning, setArSweepScanning, arSweepOfferings, setArSweepOfferings,
    arSweepAiPrayer, setArSweepAiPrayer, arSweepAiPrayerLoading, setArSweepAiPrayerLoading,
    arSweepFamilyShared, setArSweepFamilyShared,
    handleArStartScan, handleArExit, handleArSweepAction, handleArSweepAiPrayer,
    handleToggleFavoritePlot, getBookingDates,
    emergencyContacts, setEmergencyContacts, contactFormOpen, setContactFormOpen,
    contactEditingId, setContactEditingId, contactForm, setContactForm,
    contactDeleteId, setContactDeleteId, openContactAdd, openContactEdit,
    handleContactSave, handleContactDelete, handleContactSetPrimary, handleContactMoveUp,
    wills, setWills, willFormOpen, setWillFormOpen, willEditingId, setWillEditingId,
    willForm, setWillForm, willDeleteId, setWillDeleteId, willExpandId, setWillExpandId,
    openWillAdd, openWillEdit, handleWillSave, handleWillDelete,
    handleWillToggleActive, handleWillBlockchain, willBlockchaining,
    medicalWish, setMedicalWish, medicalSaved, handleMedicalSave,
    funeralPref, setFuneralPref, funeralSaved, handleFuneralSave,
    funeralMusicGenerating, funeralMusicSuggestions, handleFuneralMusicAI,
    checklistItems, legacyItems, setLegacyItems,
    legacyFormOpen, setLegacyFormOpen, legacyEditingId, setLegacyEditingId,
    legacyForm, setLegacyForm, legacyDeleteId, setLegacyDeleteId,
    legacyFilter, setLegacyFilter, filteredLegacy,
    openLegacyAdd, openLegacyEdit, handleLegacySave, handleLegacyDelete,
    LEGACY_TYPES, LEGACY_METHODS, LEGACY_TYPE_META,
    memorials, memorialInviteId, setMemorialInviteId,
    memorialInviteDone, setMemorialInviteDone,
    deviceConnected, setDeviceConnected, alertThreshold, setAlertThreshold,
    secondDevice, setSecondDevice, shopProducts, shopCategory, setShopCategory,
    cartItems, setCartItems, shopSearchQuery, setShopSearchQuery,
    shopVoiceActive, setShopVoiceActive, shopARProductId, setShopARProductId,
    shopARStage, setShopARStage, shopARMaterial, setShopARMaterial,
    shopARReflect, setShopARReflect, shopSceneOpen, setShopSceneOpen,
    shopSceneGender, setShopSceneGender, shopSceneAge, setShopSceneAge,
    shopSceneDone, setShopSceneDone, shopCheckoutOpen, setShopCheckoutOpen,
    shopOrderDone, setShopOrderDone, cartTotal, filteredProducts,
    handleAddToCart, handleShopVoiceSearch, handleShopARStart, handleShopARScan, getSceneProducts,
    matchState, handleSoulMatch,
    treePoints, setTreePoints, waterCooldown, handleWaterTree, getTreeStage,
    nearbyFilter, setNearbyFilter, filteredNearby,
    nearbyMapView, setNearbyMapView, nearbyMapCategory, setNearbyMapCategory,
    nearbyMapSelected, setNearbyMapSelected, nearbyReviewInput, setNearbyReviewInput,
    nearbyReviews, setNearbyReviews,
    familyMembers, setFamilyMembers, aiGenerating, showAddMember, setShowAddMember,
    newMemberName, setNewMemberName, newMemberRelation, setNewMemberRelation,
    handleAiGenerate, handleAddFamilyMember,
    barrageInput, setBarrageInput, barrageMessages, candleCount, setCandleCount,
    flowerCount, setFlowerCount, handleSendBarrage,
    griefMode, setGriefMode, privacySettings, setPrivacySettings,
    selectedArticle, setSelectedArticle,
    installmentPlan, setInstallmentPlan, completedTasks, setCompletedTasks,
    notifTab, setNotifTab, joinedGroupId, setJoinedGroupId,
    groupJoinDone, setGroupJoinDone, cultureMapRegion, setCultureMapRegion,
    cultureMapProvince, setCultureMapProvince, cultureUnlocked, setCultureUnlocked,
    counselEmotion, setCounselEmotion, counselActiveTab, setCounselActiveTab,
    counselingCounselorId, setCounselingCounselorId, counselingMode, setCounselingMode,
    counselingNote, setCounselingNote, counselingDone, setCounselingDone,
    handleServiceCardClick,
  } = useAppContext()
const locations = [
      { id: '1', name: '北京市第一殡仪馆', type: '殡仪馆', address: '朝阳区东坝北里1号', phone: '010-88888881', hours: '24小时', distance: '2.3km', rating: 4.5, lat: 38, lng: 62 },
      { id: '2', name: '长安殡葬服务中心', type: '殡仪馆', address: '海淀区清河中街68号', phone: '010-88888882', hours: '24小时', distance: '5.6km', rating: 4.4, lat: 28, lng: 30 },
      { id: '3', name: '八达岭陵园', type: '公墓', address: '延庆区八达岭镇延岭路', phone: '010-77777771', hours: '08:00-17:30', distance: '45km', rating: 4.8, lat: 15, lng: 20 },
      { id: '4', name: '天寿陵园', type: '公墓', address: '昌平区南口镇天寿路', phone: '010-77777772', hours: '07:30-18:00', distance: '38km', rating: 4.6, lat: 20, lng: 45 },
      { id: '5', name: '裕龙殡葬用品店', type: '殡葬用品', address: '丰台区马家堡东路9号', phone: '010-66666661', hours: '09:00-20:00', distance: '1.1km', rating: 4.3, lat: 72, lng: 50 },
      { id: '6', name: '思念鲜花店', type: '花店', address: '西城区长椿街42号', phone: '010-55555551', hours: '08:00-21:00', distance: '0.8km', rating: 4.7, lat: 60, lng: 40 },
      { id: '7', name: '北京八宝山殡仪馆', type: '殡仪馆', address: '石景山区鲁谷路甲1号', phone: '010-88888883', hours: '24小时', distance: '8.2km', rating: 4.9, lat: 50, lng: 22 },
      { id: '8', name: '永安公墓', type: '公墓', address: '通州区潞城镇永顺路', phone: '010-77777773', hours: '08:00-18:00', distance: '22km', rating: 4.5, lat: 42, lng: 78 },
    ]
    const categories = ['全部', '殡仪馆', '公墓', '殡葬用品', '花店']
    const typeColors: Record<string, string> = {
      '殡仪馆': 'bg-blue-100 text-blue-700',
      '公墓': 'bg-green-100 text-green-700',
      '殡葬用品': 'bg-purple-100 text-purple-700',
      '花店': 'bg-pink-100 text-pink-700',
    }
    const typePinColors: Record<string, string> = {
      '殡仪馆': 'bg-blue-500',
      '公墓': 'bg-green-600',
      '殡葬用品': 'bg-purple-500',
      '花店': 'bg-pink-500',
    }
    const filtered = nearbyMapCategory === '全部' ? locations : locations.filter(l => l.type === nearbyMapCategory)
    const selected = locations.find(l => l.id === nearbyMapSelected)

    // 评价详情弹窗
    if (nearbyMapSelected && selected) {
      const reviews = nearbyReviews[nearbyMapSelected] || []
      return (
        <div className="bg-gray-50 min-h-screen pb-20">
          <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
            <div className="flex items-center gap-3">
              <button onClick={() => setNearbyMapSelected(null)} className="text-white">
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <h1 className="text-white font-medium text-lg">{selected.name}</h1>
            </div>
          </div>
          <div className="p-5 space-y-4">
            {/* 基本信息 */}
            <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[selected.type]}`}>{selected.type}</span>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(selected.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
                  ))}
                  <span className="text-sm font-bold text-gray-700 ml-1">{selected.rating}</span>
                </div>
              </div>
              <div className="flex items-start gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                <span>{selected.address}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock className="w-4 h-4 text-gray-400 shrink-0" />
                <span>{selected.hours}</span>
                <span className="text-gray-300">·</span>
                <span className="text-[#2E4E7E]">{selected.distance}</span>
              </div>
              <a href={`tel:${selected.phone}`} className="flex items-center gap-2 text-sm text-white bg-[#2E4E7E] rounded-xl px-4 py-2.5 w-full justify-center">
                <Phone className="w-4 h-4" />
                {selected.phone}
              </a>
            </div>

            {/* 用户评价 */}
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-medium text-gray-800">用户评价</h3>
                <span className="text-xs text-gray-400">{reviews.length} 条</span>
              </div>
              <div className="space-y-3">
                {reviews.map((r, i) => (
                  <div key={i} className="pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700">{r.user}</span>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <Star key={j} className={`w-3 h-3 ${j < r.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed">{r.text}</p>
                    <p className="text-[10px] text-gray-300 mt-1">{r.date}</p>
                  </div>
                ))}
              </div>

              {/* 写评价 */}
              <div className="mt-4 pt-3 border-t border-gray-100">
                <p className="text-xs text-gray-400 mb-2">写下你的评价</p>
                <textarea
                  value={nearbyReviewInput}
                  onChange={e => setNearbyReviewInput(e.target.value)}
                  placeholder="分享你的使用体验..."
                  className="w-full text-sm bg-gray-50 border border-gray-200 rounded-xl p-3 outline-none resize-none focus:border-[#2E4E7E]"
                  rows={3}
                />
                <button
                  onClick={() => {
                    if (!nearbyReviewInput.trim()) return
                    setNearbyReviews(prev => ({
                      ...prev,
                      [nearbyMapSelected]: [
                        { user: '我', rating: 5, text: nearbyReviewInput, date: new Date().toISOString().slice(0, 10) },
                        ...(prev[nearbyMapSelected] || [])
                      ]
                    }))
                    setNearbyReviewInput('')
                  }}
                  className="mt-2 w-full py-2.5 bg-[#2E4E7E] text-white text-sm rounded-xl font-medium"
                >
                  发布评价
                </button>
              </div>
            </div>
          </div>
        </div>
      )
    }

    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        {/* 顶部 */}
        <div className="bg-[#2E4E7E] pt-12 pb-3 px-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <button onClick={() => setCurrentPage('home')} className="text-white">
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <h1 className="text-white font-bold text-xl">周边服务</h1>
            </div>
            {/* 地图/列表切换 */}
            <div className="flex bg-white/15 rounded-lg p-0.5">
              <button
                onClick={() => setNearbyMapView('map')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${nearbyMapView === 'map' ? 'bg-white text-[#2E4E7E]' : 'text-white/70'}`}
              >
                地图
              </button>
              <button
                onClick={() => setNearbyMapView('list')}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${nearbyMapView === 'list' ? 'bg-white text-[#2E4E7E]' : 'text-white/70'}`}
              >
                列表
              </button>
            </div>
          </div>
          {/* 分类过滤 */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setNearbyMapCategory(c)}
                className={`shrink-0 px-3 py-1 rounded-full text-xs transition-all ${nearbyMapCategory === c ? 'bg-white text-[#2E4E7E] font-medium' : 'bg-white/20 text-white'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* 代祭服务 */}
        <div className="mx-4 mt-4 bg-white rounded-2xl shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-50 rounded-xl flex items-center justify-center">
                <HeartHandshake className="w-4 h-4 text-amber-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">代祭服务</p>
                <p className="text-xs text-gray-400">专人代为实地祭扫，300+ 公墓合作</p>
              </div>
            </div>
            <button className="px-3 py-1.5 bg-[#C9A962] text-white rounded-xl text-xs font-medium active:opacity-80">
              预约
            </button>
          </div>
          <div className="grid grid-cols-6 gap-2">
            {(['鲜花', '香烛', '水果', '酒水', '纸钱', '点心'] as const).map(o => (
              <div key={o} className="flex flex-col items-center gap-1">
                <div className="w-9 h-9 bg-amber-50 rounded-xl flex items-center justify-center text-lg">
                  {o === '鲜花' ? '🌸' : o === '香烛' ? '🕯️' : o === '水果' ? '🍎' : o === '酒水' ? '🍶' : o === '纸钱' ? '📜' : '🍰'}
                </div>
                <span className="text-[10px] text-gray-500">{o}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 地图视图 */}
        {nearbyMapView === 'map' && (
          <div className="relative mx-4 mt-4 bg-[#E8F0E8] rounded-2xl overflow-hidden border border-gray-200" style={{ height: 260 }}>
            {/* 网格背景模拟路网 */}
            <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2E4E7E" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              {/* 模拟道路 */}
              <line x1="0" y1="100" x2="100%" y2="100" stroke="#fff" strokeWidth="5" opacity="0.6"/>
              <line x1="0" y1="180" x2="100%" y2="180" stroke="#fff" strokeWidth="3" opacity="0.5"/>
              <line x1="120" y1="0" x2="120" y2="100%" stroke="#fff" strokeWidth="5" opacity="0.6"/>
              <line x1="260" y1="0" x2="260" y2="100%" stroke="#fff" strokeWidth="3" opacity="0.5"/>
            </svg>
            {/* 当前位置 */}
            <div className="absolute" style={{ left: '50%', top: '50%', transform: 'translate(-50%,-50%)' }}>
              <div className="w-5 h-5 bg-blue-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] text-blue-600 whitespace-nowrap font-medium">我的位置</div>
            </div>
            {/* 位置标注 */}
            {filtered.map(loc => (
              <button
                key={loc.id}
                onClick={() => setNearbyMapSelected(loc.id)}
                style={{ position: 'absolute', left: `${loc.lng}%`, top: `${loc.lat}%`, transform: 'translate(-50%,-100%)' }}
                className="flex flex-col items-center group"
              >
                <div className={`w-7 h-7 ${typePinColors[loc.type]} rounded-full flex items-center justify-center shadow-md border-2 border-white group-active:scale-110 transition-transform`}>
                  <MapPin className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="mt-0.5 bg-white rounded px-1 py-0.5 text-[9px] text-gray-700 shadow whitespace-nowrap font-medium">
                  {loc.name.length > 8 ? loc.name.slice(0, 8) + '…' : loc.name}
                </div>
              </button>
            ))}
            {/* 图例 */}
            <div className="absolute bottom-2 left-2 bg-white/90 rounded-xl px-2 py-1.5 flex flex-col gap-1">
              {Object.entries(typePinColors).map(([type, color]) => (
                <div key={type} className="flex items-center gap-1.5">
                  <div className={`w-2.5 h-2.5 ${color} rounded-full`} />
                  <span className="text-[9px] text-gray-600">{type}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 位置卡片列表 */}
        <div className={`px-4 space-y-3 ${nearbyMapView === 'map' ? 'mt-3' : 'mt-4'}`}>
          {filtered.map(loc => {
            const reviews = nearbyReviews[loc.id] || []
            return (
              <div
                key={loc.id}
                onClick={() => setNearbyMapSelected(loc.id)}
                className="bg-white rounded-2xl p-4 shadow-sm cursor-pointer active:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-sm font-medium text-gray-800">{loc.name}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${typeColors[loc.type]}`}>{loc.type}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-400 mb-1">
                      <MapPin className="w-3 h-3" />
                      <span className="truncate">{loc.address}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span>{loc.hours}</span>
                      <span className="text-[#2E4E7E] font-medium">{loc.distance}</span>
                    </div>
                  </div>
                  <div className="text-right ml-3 shrink-0">
                    <div className="flex items-center gap-1 justify-end mb-1">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span className="text-sm font-bold text-gray-700">{loc.rating}</span>
                    </div>
                    <span className="text-[10px] text-gray-400">{reviews.length} 条评价</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Phone className="w-3 h-3" />{loc.phone}
                  </span>
                  <span className="text-xs text-[#2E4E7E] font-medium">查看评价 →</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
}

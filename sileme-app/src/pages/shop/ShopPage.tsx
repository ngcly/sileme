import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function ShopPage() {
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
const arProduct = shopProducts.find(p => p.id === shopARProductId)
    const sceneProducts = shopSceneDone ? getSceneProducts() : []
    const sceneAge = parseInt(shopSceneAge) || 0
    const sceneDesc = sceneAge >= 70
      ? `为${sceneAge}岁${shopSceneGender === 'male' ? '男性' : '女性'}逝者推荐传统礼俗套餐，${shopSceneGender === 'male' ? '松鹤延年' : '牡丹凤凰'}纹样寓意吉祥`
      : sceneAge >= 40
      ? `为中年逝者推荐简约现代风格，庄重典雅`
      : `为逝者精选素雅简约款式`
    const materialMeta = {
      silk: { label: '丝绸', desc: '光泽柔和，高贵典雅', reflect: '高反光' },
      hemp: { label: '麻布', desc: '质朴天然，透气亲肤', reflect: '低反光' },
      lace: { label: '蕾丝', desc: '细腻精致，纹样丰富', reflect: '中等光泽' },
    }
    return (
      <>
        <div className="bg-gray-50 min-h-screen pb-32">
          {/* 顶部 */}
          <div className="bg-[#2E4E7E] pt-12 pb-3 px-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <button onClick={() => { setCurrentPage('home'); setShopVoiceActive('idle'); setShopSearchQuery('') }} className="text-white">
                  <ChevronRight className="w-5 h-5 rotate-180" />
                </button>
                <h1 className="text-white font-bold text-xl">白事商城</h1>
              </div>
              <button className="relative" onClick={() => setShopCheckoutOpen(true)}>
                <ShoppingCart className="w-6 h-6 text-white" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center">
                    {cartItems.reduce((s, i) => s + i.quantity, 0)}
                  </span>
                )}
              </button>
            </div>
            {/* 搜索栏 */}
            <div className="flex items-center bg-white/15 rounded-xl px-3 py-2 gap-2">
              <Search className="w-4 h-4 text-white/60 flex-shrink-0" />
              <input
                value={shopVoiceActive === 'done' ? '急需接尸用品' : shopSearchQuery}
                onChange={e => { setShopSearchQuery(e.target.value); setShopVoiceActive('idle') }}
                placeholder="搜索商品..."
                className="flex-1 bg-transparent text-white text-sm placeholder-white/50 outline-none"
              />
              <button
                onClick={handleShopVoiceSearch}
                className={`flex-shrink-0 ${shopVoiceActive === 'listening' ? 'text-red-300' : 'text-white/60'}`}
              >
                <MessageCircle className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 语音识别提示 */}
          {shopVoiceActive === 'listening' && (
            <div className="mx-5 mt-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-500" style={{ animation: 'pulse 1s ease-in-out infinite' }} />
              <span className="text-red-600 text-sm">正在聆听... 请说出您需要的物品</span>
            </div>
          )}
          {shopVoiceActive === 'done' && (
            <div className="mx-5 mt-3 bg-green-50 border border-green-200 rounded-xl px-4 py-3 flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
              <span className="text-green-700 text-sm">已识别：<strong>急需接尸用品</strong> — 为您显示应急物资</span>
              <button onClick={() => { setShopVoiceActive('idle'); setShopSearchQuery(''); setShopCategory('全部') }} className="ml-auto text-gray-400">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* 三大专区入口 */}
          <div className="px-5 mt-4 grid grid-cols-3 gap-2">
            <button
              onClick={() => { setShopCategory('应急物资'); setShopVoiceActive('idle') }}
              className="bg-red-500 rounded-2xl p-3 flex flex-col items-center gap-1 active:scale-95 transition-transform"
            >
              <span className="text-xl">🚨</span>
              <span className="text-white text-xs font-medium">应急专区</span>
              <span className="text-red-200 text-[10px]">30分钟达</span>
            </button>
            <button
              onClick={() => { setShopSceneOpen(true); setShopSceneDone(false) }}
              className="bg-gradient-to-b from-[#C9A962] to-amber-500 rounded-2xl p-3 flex flex-col items-center gap-1 active:scale-95 transition-transform"
            >
              <span className="text-xl">🤖</span>
              <span className="text-white text-xs font-medium">AI推荐</span>
              <span className="text-white/70 text-[10px]">场景定制</span>
            </button>
            <button
              onClick={() => setShopCategory('非遗制品')}
              className="bg-gradient-to-b from-purple-600 to-purple-700 rounded-2xl p-3 flex flex-col items-center gap-1 active:scale-95 transition-transform"
            >
              <span className="text-xl">🏮</span>
              <span className="text-white text-xs font-medium">非遗匠人</span>
              <span className="text-purple-200 text-[10px]">手作认证</span>
            </button>
          </div>

          {/* 促销活动跑马灯 */}
          <div className="mt-4 overflow-hidden">
            {/* 标题行 */}
            <div className="px-5 flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              <span className="text-xs font-medium text-gray-500">限时优惠活动</span>
            </div>
            {/* 跑马灯容器：overflow-hidden 裁剪，内部无缝滚动 */}
            <div className="overflow-hidden">
              <div className="animate-marquee flex gap-3 w-max px-5">
                {/* 原始组 */}
                <div
                  onClick={() => setCurrentPage('service-custom')}
                  className="shrink-0 w-52 bg-gradient-to-br from-[#C9A962] to-amber-500 rounded-2xl p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">✨</span>
                    <span className="text-white font-bold text-sm">升天宝·分期付款</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">最高 12 期免息，每月仅需 ¥800 起</p>
                  <div className="mt-2 text-white/60 text-[10px]">3 / 6 / 12 期可选 →</div>
                </div>
                <div
                  onClick={() => setCurrentPage('insurance')}
                  className="shrink-0 w-52 bg-gradient-to-br from-[#9C2B2B] to-red-700 rounded-2xl p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">🔥</span>
                    <span className="text-white font-bold text-sm">火化险</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">不满意可申请重烧，¥299/年起</p>
                  <div className="mt-2 text-white/60 text-[10px]">查看保障详情 →</div>
                </div>
                <div className="shrink-0 w-52 bg-gradient-to-br from-slate-600 to-slate-700 rounded-2xl p-4 cursor-pointer">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">🪦</span>
                    <span className="text-white font-bold text-sm">第二碑半价</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">购墓碑后配偶/父母第二块享 5 折</p>
                  <div className="mt-2 text-white/60 text-[10px]">截至 2026-06-30 →</div>
                </div>
                <div
                  onClick={() => setCurrentPage('points')}
                  className="shrink-0 w-52 bg-gradient-to-br from-[#2E4E7E] to-blue-700 rounded-2xl p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">🏆</span>
                    <span className="text-white font-bold text-sm">积分兑好礼</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">互助赚积分，可抵殡葬服务费用</p>
                  <div className="mt-2 text-white/60 text-[10px]">当前 {treePoints} 积分 →</div>
                </div>
                <div
                  onClick={() => setCurrentPage('group-cremation')}
                  className="shrink-0 w-52 bg-gradient-to-br from-violet-600 to-purple-700 rounded-2xl p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">👥</span>
                    <span className="text-white font-bold text-sm">拼单火化</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">3人8折·5人7折·10人6折，人越多越省</p>
                  <div className="mt-2 text-white/60 text-[10px]">4 个团正在拼单 →</div>
                </div>
                {/* 无缝复制组（与原始组完全相同） */}
                <div
                  onClick={() => setCurrentPage('service-custom')}
                  className="shrink-0 w-52 bg-gradient-to-br from-[#C9A962] to-amber-500 rounded-2xl p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">✨</span>
                    <span className="text-white font-bold text-sm">升天宝·分期付款</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">最高 12 期免息，每月仅需 ¥800 起</p>
                  <div className="mt-2 text-white/60 text-[10px]">3 / 6 / 12 期可选 →</div>
                </div>
                <div
                  onClick={() => setCurrentPage('insurance')}
                  className="shrink-0 w-52 bg-gradient-to-br from-[#9C2B2B] to-red-700 rounded-2xl p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">🔥</span>
                    <span className="text-white font-bold text-sm">火化险</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">不满意可申请重烧，¥299/年起</p>
                  <div className="mt-2 text-white/60 text-[10px]">查看保障详情 →</div>
                </div>
                <div className="shrink-0 w-52 bg-gradient-to-br from-slate-600 to-slate-700 rounded-2xl p-4 cursor-pointer">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">🪦</span>
                    <span className="text-white font-bold text-sm">第二碑半价</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">购墓碑后配偶/父母第二块享 5 折</p>
                  <div className="mt-2 text-white/60 text-[10px]">截至 2026-06-30 →</div>
                </div>
                <div
                  onClick={() => setCurrentPage('points')}
                  className="shrink-0 w-52 bg-gradient-to-br from-[#2E4E7E] to-blue-700 rounded-2xl p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">🏆</span>
                    <span className="text-white font-bold text-sm">积分兑好礼</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">互助赚积分，可抵殡葬服务费用</p>
                  <div className="mt-2 text-white/60 text-[10px]">当前 {treePoints} 积分 →</div>
                </div>
                <div
                  onClick={() => setCurrentPage('group-cremation')}
                  className="shrink-0 w-52 bg-gradient-to-br from-violet-600 to-purple-700 rounded-2xl p-4 cursor-pointer"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-base">👥</span>
                    <span className="text-white font-bold text-sm">拼单火化</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">3人8折·5人7折·10人6折，人越多越省</p>
                  <div className="mt-2 text-white/60 text-[10px]">4 个团正在拼单 →</div>
                </div>
              </div>
            </div>
          </div>

          {/* 应急专区 banner */}
          {shopCategory === '应急物资' && (
            <div className="mx-5 mt-4 bg-red-600 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">🚨</span>
                <span className="text-white font-bold">应急物资专区</span>
                <span className="ml-auto text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">30分钟达</span>
              </div>
              <p className="text-red-100 text-xs">覆盖北上广深等主要城市 · 24小时配送 · 专业殡仪级别</p>
            </div>
          )}

          {/* 非遗专区 banner */}
          {shopCategory === '非遗制品' && (
            <div className="mx-5 mt-4 bg-gradient-to-r from-purple-700 to-purple-600 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">🏮</span>
                <span className="text-white font-bold">非遗匠人专区</span>
                <span className="ml-auto text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">大师证书验证</span>
              </div>
              <p className="text-purple-100 text-xs">景泰蓝 · 苏绣 · 蜀锦 · 景德镇青花 — 传承千年工艺，致敬生命尊严</p>
            </div>
          )}

          {/* 分类 Tab */}
          <div className="px-5 mt-4 flex gap-2 overflow-x-auto pb-1">
            {['全部', '应急物资', '骨灰盒', '寿衣', '鲜花', '祭祀用品', '非遗制品'].map(cat => (
              <button
                key={cat}
                onClick={() => { setShopCategory(cat); setShopVoiceActive('idle'); setShopSearchQuery('') }}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-sm transition-all ${shopCategory === cat ? 'bg-[#2E4E7E] text-white' : 'bg-white text-gray-600 shadow-sm'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 商品网格 */}
          <div className="px-5 mt-4 grid grid-cols-2 gap-3 pb-4">
            {filteredProducts.map(product => {
              const inCart = cartItems.find(i => i.productId === product.id)
              return (
                <div
                  key={product.id}
                  className={`bg-white rounded-2xl p-3 shadow-sm relative overflow-hidden ${product.isEmergency ? 'border border-red-200' : ''} ${product.isHeritage ? 'border border-purple-200' : ''}`}
                >
                  {/* 角标 */}
                  {product.isEmergency && <span className="absolute top-2 left-2 bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded-full">急</span>}
                  {product.isHeritage && <span className="absolute top-2 left-2 bg-purple-600 text-white text-[9px] px-1.5 py-0.5 rounded-full">非遗</span>}
                  {product.isRecommended && !product.isEmergency && !product.isHeritage && (
                    <span className="absolute top-2 right-2 bg-[#C9A962] text-white text-[9px] px-1.5 py-0.5 rounded-full">推荐</span>
                  )}
                  {product.deliveryTime && (
                    <span className="absolute top-2 right-2 bg-orange-500 text-white text-[9px] px-1.5 py-0.5 rounded-full">{product.deliveryTime}</span>
                  )}
                  <div className="text-4xl mb-2 text-center mt-2">{product.emoji}</div>
                  <div className="font-medium text-gray-800 text-xs leading-tight">{product.name}</div>
                  {product.craftsmanName && (
                    <div className="text-purple-600 text-[10px] mt-0.5">✦ {product.craftsmanName} · {product.craftsmanCert}</div>
                  )}
                  {product.pattern && !product.isHeritage && (
                    <div className="text-[#C9A962] text-[10px] mt-0.5">纹样：{product.pattern}</div>
                  )}
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[#9C2B2B] font-bold text-sm">¥{product.price.toLocaleString()}</span>
                    <button
                      onClick={() => handleAddToCart(product.id)}
                      className={`w-7 h-7 rounded-full flex items-center justify-center transition-all flex-shrink-0 ${inCart ? 'bg-[#2E4E7E] text-white' : 'bg-gray-100 text-gray-600'}`}
                    >
                      {inCart ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  {product.canARTryOn && (
                    <button
                      onClick={() => handleShopARStart(product.id)}
                      className="w-full mt-2 py-1.5 border border-[#2E4E7E] text-[#2E4E7E] rounded-lg text-xs font-medium"
                    >
                      👗 AR试穿
                    </button>
                  )}
                  {inCart && <div className="text-[10px] text-[#2E4E7E] mt-1 text-right">已加 ×{inCart.quantity}</div>}
                </div>
              )
            })}
          </div>

          {/* 购物车底部栏 */}
          {cartItems.length > 0 && (
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-5 py-3 flex items-center gap-4">
              <button className="relative" onClick={() => setShopCheckoutOpen(true)}>
                <ShoppingCart className="w-7 h-7 text-[#2E4E7E]" />
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center">
                  {cartItems.reduce((s, i) => s + i.quantity, 0)}
                </span>
              </button>
              <div>
                <div className="text-xs text-gray-400">合计</div>
                <div className="text-[#9C2B2B] font-bold">¥{cartTotal.toLocaleString()}</div>
              </div>
              <button onClick={() => setShopCheckoutOpen(true)} className="flex-1 py-3 bg-[#2E4E7E] text-white rounded-2xl font-medium">
                去结算
              </button>
            </div>
          )}
        </div>

        {/* ===== AR试穿浮层 ===== */}
        {shopARProductId && arProduct && (
          <div className="fixed inset-0 z-50 bg-black flex flex-col">
            <div className="flex items-center justify-between px-4 pt-12 pb-3 bg-black/80 flex-shrink-0">
              <button onClick={() => setShopARProductId(null)} className="text-white flex items-center gap-1">
                <ChevronRight className="w-5 h-5 rotate-180" />
                <span className="text-sm">退出</span>
              </button>
              <h1 className="text-white font-medium">AR试穿</h1>
              <div className="text-green-400 text-xs">误差 ≤2cm</div>
            </div>

            <div className="flex-1 relative overflow-hidden">
              <div
                className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"
                style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,255,100,0.03) 3px, rgba(0,255,100,0.03) 4px)' }}
              />
              {/* 取景框 */}
              <div className="absolute top-4 left-6 w-8 h-8 border-t-2 border-l-2 border-green-400/50" />
              <div className="absolute top-4 right-6 w-8 h-8 border-t-2 border-r-2 border-green-400/50" />
              <div className="absolute bottom-32 left-6 w-8 h-8 border-b-2 border-l-2 border-green-400/50" />
              <div className="absolute bottom-32 right-6 w-8 h-8 border-b-2 border-r-2 border-green-400/50" />

              {shopARStage === 'init' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-8xl mb-4" style={{ filter: 'drop-shadow(0 0 20px rgba(201,169,98,0.4))' }}>🧍</div>
                  <p className="text-white font-medium text-lg mb-2">AR试穿</p>
                  <p className="text-white/50 text-sm mb-2 text-center px-8">{arProduct.name}</p>
                  {arProduct.pattern && <p className="text-[#C9A962] text-xs mb-8">纹样：{arProduct.pattern}</p>}
                  <button onClick={handleShopARScan} className="px-10 py-3 bg-[#C9A962] text-white rounded-full font-medium">
                    开始体型扫描
                  </button>
                </div>
              )}

              {shopARStage === 'scanning' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-44 h-44 relative mb-6">
                    <div className="absolute inset-0 rounded-full border-2 border-green-400/20" />
                    <div className="absolute inset-0 rounded-full border-t-2 border-green-400" style={{ animation: 'spin 1s linear infinite' }} />
                    <div className="absolute inset-0 flex items-center justify-center text-5xl">🧍</div>
                  </div>
                  <p className="text-green-400 font-medium">正在扫描体型数据...</p>
                  <p className="text-white/40 text-sm mt-2">精度 ≤2cm · 数据本地处理不上传</p>
                </div>
              )}

              {shopARStage === 'fitting' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div
                    className="text-9xl mb-2"
                    style={{
                      filter: shopARMaterial === 'silk'
                        ? `drop-shadow(0 0 ${shopARReflect * 0.3}px rgba(201,169,98,${shopARReflect / 100}))`
                        : shopARMaterial === 'lace'
                        ? `drop-shadow(0 0 ${shopARReflect * 0.2}px rgba(255,255,255,${shopARReflect / 150}))`
                        : 'none',
                      opacity: 0.95,
                    }}
                  >
                    {arProduct.emoji === '🧵' || arProduct.emoji === '🧶' ? '👘' : arProduct.emoji}
                  </div>
                  <p className="text-[#C9A962] font-medium text-base">{arProduct.name}</p>
                  {arProduct.pattern && <p className="text-white/50 text-xs mt-0.5">纹样：{arProduct.pattern}</p>}
                </div>
              )}
            </div>

            {shopARStage === 'fitting' && (
              <div className="bg-gray-900 px-5 pt-3 pb-8 flex-shrink-0">
                {/* 材质选择 */}
                <p className="text-white/60 text-xs mb-2">材质模拟</p>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {(['silk', 'hemp', 'lace'] as const).map(m => (
                    <button
                      key={m}
                      onClick={() => setShopARMaterial(m)}
                      className={`py-2 rounded-xl text-xs transition-colors ${shopARMaterial === m ? 'bg-[#C9A962] text-white' : 'bg-white/10 text-white/60'}`}
                    >
                      <div>{materialMeta[m].label}</div>
                      <div className="text-[10px] mt-0.5 opacity-70">{materialMeta[m].reflect}</div>
                    </button>
                  ))}
                </div>
                {/* 反光滑块 */}
                <p className="text-white/60 text-xs mb-1">反光强度 <span className="text-[#C9A962]">{shopARReflect}%</span></p>
                <input
                  type="range" min={0} max={100} value={shopARReflect}
                  onChange={e => setShopARReflect(Number(e.target.value))}
                  className="w-full accent-[#C9A962] mb-3"
                />
                <div className="text-white/40 text-xs mb-3">{materialMeta[shopARMaterial].desc}</div>
                <div className="flex gap-3">
                  <button onClick={() => setShopARProductId(null)} className="flex-1 py-3 border border-white/20 text-white/60 rounded-xl text-sm">取消</button>
                  <button
                    onClick={() => { handleAddToCart(arProduct.id); setShopARProductId(null) }}
                    className="flex-1 py-3 bg-[#C9A962] text-white rounded-xl text-sm font-medium"
                  >
                    加入购物车
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ===== AI场景推荐浮层 ===== */}
        {shopSceneOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-end">
            <div className="w-full bg-white rounded-t-3xl px-5 pt-4 pb-8">
              <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-gray-800 text-lg">🤖 AI智能推荐</h2>
                <button onClick={() => { setShopSceneOpen(false); setShopSceneDone(false) }} className="text-gray-400"><X className="w-5 h-5" /></button>
              </div>
              {!shopSceneDone ? (
                <>
                  <p className="text-gray-500 text-sm mb-4">填写逝者信息，AI为您生成专属套餐</p>
                  <p className="text-gray-700 text-sm mb-2 font-medium">性别</p>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {(['male', 'female'] as const).map(g => (
                      <button
                        key={g}
                        onClick={() => setShopSceneGender(g)}
                        className={`py-3 rounded-xl border text-sm font-medium transition-colors ${shopSceneGender === g ? 'bg-[#2E4E7E] border-[#2E4E7E] text-white' : 'border-gray-200 text-gray-600'}`}
                      >
                        {g === 'male' ? '👴 男性' : '👵 女性'}
                      </button>
                    ))}
                  </div>
                  <p className="text-gray-700 text-sm mb-2 font-medium">年龄</p>
                  <input
                    type="number"
                    value={shopSceneAge}
                    onChange={e => setShopSceneAge(e.target.value)}
                    placeholder="请输入逝者年龄"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none mb-5"
                  />
                  <button
                    onClick={() => shopSceneAge ? setShopSceneDone(true) : null}
                    className={`w-full py-3 rounded-xl font-medium text-sm ${shopSceneAge ? 'bg-[#C9A962] text-white' : 'bg-gray-100 text-gray-400'}`}
                  >
                    生成推荐方案
                  </button>
                </>
              ) : (
                <>
                  <div className="bg-amber-50 rounded-xl p-3 mb-4">
                    <p className="text-amber-700 text-xs font-medium">🤖 AI推荐说明</p>
                    <p className="text-amber-600 text-xs mt-1">{sceneDesc}</p>
                  </div>
                  <div className="space-y-2 mb-4">
                    {sceneProducts.map(p => (
                      <div key={p.id} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                        <span className="text-2xl">{p.emoji}</span>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-800">{p.name}</div>
                          {p.pattern && <div className="text-xs text-[#C9A962]">纹样：{p.pattern}</div>}
                        </div>
                        <span className="text-[#9C2B2B] font-bold text-sm">¥{p.price.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setShopSceneDone(false)} className="flex-1 py-3 border border-gray-200 text-gray-600 rounded-xl text-sm">重新选择</button>
                    <button
                      onClick={() => { sceneProducts.forEach(p => handleAddToCart(p.id)); setShopSceneOpen(false); setShopSceneDone(false) }}
                      className="flex-1 py-3 bg-[#C9A962] text-white rounded-xl text-sm font-medium"
                    >
                      一键加入套餐
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* ===== 结算浮层 ===== */}
        {shopCheckoutOpen && !shopOrderDone && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-end">
            <div className="w-full bg-white rounded-t-3xl px-5 pt-4 pb-8 max-h-[80vh] overflow-y-auto">
              <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-gray-800 text-lg">购物车</h2>
                <button onClick={() => setShopCheckoutOpen(false)} className="text-gray-400"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-3 mb-4">
                {cartItems.map(item => {
                  const p = shopProducts.find(x => x.id === item.productId)
                  if (!p) return null
                  return (
                    <div key={item.productId} className="flex items-center gap-3">
                      <span className="text-2xl">{p.emoji}</span>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-800">{p.name}</div>
                        <div className="text-xs text-gray-400">×{item.quantity}</div>
                      </div>
                      <span className="text-[#9C2B2B] font-bold text-sm">¥{(p.price * item.quantity).toLocaleString()}</span>
                    </div>
                  )
                })}
              </div>
              <div className="flex justify-between items-center py-3 border-t border-gray-100 mb-4">
                <span className="text-gray-600 font-medium">合计</span>
                <span className="text-[#9C2B2B] font-bold text-xl">¥{cartTotal.toLocaleString()}</span>
              </div>
              <button
                onClick={() => setShopOrderDone(true)}
                className="w-full py-3 bg-[#2E4E7E] text-white rounded-2xl font-medium"
              >
                确认下单
              </button>
            </div>
          </div>
        )}
        {shopOrderDone && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-5">
            <div className="w-full bg-white rounded-3xl px-5 pt-8 pb-8 text-center">
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-500" />
              </div>
              <h2 className="font-bold text-gray-800 text-xl mb-2">订单已提交</h2>
              <p className="text-gray-400 text-sm mb-1">专属顾问将在30分钟内联系您确认配送</p>
              <p className="text-[#2E4E7E] font-medium text-sm mb-6">¥{cartTotal.toLocaleString()}</p>
              <button
                onClick={() => { setShopOrderDone(false); setShopCheckoutOpen(false); setCartItems([]) }}
                className="w-full py-3 bg-[#2E4E7E] text-white rounded-xl font-medium"
              >
                完成
              </button>
            </div>
          </div>
        )}
      </>
    )
}

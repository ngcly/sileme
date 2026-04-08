import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function GroupCremationPage() {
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
const groups = [
      { id: 'g1', title: '北京八宝山·3人拼单', current: 2, target: 3, discount: '8折', deadline: '剩 2 天', price: 3200, originalPrice: 4000, tags: ['火化+骨灰盒', '家属陪同'], hot: true },
      { id: 'g2', title: '上海龙华·5人拼单', current: 3, target: 5, discount: '7折', deadline: '剩 4 天', price: 2800, originalPrice: 4000, tags: ['标准火化', '证书快办'], hot: false },
      { id: 'g3', title: '广州·10人超级拼单', current: 6, target: 10, discount: '6折', deadline: '剩 7 天', price: 2400, originalPrice: 4000, tags: ['大批量优先排班', '家属休息室', '专车接送'], hot: false },
      { id: 'g4', title: '成都·3人拼单（生态葬）', current: 1, target: 3, discount: '8折', deadline: '剩 3 天', price: 1600, originalPrice: 2000, tags: ['树葬', '环保证书', '积分 ×2'], hot: false },
    ]
    const tiers = [
      { people: 3, discount: '8折', saving: '省约 ¥800' },
      { people: 5, discount: '7折', saving: '省约 ¥1,200' },
      { people: 10, discount: '6折', saving: '省约 ¥1,600' },
    ]
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        {/* 头部 */}
        <div className="bg-gradient-to-br from-violet-700 to-purple-800 pt-12 pb-6 px-5">
          <div className="flex items-center gap-3 mb-3">
            <button onClick={() => setCurrentPage('shop')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">拼单火化</h1>
            <span className="ml-auto text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">人越多越省钱</span>
          </div>
          <p className="text-white/70 text-sm">联合多位家庭集中预约，共享档期折扣</p>

          {/* 折扣梯度展示 */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            {tiers.map(t => (
              <div key={t.people} className="bg-white/10 rounded-xl p-2.5 text-center border border-white/20">
                <div className="text-white font-bold text-lg">{t.discount}</div>
                <div className="text-white/60 text-[10px] mt-0.5">{t.people}人成团</div>
                <div className="text-[#C9A962] text-[10px] mt-0.5">{t.saving}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 space-y-4">
          {/* 说明 */}
          <div className="bg-violet-50 border border-violet-200 rounded-2xl p-4 text-xs text-violet-700 space-y-1">
            <p className="font-medium">📋 参团说明</p>
            <p>• 拼单成功后，所有成员在同一档期（同一天）完成火化</p>
            <p>• 家属全程在不同等候室，隐私独立，互不干扰</p>
            <p>• 若拼单未成功，全额退款，不扣任何手续费</p>
            <p>• 积分会员额外享受优先排班权益</p>
          </div>

          {/* 拼团列表 */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-gray-700">进行中的拼单</h2>
              <button className="text-xs text-violet-600 font-medium">发起新拼单 +</button>
            </div>
            <div className="space-y-3">
              {groups.map(g => {
                const isJoined = joinedGroupId === g.id
                const pct = Math.round((g.current / g.target) * 100)
                return (
                  <div key={g.id} className={`bg-white rounded-2xl p-4 shadow-sm border-2 transition-all ${isJoined ? 'border-violet-400' : 'border-transparent'}`}>
                    {/* 标题行 */}
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-medium text-gray-800">{g.title}</span>
                        {g.hot && <span className="text-[10px] bg-red-500 text-white px-1.5 py-0.5 rounded-full">🔥 热拼</span>}
                        {isJoined && <span className="text-[10px] bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded-full">已参团</span>}
                      </div>
                      <span className="text-xs text-gray-400 shrink-0 ml-2">{g.deadline}</span>
                    </div>

                    {/* 标签 */}
                    <div className="flex gap-1.5 flex-wrap mb-3">
                      {g.tags.map(tag => (
                        <span key={tag} className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{tag}</span>
                      ))}
                    </div>

                    {/* 进度条 */}
                    <div className="mb-2">
                      <div className="flex justify-between text-xs text-gray-400 mb-1">
                        <span>已拼 {g.current} 人</span>
                        <span>目标 {g.target} 人 · {g.discount}</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded-full transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="text-[10px] text-gray-400 mt-1">还差 {g.target - g.current} 人成团</div>
                    </div>

                    {/* 价格 + 按钮 */}
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
                      <div>
                        <span className="text-lg font-bold text-violet-700">¥{g.price.toLocaleString()}</span>
                        <span className="text-xs text-gray-400 line-through ml-1.5">¥{g.originalPrice.toLocaleString()}</span>
                      </div>
                      {isJoined ? (
                        <button
                          onClick={() => { setJoinedGroupId(null); setGroupJoinDone(false) }}
                          className="text-xs px-4 py-2 bg-gray-100 text-gray-500 rounded-xl"
                        >
                          退出拼单
                        </button>
                      ) : (
                        <button
                          onClick={() => { setJoinedGroupId(g.id); setGroupJoinDone(false) }}
                          className="text-xs px-4 py-2 bg-violet-600 text-white rounded-xl font-medium"
                        >
                          参与拼单
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 已成团 */}
          <div>
            <h2 className="text-sm font-semibold text-gray-700 mb-3">近期已成团</h2>
            <div className="space-y-2">
              {[
                { title: '北京·5人团', date: '2026-04-01', saving: '省 ¥1,200', members: 5 },
                { title: '深圳·3人团', date: '2026-03-28', saving: '省 ¥800', members: 3 },
              ].map((r, i) => (
                <div key={i} className="bg-white rounded-xl px-4 py-3 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-sm text-gray-700">{r.title}</span>
                    <div className="text-xs text-gray-400 mt-0.5">{r.date} · {r.members}人成功拼单</div>
                  </div>
                  <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">{r.saving}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 参团成功弹窗 */}
        {joinedGroupId && !groupJoinDone && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-5">
            <div className="bg-white rounded-3xl p-6 w-full max-w-sm text-center">
              <div className="text-4xl mb-3">🎉</div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">参团成功！</h3>
              <p className="text-gray-500 text-sm mb-4">拼单成功后系统将通知您确认档期，全额预付后锁定折扣价</p>
              <button
                onClick={() => setGroupJoinDone(true)}
                className="w-full py-3 bg-violet-600 text-white rounded-2xl font-medium"
              >
                好的，等待成团通知
              </button>
            </div>
          </div>
        )}
      </div>
    )
}

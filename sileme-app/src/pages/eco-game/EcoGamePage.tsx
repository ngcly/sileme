import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function EcoGamePage() {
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
const stage = getTreeStage(treePoints)
    const progressPct = stage.next
      ? Math.round(((treePoints - (stage.next === 100 ? 0 : stage.next === 300 ? 100 : stage.next === 600 ? 300 : stage.next === 1000 ? 600 : 0)) /
          (stage.next - (stage.next === 100 ? 0 : stage.next === 300 ? 100 : stage.next === 600 ? 300 : stage.next === 1000 ? 600 : 0))) * 100)
      : 100
    return (
      <div className="bg-gradient-to-b from-green-900 via-green-800 to-gray-900 min-h-screen pb-20">
        <div className="pt-12 px-5 pb-4">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('soul')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">生态葬小游戏</h1>
          </div>
          <p className="text-white/50 text-xs mt-1">积累积分，兑换现实墓地维护服务</p>
        </div>

        {/* 大树展示 */}
        <div className="flex flex-col items-center py-8">
          <div className="text-[96px] mb-2 select-none" style={{ filter: 'drop-shadow(0 0 20px rgba(0,200,100,0.3))' }}>
            {stage.emoji}
          </div>
          <div className={`text-lg font-bold mb-1 ${stage.color}`}>{stage.name}</div>
          <div className="text-white/60 text-sm">当前积分：<span className="text-white font-bold">{treePoints}</span> 分</div>
        </div>

        {/* 成长进度条 */}
        {stage.next && (
          <div className="mx-5 mb-6">
            <div className="flex justify-between text-xs text-white/50 mb-2">
              <span>距离下一阶段</span>
              <span>{stage.next - treePoints} 分</span>
            </div>
            <div className="h-3 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* 操作按钮 */}
        <div className="px-5 grid grid-cols-3 gap-3 mb-6">
          <button
            onClick={handleWaterTree}
            disabled={waterCooldown}
            className={`flex flex-col items-center gap-2 py-4 rounded-2xl transition-all ${
              waterCooldown ? 'bg-white/5 opacity-50' : 'bg-green-600/30 border border-green-500/30 active:scale-95'
            }`}
          >
            <span className="text-2xl">💧</span>
            <span className="text-white text-xs">{waterCooldown ? '冷却中…' : '浇水 +50'}</span>
          </button>
          <button
            onClick={() => setTreePoints(p => p + 20)}
            className="flex flex-col items-center gap-2 py-4 rounded-2xl bg-amber-600/30 border border-amber-500/30 active:scale-95 transition-transform"
          >
            <span className="text-2xl">☀️</span>
            <span className="text-white text-xs">施肥 +20</span>
          </button>
          <button
            onClick={() => setTreePoints(p => p + 30)}
            className="flex flex-col items-center gap-2 py-4 rounded-2xl bg-blue-600/30 border border-blue-500/30 active:scale-95 transition-transform"
          >
            <span className="text-2xl">🌿</span>
            <span className="text-white text-xs">修剪 +30</span>
          </button>
        </div>

        {/* 积分兑换说明 */}
        <div className="mx-5 bg-white/5 rounded-2xl p-5 border border-white/10 mb-4">
          <h3 className="text-white font-medium mb-3 flex items-center gap-2">
            <Award className="w-4 h-4 text-[#C9A962]" />
            积分兑换
          </h3>
          <div className="space-y-3">
            {[
              { pts: 500, reward: '1个月 · 墓地基础维护', available: treePoints >= 500 },
              { pts: 1000, reward: '季度鲜花祭奠服务', available: treePoints >= 1000 },
              { pts: 2000, reward: '年度专属祭扫服务', available: treePoints >= 2000 },
            ].map(item => (
              <div key={item.pts} className="flex items-center justify-between">
                <div>
                  <span className="text-[#C9A962] font-bold text-sm">{item.pts}积分</span>
                  <span className="text-white/60 text-sm ml-2">{item.reward}</span>
                </div>
                <button
                  disabled={!item.available}
                  className={`text-xs px-3 py-1.5 rounded-full transition-all ${
                    item.available ? 'bg-[#C9A962] text-white' : 'bg-white/10 text-white/30'
                  }`}
                >
                  {item.available ? '兑换' : '不足'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 阶段成就 */}
        <div className="mx-5 bg-white/5 rounded-2xl p-5 border border-white/10">
          <h3 className="text-white font-medium mb-3">阶段成就</h3>
          <div className="flex gap-3">
            {['🌱', '🌿', '🌳', '🌲', '🎋'].map((emoji, i) => {
              const thresholds = [0, 100, 300, 600, 1000]
              const unlocked = treePoints >= thresholds[i]
              return (
                <div key={i} className={`flex-1 flex flex-col items-center gap-1 ${unlocked ? 'opacity-100' : 'opacity-30'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl ${unlocked ? 'bg-green-500/30' : 'bg-white/5'}`}>
                    {emoji}
                  </div>
                  <div className="text-white/50 text-[10px]">{thresholds[i]}分</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
}

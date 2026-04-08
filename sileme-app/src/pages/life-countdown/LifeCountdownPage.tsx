import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function LifeCountdownPage() {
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
const tasks = [
      { id: 'parents', emoji: '👴', title: '赡养父母', desc: '每月探望至少2次', pts: 500, done: true },
      { id: 'career', emoji: '🏆', title: '职业成就', desc: '晋升或创业成功', pts: 800, done: false },
      { id: 'travel', emoji: '✈️', title: '环游世界', desc: '到访5个国家', pts: 300, done: false },
      { id: 'legacy', emoji: '📝', title: '留下遗产', desc: '完成遗嘱与数字遗产', pts: 400, done: true },
      { id: 'friendship', emoji: '🤝', title: '深度友谊', desc: '与挚友保持20年联系', pts: 200, done: false },
    ]
    const yearsLeft = 50
    const completedPts = tasks.filter(t => t.done).reduce((s, t) => s + t.pts, 0)
    return (
      <div className="bg-gradient-to-b from-gray-900 to-red-950 min-h-screen pb-20">
        <div className="pt-12 pb-6 px-5">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('soul')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">生命倒计时挑战</h1>
          </div>
          <p className="text-white/50 text-sm mt-2">完成任务延长寿命 · 积分兑墓地折扣券</p>
        </div>

        {/* 倒计时表盘 */}
        <div className="mx-5 bg-white/10 rounded-3xl p-6 border border-red-500/20 text-center">
          <div className="text-6xl font-bold text-red-400 tabular-nums">{yearsLeft}</div>
          <div className="text-white/50 text-sm mt-1">虚拟剩余寿命（年）</div>
          <div className="mt-4 flex justify-center gap-6 text-sm">
            <div className="text-center">
              <div className="text-green-400 font-bold">{completedPts}</div>
              <div className="text-white/40 text-xs">已积分</div>
            </div>
            <div className="text-center">
              <div className="text-amber-400 font-bold">{tasks.filter(t => t.done).length}/{tasks.length}</div>
              <div className="text-white/40 text-xs">任务完成</div>
            </div>
            <div className="text-center">
              <div className="text-blue-400 font-bold">+3年</div>
              <div className="text-white/40 text-xs">已延寿</div>
            </div>
          </div>
        </div>

        {/* 任务列表 */}
        <div className="mx-5 mt-4 space-y-3">
          <div className="text-white/70 text-sm font-medium">人生任务清单</div>
          {tasks.map(t => (
            <div key={t.id} className={`rounded-2xl p-4 flex items-center gap-4 border ${t.done ? 'bg-green-900/20 border-green-500/20' : 'bg-white/10 border-white/5'}`}>
              <span className="text-2xl">{t.emoji}</span>
              <div className="flex-1">
                <div className="text-white text-sm font-medium">{t.title}</div>
                <div className="text-white/40 text-xs mt-0.5">{t.desc}</div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className={`text-xs font-medium ${t.done ? 'text-green-400' : 'text-white/40'}`}>+{t.pts}分</div>
                {t.done && <div className="text-green-400 text-xs mt-0.5">✓ 完成</div>}
              </div>
            </div>
          ))}
        </div>

        <div className="mx-5 mt-5 bg-amber-900/30 rounded-2xl p-4 border border-amber-500/20">
          <div className="flex items-center gap-2 mb-1">
            <Award className="w-4 h-4 text-amber-400" />
            <span className="text-amber-300 text-sm font-medium">积分兑换</span>
          </div>
          <p className="text-white/50 text-xs">累计满1000分可兑换实体墓地折扣券（最高立减¥3,000）</p>
        </div>
      </div>
    )
}

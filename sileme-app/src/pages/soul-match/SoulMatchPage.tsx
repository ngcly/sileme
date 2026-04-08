import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function SoulMatchPage() {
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
    matchState, setMatchState, handleSoulMatch,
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

  return (
    <div className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 min-h-screen pb-20 flex flex-col">
      <div className="pt-12 px-5 pb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => { setCurrentPage('soul'); setMatchState('idle'); }} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-xl">灵魂匹配</h1>
          <span className="ml-auto text-white/30 text-xs border border-white/20 px-2 py-0.5 rounded">模拟内容</span>
        </div>
        <p className="text-white/50 text-xs mt-1">匿名连接有相似人生经历的纪念空间 · 仅限18岁以上用户</p>
        {griefMode && (
          <div className="mt-2 bg-pink-500/10 border border-pink-400/20 rounded-xl px-3 py-2 text-pink-200 text-xs">
            🌸 哀伤保护模式已开启 · 慢慢来，不必着急连接
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-5 -mt-10">
        {matchState === 'idle' && (
          <>
            <div className="w-36 h-36 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-8 relative">
              <div className="w-24 h-24 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
                <Smartphone className="w-12 h-12 text-white/60" />
              </div>
              <div className="absolute inset-0 rounded-full border border-[#C9A962]/20 animate-ping" />
            </div>
            <h2 className="text-white text-xl font-medium mb-2">摇一摇</h2>
            <p className="text-white/50 text-sm text-center mb-8">寻找此刻同样在思念的灵魂<br />连接相似人生经历的纪念空间</p>
            <button
              onClick={handleSoulMatch}
              className="px-10 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-full font-medium text-lg active:scale-95 transition-transform"
            >
              开始匹配
            </button>
          </>
        )}

        {matchState === 'searching' && (
          <>
            <div className="w-36 h-36 rounded-full bg-pink-500/10 border border-pink-500/30 flex items-center justify-center mb-8 relative animate-pulse">
              <div className="w-24 h-24 rounded-full bg-pink-500/20 border border-pink-500/40 flex items-center justify-center">
                <Zap className="w-12 h-12 text-pink-400 animate-bounce" />
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-pink-500/30 animate-ping" />
            </div>
            <h2 className="text-white text-xl font-medium mb-2">匹配中…</h2>
            <p className="text-white/50 text-sm">正在寻找有缘的灵魂</p>
            <div className="flex gap-1.5 mt-6">
              {[0, 1, 2].map(i => (
                <div key={i} className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.2}s` }} />
              ))}
            </div>
          </>
        )}

        {matchState === 'matched' && (
          <>
            <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-4xl mb-4 shadow-lg shadow-pink-500/30">
              👤
            </div>
            <div className="text-[#C9A962] text-sm mb-1">已找到匹配灵魂</div>
            <h2 className="text-white text-xl font-bold mb-1">匿名用户 · 2024年</h2>
            <div className="flex gap-2 mb-4">
              <span className="bg-white/10 text-white/70 text-xs px-3 py-1 rounded-full">同年失去挚爱</span>
              <span className="bg-white/10 text-white/70 text-xs px-3 py-1 rounded-full">相似经历</span>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mx-0 w-full mb-6">
              <p className="text-white/70 text-sm text-center leading-relaxed">
                "与您同样，在2024年冬天失去了挚爱。<br />Ta也珍藏着许多未说出口的话…"
              </p>
            </div>
            <div className="flex gap-3 w-full">
              <button
                onClick={() => setMatchState('idle')}
                className="flex-1 py-3 bg-white/10 text-white rounded-2xl text-sm"
              >
                换一个
              </button>
              <button className="flex-2 flex-grow-[2] py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-2xl text-sm font-medium">
                进入纪念空间
              </button>
            </div>
          </>
        )}
      </div>

      <div className="px-5 pb-4">
        <p className="text-white/20 text-xs text-center">匹配为匿名机制，不会泄露任何个人信息</p>
      </div>
    </div>
  )
}

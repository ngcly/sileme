import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function VigilPage() {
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

  return (
    <div className="bg-gray-900 min-h-screen pb-20 flex flex-col">
      <div className="pt-12 px-5 pb-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('soul')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold">在线追思会</h1>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span className="text-red-400 text-xs font-medium">直播中</span>
        </div>
      </div>

      {/* 直播画面 */}
      <div className="relative bg-black mx-0">
        <div className="aspect-video bg-gradient-to-b from-gray-800 to-gray-900 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 text-6xl">🕯️</div>
            <div className="absolute top-1/3 right-1/4 text-4xl">🌸</div>
            <div className="absolute bottom-1/3 left-1/3 text-5xl">💐</div>
          </div>
          <div className="text-6xl mb-3 relative z-10">👨</div>
          <div className="text-white font-bold text-lg relative z-10">张建国先生追思会</div>
          <div className="text-white/50 text-sm relative z-10">1950.03.15 — 2024.12.20</div>
          <div className="absolute top-3 right-3 bg-black/50 px-2 py-1 rounded-full text-white text-xs flex items-center gap-1">
            <Users className="w-3 h-3" />
            128人观看
          </div>
        </div>

        {/* 弹幕滚动区 */}
        <div className="absolute inset-x-0 bottom-0 top-0 pointer-events-none overflow-hidden">
          <div className="absolute bottom-12 left-0 right-0 space-y-1 px-3">
            {barrageMessages.slice(-4).map((msg, i) => (
              <div
                key={i}
                className="inline-block bg-black/40 text-white text-xs px-3 py-1 rounded-full"
                style={{ marginLeft: `${(i * 15) % 40}%` }}
              >
                {msg}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 互动区 */}
      <div className="px-5 py-4 flex items-center justify-around border-b border-white/10">
        <button
          onClick={() => setCandleCount(n => n + 1)}
          className="flex flex-col items-center gap-1 active:scale-90 transition-transform"
        >
          <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center">
            <Flame className="w-6 h-6 text-amber-400" />
          </div>
          <span className="text-white/60 text-xs">点蜡烛 {candleCount}</span>
        </button>
        <button
          onClick={() => setFlowerCount(n => n + 1)}
          className="flex flex-col items-center gap-1 active:scale-90 transition-transform"
        >
          <div className="w-12 h-12 bg-pink-500/20 rounded-full flex items-center justify-center">
            <span className="text-2xl">💐</span>
          </div>
          <span className="text-white/60 text-xs">献花 {flowerCount}</span>
        </button>
        <button className="flex flex-col items-center gap-1">
          <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
            <span className="text-2xl">🙏</span>
          </div>
          <span className="text-white/60 text-xs">鞠躬致敬</span>
        </button>
        <button className="flex flex-col items-center gap-1">
          <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-purple-400" />
          </div>
          <span className="text-white/60 text-xs">留言板</span>
        </button>
      </div>

      {/* 弹幕列表 */}
      <div className="flex-1 px-5 py-3 overflow-y-auto">
        <h3 className="text-white/50 text-xs mb-3">弹幕记录</h3>
        <div className="space-y-2">
          {barrageMessages.map((msg, i) => (
            <div key={i} className="flex items-start gap-2">
              <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center text-xs text-white/60 flex-shrink-0">
                {String.fromCharCode(65 + (i % 26))}
              </div>
              <span className="text-white/70 text-sm">{msg}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 发送弹幕输入框 */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-900/95 border-t border-white/10 p-4 flex gap-3">
        <input
          value={barrageInput}
          onChange={e => setBarrageInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSendBarrage()}
          placeholder="发送弹幕，传递思念…"
          className="flex-1 bg-white/10 text-white placeholder-white/30 rounded-full px-4 py-2 text-sm outline-none"
        />
        <button
          onClick={handleSendBarrage}
          className="w-10 h-10 bg-[#2E4E7E] rounded-full flex items-center justify-center flex-shrink-0"
        >
          <Send className="w-4 h-4 text-white" />
        </button>
      </div>
    </div>
  )
}

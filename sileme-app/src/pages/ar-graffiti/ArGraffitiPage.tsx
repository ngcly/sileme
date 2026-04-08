import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function ArGraffitiPage() {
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
    <div className="bg-gradient-to-b from-gray-900 to-gray-800 min-h-screen pb-20">
      <div className="pt-12 pb-6 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('soul')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-xl">AR涂鸦墓碑</h1>
        </div>
        <p className="text-white/50 text-sm mt-2">授权空域 · 光影艺术装置</p>
      </div>

      {/* 授权空域地图 */}
      <div className="mx-5 bg-white/10 rounded-2xl overflow-hidden border border-white/10">
        <div className="relative bg-gradient-to-br from-violet-900/60 to-gray-900" style={{ height: 200 }}>
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 20px,rgba(167,139,250,0.3) 20px,rgba(167,139,250,0.3) 21px),repeating-linear-gradient(90deg,transparent,transparent 20px,rgba(167,139,250,0.3) 20px,rgba(167,139,250,0.3) 21px)' }} />
          {[{ x: '30%', y: '35%', name: '人民公园' }, { x: '60%', y: '55%', name: '文化广场' }, { x: '45%', y: '70%', name: '滨江绿道' }].map((p, i) => (
            <div key={i} className="absolute flex flex-col items-center" style={{ left: p.x, top: p.y, transform: 'translate(-50%,-50%)' }}>
              <div className="w-3 h-3 rounded-full bg-violet-400 shadow-lg shadow-violet-400/50" style={{ animation: 'pulse 2s ease-in-out infinite' }} />
              <span className="text-[10px] text-violet-300 mt-1 whitespace-nowrap">{p.name}</span>
            </div>
          ))}
          <div className="absolute bottom-3 left-3 bg-black/60 rounded-lg px-2 py-1 text-xs text-white/60">● 已授权空域</div>
        </div>
        <div className="p-4">
          <p className="text-white/70 text-sm">在授权公共空域（公园、广场）投射虚拟墓碑，任何人扫码即可留下语音祝福</p>
        </div>
      </div>

      {/* 流程说明 */}
      <div className="mx-5 mt-4 space-y-3">
        {[
          { step: '01', icon: '📍', title: '选择授权空域', desc: '在地图上选择已授权的公共场所' },
          { step: '02', icon: '🪦', title: '投射虚拟墓碑', desc: '手机朝向空间，AR墓碑即时呈现' },
          { step: '03', icon: '🎙️', title: '扫码留语音祝福', desc: '路人扫码后可录制15秒语音留言' },
          { step: '04', icon: '✨', title: 'AI生成光影装置', desc: '内容经AI审核后转化为动态光影艺术' },
        ].map(s => (
          <div key={s.step} className="bg-white/10 rounded-xl p-4 flex items-center gap-4 border border-white/5">
            <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center text-xl flex-shrink-0">{s.icon}</div>
            <div className="flex-1">
              <div className="text-white text-sm font-medium">{s.title}</div>
              <div className="text-white/50 text-xs mt-0.5">{s.desc}</div>
            </div>
            <span className="text-violet-400/50 text-xs font-mono">{s.step}</span>
          </div>
        ))}
      </div>

      <div className="mx-5 mt-5">
        <button className="w-full py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-2xl font-medium active:scale-95 transition-transform">
          开启AR涂鸦模式
        </button>
      </div>
    </div>
  )
}

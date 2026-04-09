import { useAppContext } from '@/hooks/useAppContext'
import type { PageType } from '@/types'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function PlanningPage() {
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

  const planningModules = [
    { id: 'will', title: '遗嘱管理', icon: <FileText className="w-7 h-7" />, color: 'bg-blue-500', desc: '财产分配与法律文件', badge: wills.length > 0 ? '已设置' : undefined },
    { id: 'contacts', title: '紧急联系人', icon: <Phone className="w-7 h-7" />, color: 'bg-green-500', desc: '重要联系人设置', badge: emergencyContacts.length > 0 ? '已设置' : undefined },
    { id: 'medical', title: '医疗意愿', icon: <Stethoscope className="w-7 h-7" />, color: 'bg-red-500', desc: '临终医疗决策', badge: medicalSaved ? '已设置' : undefined },
    { id: 'funeral', title: '丧葬偏好', icon: <Plane className="w-7 h-7" />, color: 'bg-purple-500', desc: '身后事安排', badge: funeralSaved ? '已设置' : undefined },
    { id: 'legacy', title: '数字遗产', icon: <Image className="w-7 h-7" />, color: 'bg-violet-500', desc: '数字账号与资产交接', badge: legacyItems.length > 0 ? '已设置' : undefined },
    {
      id: 'checklist', title: '生前清单', icon: <Check className="w-7 h-7" />, color: 'bg-amber-500', desc: '人生必做任务清单',
      badge: (() => { const done = checklistItems.filter(i => i.isCompleted).length; return `${done}/${checklistItems.length}` })(),
    },
  ]

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('home')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-xl">临终规划</h1>
        </div>
        <p className="text-white/70 text-sm mt-2">提前规划，从容面对生命的终点</p>
      </div>

      <div className="p-5 space-y-4">
        {planningModules.map(module => (
          <div
            key={module.id}
            onClick={() => setCurrentPage(module.id as PageType)}
            className="bg-white rounded-2xl p-5 shadow-sm flex items-center gap-4 active:scale-98 transition-transform"
          >
            <div className={`${module.color} w-14 h-14 rounded-xl flex items-center justify-center text-white`}>
              {module.icon}
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-800">{module.title}</h3>
              <p className="text-sm text-gray-500">{module.desc}</p>
            </div>
            <div className="flex items-center gap-2">
              {module.badge && (
                <span className="bg-green-100 text-green-600 text-xs px-2 py-1 rounded-full">{module.badge}</span>
              )}
              <ChevronRight className="w-5 h-5 text-gray-300" />
            </div>
          </div>
        ))}
      </div>

      <div className="px-5 mt-4">
        <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-5 border border-blue-200">
          <h3 className="font-medium text-gray-800 mb-2">💡 规划建议</h3>
          <p className="text-sm text-gray-600">建议您定期更新临终规划，确保您的意愿能够被准确执行。建议至少每年检查一次。</p>
        </div>
      </div>
    </div>
  
  )
}

import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function InsurancePage() {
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
const plans = [
      {
        name: '火化基础险',
        price: '¥299/年',
        tag: '最受欢迎',
        tagColor: 'bg-orange-500',
        features: ['不满意可申请重烧一次', '服务质量保障金 ¥5,000', '24小时投诉通道', '指定火化师服务'],
        color: 'border-orange-300 bg-orange-50',
      },
      {
        name: '全程殡葬险',
        price: '¥699/年',
        tag: '推荐',
        tagColor: 'bg-[#2E4E7E]',
        features: ['火化险全部权益', '殡仪服务延误赔付', '墓地纠纷法律援助', '家属心理援助 3 次', '意外身故极速理赔'],
        color: 'border-[#2E4E7E] bg-blue-50',
      },
      {
        name: '数字遗产险',
        price: '¥199/年',
        tag: '',
        tagColor: '',
        features: ['数字账号被盗保障', '遗产继承法律费用赔付', '平台拒绝配合时介入协调', '区块链遗嘱公证费减免'],
        color: 'border-gray-200 bg-white',
      },
    ]
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gradient-to-b from-[#9C2B2B] to-[#7A2020] pt-12 pb-6 px-5">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setCurrentPage('shop')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">殡葬保障险</h1>
          </div>
          <p className="text-white/80 text-sm">不满意可申请重烧 · 全程质量护航</p>
        </div>

        <div className="p-5 space-y-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm flex items-start gap-3">
            <div className="text-2xl">🔥</div>
            <div>
              <p className="text-sm font-medium text-gray-800">火化险核心保障</p>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                若您或家属对火化服务流程、操作规范、骨灰质量不满意，可在 7 日内申请<strong>免费重烧一次</strong>，并由平台专员全程监督。
              </p>
            </div>
          </div>

          {plans.map((plan, i) => (
            <div key={i} className={`rounded-2xl p-5 border-2 ${plan.color} relative`}>
              {plan.tag && (
                <span className={`absolute top-4 right-4 text-[10px] text-white px-2 py-0.5 rounded-full ${plan.tagColor}`}>{plan.tag}</span>
              )}
              <div className="flex items-end gap-2 mb-3">
                <span className="text-lg font-bold text-gray-900">{plan.name}</span>
                <span className="text-base font-bold text-[#9C2B2B] ml-auto">{plan.price}</span>
              </div>
              <ul className="space-y-1.5">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-xs text-gray-600">
                    <Check className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <button className={`mt-4 w-full py-2.5 rounded-xl text-sm font-medium ${i === 1 ? 'bg-[#2E4E7E] text-white' : 'bg-gray-900/10 text-gray-700'}`}>
                立即投保
              </button>
            </div>
          ))}

          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 text-xs text-amber-700 space-y-1">
            <p className="font-medium">理赔须知</p>
            <p>• 投保后 30 天内生效，重烧申请需提交现场照片或证明材料</p>
            <p>• 积分用户享受保费 9.5 折优惠（需 300 积分以上）</p>
            <p>• 与「升天宝」分期用户可组合购买，首年免保费</p>
          </div>
        </div>
      </div>
    )
}

import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function ProfilePage() {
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
const planItems = [
      { label: '遗嘱', done: wills.length > 0 },
      { label: '紧急联系人', done: emergencyContacts.length > 0 },
      { label: '医疗意愿', done: medicalSaved },
      { label: '丧葬偏好', done: funeralSaved },
      { label: '数字遗产', done: legacyItems.length > 0 },
    ]
    const doneCount = planItems.filter(p => p.done).length
    const progress = Math.round((doneCount / planItems.length) * 100)

    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-10 px-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl">
              👤
            </div>
            <div className="flex-1">
              <h1 className="text-white font-bold text-lg">张建国</h1>
              <p className="text-white/70 text-sm">北京 · 佛教</p>
            </div>
            <div className="text-right space-y-1">
              <div>
                <div className="text-white/60 text-[10px]">规划完成度</div>
                <div className="text-white font-bold text-lg">{progress}%</div>
              </div>
              <button
                onClick={() => setCurrentPage('points')}
                className="flex items-center gap-1 bg-[#C9A962]/20 border border-[#C9A962]/40 rounded-full px-2 py-0.5"
              >
                <Award className="w-3 h-3 text-[#C9A962]" />
                <span className="text-[#C9A962] text-xs font-bold">{treePoints}</span>
                <span className="text-white/50 text-[10px]">积分</span>
              </button>
            </div>
          </div>
        </div>

        <div className="px-5 -mt-5">
          {/* 规划完成度进度卡 */}
          <div className="bg-white rounded-2xl shadow-sm p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-700">临终规划进度</span>
              <span className="text-xs text-[#2E4E7E] font-medium">{doneCount}/{planItems.length} 已完成</span>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-3">
              <div
                className="h-full bg-gradient-to-r from-[#2E4E7E] to-[#C9A962] rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {planItems.map(p => (
                <span
                  key={p.label}
                  className={`text-xs px-2 py-1 rounded-full ${p.done ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}
                >
                  {p.done ? '✓ ' : ''}{p.label}
                </span>
              ))}
            </div>
          </div>

          {/* 我的服务 */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-4">
            <div className="px-4 pt-3 pb-1">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">我的服务</p>
            </div>
            <div
              onClick={() => setCurrentPage('orders')}
              className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Package className="w-5 h-5 text-[#2E4E7E]" />
                <span className="text-gray-800">我的订单</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full">1 进行中</span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
            <div
              onClick={() => setCurrentPage('device')}
              className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Activity className="w-5 h-5 text-[#2E4E7E]" />
                <span className="text-gray-800">智能监护设备</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-green-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />已连接
                </span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
            <div
              onClick={() => setCurrentPage('service-custom')}
              className="flex items-center justify-between p-4 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#2E4E7E]" />
                <span className="text-gray-800">身后事方案</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
          </div>

          {/* 规划管理 */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-4">
            <div className="px-4 pt-3 pb-1">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">规划管理</p>
            </div>
            <div
              onClick={() => setCurrentPage('checklist')}
              className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-[#2E4E7E]" />
                <span className="text-gray-800">生前清单</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">{checklistItems.filter(i => i.isCompleted).length}/{checklistItems.length}</span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
            <div
              onClick={() => setCurrentPage('planning')}
              className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#2E4E7E]" />
                <span className="text-gray-800">临终规划</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
            <div
              onClick={() => { setPrevPage(currentPage); setCurrentPage('legacy') }}
              className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Image className="w-5 h-5 text-[#2E4E7E]" />
                <span className="text-gray-800">数字遗产</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">{legacyItems.length} 项</span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
            <div
              onClick={() => setCurrentPage('memorial')}
              className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Heart className="w-5 h-5 text-[#2E4E7E]" />
                <span className="text-gray-800">纪念馆</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">{memorials.length} 个</span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
            <div
              onClick={() => setCurrentPage('family-tree')}
              className="flex items-center justify-between p-4 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <GitBranch className="w-5 h-5 text-[#2E4E7E]" />
                <span className="text-gray-800">AI族谱</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
          </div>

          {/* 设置 */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-4">
            <div className="px-4 pt-3 pb-1">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">设置</p>
            </div>
            <div
              onClick={() => setCurrentPage('points')}
              className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-[#C9A962]" />
                <div>
                  <span className="text-gray-800">生命积分中心</span>
                  <p className="text-xs text-gray-400">互助赚积分，兑换殡葬服务优惠</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-[#C9A962]">{treePoints}</span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
            <div
              onClick={() => setCurrentPage('privacy')}
              className="flex items-center justify-between p-4 border-b border-gray-50 cursor-pointer active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-[#2E4E7E]" />
                <div>
                  <span className="text-gray-800">隐私保护</span>
                  <p className="text-xs text-gray-400">身后数据处理与账号注销</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
            {/* 哀伤保护模式 */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Heart className="w-5 h-5 text-pink-400" />
                <div>
                  <span className="text-gray-800">哀伤保护模式</span>
                  <p className="text-xs text-gray-400">开启后界面更温和，减少刺激性内容</p>
                </div>
              </div>
              <button
                onClick={() => setGriefMode(v => !v)}
                className={`w-12 h-6 rounded-full transition-colors relative ${griefMode ? 'bg-pink-400' : 'bg-gray-200'}`}
              >
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${griefMode ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  
}

import { useAppContext } from '@/hooks/useAppContext'
import type { ServiceItem } from '@/types'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function HomePage() {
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

  const serviceGrid: ServiceItem[] = [
    { id: '1', title: '临终规划', icon: <Clock className="w-6 h-6" />, color: 'bg-blue-500' },
    { id: '2', title: '数字遗产', icon: <Image className="w-6 h-6" />, color: 'bg-purple-500' },
    { id: '3', title: '生命剧场', icon: <Video className="w-6 h-6" />, color: 'bg-pink-500' },
    { id: '4', title: '在线祭奠', icon: <Heart className="w-6 h-6" />, color: 'bg-green-500' },
    { id: '5', title: '周边服务', icon: <Navigation className="w-6 h-6" />, color: 'bg-teal-500' },
    { id: '6', title: '丧葬百科', icon: <BookOpen className="w-6 h-6" />, color: 'bg-indigo-500' },
  ]

  const renderServiceCard = (item: ServiceItem) => (
    <div
      key={item.id}
      onClick={() => handleServiceCardClick(item.id)}
      className="bg-white rounded-2xl p-4 shadow-sm flex flex-col items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform"
    >
      <div className={`${item.color} w-12 h-12 rounded-xl flex items-center justify-center text-white`}>
        {item.icon}
      </div>
      <span className="text-sm text-gray-700">{item.title}</span>
    </div>
  )

  return (
    <div className="pb-20">
      <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pb-4 pt-12 px-5 rounded-b-3xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-xl">
              💀
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">死了么</h1>
              <p className="text-white/70 text-xs">让告别成为生命的另一种开始</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
              <Search className="w-4 h-4 text-white" />
            </button>
            <button onClick={() => setCurrentPage('notifications')} className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center relative">
              <Bell className="w-4 h-4 text-white" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center">3</span>
            </button>
          </div>
        </div>

        <div
          onClick={() => setCurrentPage('device')}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 cursor-pointer active:scale-98 transition-transform"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-white/90 text-sm font-medium">智能监护</span>
            <span className="text-green-400 text-xs flex items-center gap-1">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              设备已连接
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">72</div>
                <div className="text-white/60 text-xs">心率</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">98%</div>
                <div className="text-white/60 text-xs">血氧</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">正常</div>
                <div className="text-white/60 text-xs">状态</div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <Smartphone className="w-4 h-4 text-white/60" />
              <span className="text-white/50 text-xs">点击管理</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 -mt-6 relative z-10">
        <div 
          className={`bg-gradient-to-br from-[#9C2B2B] to-[#7A2020] rounded-full h-16 flex items-center justify-center relative overflow-hidden ${isLongPressing ? 'scale-95' : ''}`}
          onMouseDown={handleLongPressStart}
          onMouseUp={handleLongPressEnd}
          onMouseLeave={handleLongPressEnd}
          onTouchStart={handleLongPressStart}
          onTouchEnd={handleLongPressEnd}
        >
          {isLongPressing && (
            <div 
              className="absolute inset-0 bg-white/20 transition-all duration-75"
              style={{ width: `${longPressProgress}%` }}
            />
          )}
          <span className="text-white font-medium text-sm relative z-10">
            {isLongPressing ? `${Math.round(longPressProgress)}%` : '长按启动一键入土'}
          </span>
        </div>
      </div>

      <div className="px-5 mt-6">
        <div className="grid grid-cols-3 gap-3">
          {serviceGrid.map(renderServiceCard)}
        </div>
      </div>

      <div className="px-5 mt-6">
        <div 
          className="bg-white rounded-2xl overflow-hidden shadow-sm"
          onClick={() => setExpandedSection(expandedSection === 'checklist' ? null : 'checklist')}
        >
          <div className="p-4 flex items-center justify-between bg-gradient-to-r from-[#2E4E7E] to-[#3D6A9E]">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-white" />
              <span className="text-white font-medium">生前清单</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white/80 text-sm">{checklistItems.filter(i => i.isCompleted).length}/{checklistItems.length}</span>
              {expandedSection === 'checklist' ? 
                <ChevronDown className="w-4 h-4 text-white" /> : 
                <ChevronRight className="w-4 h-4 text-white" />
              }
            </div>
          </div>
          
          {expandedSection === 'checklist' && (
            <div className="p-3 space-y-2">
              {checklistItems.map(item => (
                <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${item.isCompleted ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}>
                    {item.isCompleted && <Check className="w-3 h-3 text-white" />}
                  </div>
                  <div className="flex-1">
                    <div className={`text-sm ${item.isCompleted ? 'text-gray-400 line-through' : 'text-gray-800'}`}>{item.title}</div>
                    <div className="text-xs text-gray-400">{item.dueDate}</div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    item.priority === 'high' ? 'bg-red-100 text-red-600' :
                    item.priority === 'normal' ? 'bg-blue-100 text-blue-600' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {item.priority === 'high' ? '紧急' : item.priority === 'normal' ? '普通' : '延期'}
                  </span>
                </div>
              ))}
              <button 
                onClick={(e) => { e.stopPropagation(); setCurrentPage('checklist'); }}
                className="w-full py-3 text-[#2E4E7E] text-sm font-medium"
              >
                查看全部清单
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="px-5 mt-6 pb-6">
        <div className="grid grid-cols-2 gap-3">
          <div 
            onClick={() => { setPrevPage(currentPage); setCurrentPage('legacy') }}
            className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-4 text-white"
          >
            <Image className="w-6 h-6 mb-2" />
            <div className="font-medium">数字遗产</div>
            <div className="text-xs text-white/80 mt-1">管理您的数字资产</div>
          </div>
          <div 
            onClick={() => setCurrentPage('memorial')}
            className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-4 text-white"
          >
            <Heart className="w-6 h-6 mb-2" />
            <div className="font-medium">纪念馆</div>
            <div className="text-xs text-white/80 mt-1">创建永恒纪念空间</div>
          </div>
        </div>
      </div>
    </div>
  
  )
}

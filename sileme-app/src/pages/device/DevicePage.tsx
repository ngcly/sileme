import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function DevicePage() {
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
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('home')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-xl">智能设备管理</h1>
        </div>
        <p className="text-white/70 text-sm mt-2">绑定监测设备，守护生命安全</p>
      </div>

      <div className="p-5 space-y-4">
        {/* 已连接设备 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-4 flex items-center gap-2">
            <Wifi className="w-5 h-5 text-green-500" />
            已连接设备
          </h3>
          <div className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${deviceConnected ? 'border-green-200 bg-green-50' : 'border-gray-100 bg-gray-50'}`}>
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${deviceConnected ? 'bg-green-100' : 'bg-gray-100'}`}>
                <Smartphone className={`w-6 h-6 ${deviceConnected ? 'text-green-600' : 'text-gray-400'}`} />
              </div>
              <div>
                <div className="font-medium text-gray-800">Apple Watch Series 9</div>
                <div className="text-xs text-gray-400 mt-0.5">已绑定 · 32天</div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className={`text-xs px-2 py-1 rounded-full ${deviceConnected ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                {deviceConnected ? '在线' : '离线'}
              </span>
              <button
                onClick={() => setDeviceConnected(!deviceConnected)}
                className="text-xs text-red-400 mt-1"
              >
                {deviceConnected ? '断开' : '重连'}
              </button>
            </div>
          </div>

          <div className={`flex items-center justify-between p-4 rounded-xl border-2 mt-3 transition-all ${secondDevice ? 'border-green-200 bg-green-50' : 'border-dashed border-gray-200'}`}>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
                <Activity className="w-6 h-6 text-gray-400" />
              </div>
              <div>
                <div className="font-medium text-gray-500">小米手环 8 Pro</div>
                <div className="text-xs text-gray-400 mt-0.5">未绑定</div>
              </div>
            </div>
            <button
              onClick={() => setSecondDevice(!secondDevice)}
              className="text-xs px-3 py-1.5 bg-[#2E4E7E] text-white rounded-full"
            >
              {secondDevice ? '已绑定' : '绑定'}
            </button>
          </div>

          <button className="w-full mt-4 py-3 border-2 border-dashed border-[#2E4E7E] text-[#2E4E7E] rounded-xl text-sm flex items-center justify-center gap-2">
            <Plus className="w-4 h-4" />
            添加其他设备
          </button>
        </div>

        {/* 实时健康数据 */}
        {deviceConnected && (
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <h3 className="font-medium text-gray-800 mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-red-400" />
              实时健康数据
              <span className="text-xs text-gray-400 font-normal ml-auto">10秒前同步</span>
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: '心率', value: '72', unit: 'bpm', color: 'text-red-500', bg: 'bg-red-50' },
                { label: '血氧', value: '98', unit: '%', color: 'text-blue-500', bg: 'bg-blue-50' },
                { label: '步数', value: '6,842', unit: '步', color: 'text-green-500', bg: 'bg-green-50' },
              ].map(stat => (
                <div key={stat.label} className={`${stat.bg} rounded-xl p-3 text-center`}>
                  <div className={`text-xl font-bold ${stat.color}`}>{stat.value}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{stat.unit}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 死亡预警设置 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-1">死亡预警阈值</h3>
          <p className="text-xs text-gray-400 mb-4">连续无活动超过设定时长，系统将触发预警并通知紧急联系人</p>
          <div className="flex gap-2 flex-wrap">
            {[12, 24, 48, 72].map(h => (
              <button
                key={h}
                onClick={() => setAlertThreshold(h)}
                className={`px-4 py-2 rounded-xl text-sm transition-all ${alertThreshold === h ? 'bg-[#9C2B2B] text-white' : 'bg-gray-100 text-gray-600'}`}
              >
                {h}小时
              </button>
            ))}
          </div>
          <div className="mt-4 bg-amber-50 rounded-xl p-3 border border-amber-200">
            <p className="text-xs text-amber-700">
              ⚠️ 当前设置：连续 <span className="font-bold">{alertThreshold}</span> 小时无生命体征将触发预警。触发后紧急联系人需在 <span className="font-bold">72小时内</span>确认，方可正式启动身后事流程。
            </p>
          </div>
        </div>

        {/* 紧急联系人预览 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-gray-800">通知顺序</h3>
            <button onClick={() => setCurrentPage('contacts')} className="text-xs text-[#2E4E7E]">管理</button>
          </div>
          <div className="space-y-2">
            {emergencyContacts.map((c, i) => (
              <div key={c.id} className="flex items-center gap-3 py-2">
                <div className="w-7 h-7 bg-[#2E4E7E]/10 rounded-full flex items-center justify-center text-[#2E4E7E] text-xs font-bold">{i + 1}</div>
                <span className="text-sm text-gray-700">{c.name}</span>
                <span className="text-xs text-gray-400">{c.relationship}</span>
                <span className="text-xs text-gray-400 ml-auto">{c.phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  
  )
}

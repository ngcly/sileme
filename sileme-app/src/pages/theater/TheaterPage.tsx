import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function TheaterPage() {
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
const memories = memorials.length > 0 ? memorials : [
      { id: 'demo', name: '张建国', birthDate: '1950-03-12', deathDate: '2024-11-05', avatar: '👴', biography: '' }
    ]
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gradient-to-b from-pink-700 to-pink-600 pt-12 pb-6 px-5">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setCurrentPage('home')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">生命剧场</h1>
          </div>
          <p className="text-white/80 text-sm">AI 将照片与记忆编织成永恒的故事</p>
        </div>
        <div className="p-5 space-y-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="font-medium text-gray-800 mb-3">选择主角</h3>
            <div className="flex gap-3 overflow-x-auto pb-1">
              {memories.map(m => (
                <div key={m.id} className="flex flex-col items-center gap-1 shrink-0">
                  <div className="w-14 h-14 bg-pink-100 rounded-full flex items-center justify-center text-2xl border-2 border-pink-300">
                    {m.avatar}
                  </div>
                  <span className="text-xs text-gray-600 whitespace-nowrap">{m.name}</span>
                </div>
              ))}
              <div
                onClick={() => setCurrentPage('memorial')}
                className="flex flex-col items-center gap-1 shrink-0 cursor-pointer"
              >
                <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center border-2 border-dashed border-gray-300">
                  <Plus className="w-5 h-5 text-gray-400" />
                </div>
                <span className="text-xs text-gray-400">添加</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h3 className="font-medium text-gray-800 mb-3">选择风格</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { style: '温情纪录片', desc: 'AI 自动剪辑家庭照片，配乐讲述', icon: '🎬', color: 'bg-amber-50 border-amber-200' },
                { style: '弹幕互动回忆', desc: '亲友实时发送弹幕悼念留言', icon: '💬', color: 'bg-blue-50 border-blue-200' },
                { style: 'AI 数字分身', desc: '生成数字分身用于告别仪式', icon: '🤖', color: 'bg-purple-50 border-purple-200' },
                { style: '生命时间线', desc: '重要节点可视化人生地图', icon: '🗺️', color: 'bg-green-50 border-green-200' },
              ].map((s, i) => (
                <div key={i} className={`rounded-xl p-3 border ${s.color} cursor-pointer active:scale-95 transition-transform`}>
                  <div className="text-xl mb-1">{s.icon}</div>
                  <div className="text-sm font-medium text-gray-800">{s.style}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl p-5 text-white">
            <div className="text-lg font-bold mb-1">AI 生成预览</div>
            <p className="text-sm text-white/80 mb-4">上传照片后，AI 将在 5 分钟内生成专属生命故事短片</p>
            <div className="flex gap-3">
              <button className="flex-1 py-2.5 bg-white/20 rounded-xl text-sm font-medium">
                上传照片
              </button>
              <button
                onClick={() => setCurrentPage('vigil')}
                className="flex-1 py-2.5 bg-white rounded-xl text-sm font-medium text-pink-600"
              >
                查看范例
              </button>
            </div>
          </div>
        </div>
      </div>
    )
}

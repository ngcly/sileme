import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function MemorialOnlinePage() {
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
const offerings = ['鲜花', '香烛', '水果', '酒水', '纸钱', '点心']
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('home')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">在线祭奠</h1>
          </div>
          <p className="text-white/70 text-sm mt-2">跨越距离，守护思念</p>
        </div>

        {/* AR扫墓系统 */}
        <div className="mx-5 mt-5">
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-[#1a3a5c] to-[#2E4E7E] p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Smartphone className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-white font-medium">AR扫墓系统</div>
                <div className="text-white/70 text-xs">虚实融合·沉浸祭扫</div>
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 text-[#2E4E7E]" />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-800">虚实融合导航</div>
                  <div className="text-xs text-gray-500 mt-0.5">接入百度/高德地图，扫描墓区实景即可叠加显示虚拟墓碑，精准定位墓位</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Video className="w-4 h-4 text-purple-500" />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-800">3D全息影像</div>
                  <div className="text-xs text-gray-500 mt-0.5">点击虚拟墓碑即可查看逝者生平故事，观看AI生成的3D全息纪念影像</div>
                </div>
              </div>
              <button
                onClick={() => { setArOriginTab(activeTab); setActiveTab('soul'); setCurrentPage('soul'); setArPurpose('sweep'); setShowARView(true); }}
                className="w-full py-3 bg-[#2E4E7E] text-white rounded-xl font-medium text-sm active:scale-95 transition-transform flex items-center justify-center gap-2"
              >
                <Smartphone className="w-4 h-4" /> 开启AR扫墓
              </button>
            </div>
          </div>
        </div>

        {/* 远程祭扫协议 */}
        <div className="mx-5 mt-4">
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-[#7a4a1a] to-[#C9A962] p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <HeartHandshake className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-white font-medium">远程祭扫协议</div>
                <div className="text-white/70 text-xs">代执行实体祭扫服务</div>
              </div>
              <span className="ml-auto text-[10px] bg-white/20 text-white px-2 py-0.5 rounded-full">300+ 公墓合作</span>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Package className="w-4 h-4 text-amber-500" />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-800">购买虚拟贡品</div>
                  <div className="text-xs text-gray-500 mt-0.5">合作方工作人员代执行实体祭扫，包含摆放鲜花、擦拭墓碑等标准服务</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Wifi className="w-4 h-4 text-green-500" />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-800">LBS打卡 + 视频直播</div>
                  <div className="text-xs text-gray-500 mt-0.5">服务完成后通过位置打卡与实时视频直播向您确认，全程可追溯</div>
                </div>
              </div>

              {/* 贡品选择 */}
              <div className="pt-1">
                <div className="text-sm font-medium text-gray-700 mb-2">选择贡品</div>
                <div className="grid grid-cols-3 gap-2">
                  {offerings.map(o => (
                    <div key={o} className="flex flex-col items-center gap-1 p-2 bg-amber-50 rounded-xl active:scale-95 transition-transform cursor-pointer">
                      <span className="text-2xl">{o === '鲜花' ? '🌸' : o === '香烛' ? '🕯️' : o === '水果' ? '🍎' : o === '酒水' ? '🍶' : o === '纸钱' ? '📜' : '🍰'}</span>
                      <span className="text-xs text-gray-600">{o}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full py-3 bg-[#C9A962] text-white rounded-xl font-medium text-sm active:scale-95 transition-transform flex items-center justify-center gap-2">
                <HeartHandshake className="w-4 h-4" /> 预约代祭服务
              </button>
            </div>
          </div>
        </div>
      </div>
    )
}

import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function NotificationsPage() {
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
const systemNotifs = [
      { id: 's1', icon: '📋', title: '遗嘱已安全保存', body: '您的遗嘱文件已加密存储，版本号 v3', time: '10分钟前', read: false },
      { id: 's2', icon: '🛡️', title: '数字遗产同步完成', body: '已同步 5 项数字资产至安全保险库', time: '2小时前', read: false },
      { id: 's3', icon: '📦', title: '服务订单状态更新', body: '您的临终规划服务已进入审核阶段', time: '昨天 14:30', read: true },
      { id: 's4', icon: '🎁', title: '积分到账通知', body: '完成每日签到，获得 +10 积分', time: '昨天 09:00', read: true },
      { id: 's5', icon: '🔔', title: '清单待办提醒', body: '您有 2 项人生清单即将到期，请及时处理', time: '3天前', read: true },
    ]
    const socialNotifs = [
      { id: 'c1', avatar: '🌸', name: '灵魂匹配', title: '发现新的灵魂伴侣', body: '「林晓晨」与您的人生轨迹匹配度达 87%，快去打个招呼吧', time: '5分钟前', read: false },
      { id: 'c2', avatar: '🕯️', name: '在线追思会', title: '追思会即将开始', body: '「明月追思专场」将于今晚 20:00 开播，已有 42 人预约', time: '30分钟前', read: false },
      { id: 'c3', avatar: '✨', name: 'AR涂鸦墓碑', title: '有人为您留言', body: '「王浩然」在人民公园的虚拟墓碑上留下了语音祝福', time: '1小时前', read: true },
      { id: 'c4', avatar: '🐱', name: '转生模拟器', title: '转生报告已更新', body: '您的最新投胎报告已生成，命运指数发生变化', time: '昨天 18:22', read: true },
      { id: 'c5', avatar: '📜', name: '人生剧本工坊', title: '剧本获得新解密', body: '您的「唐代行者」剧本在西安坐标被解密 +1 次', time: '2天前', read: true },
    ]
    const list = notifTab === 'system' ? systemNotifs : socialNotifs
    const unreadSystem = systemNotifs.filter(n => !n.read).length
    const unreadSocial = socialNotifs.filter(n => !n.read).length

    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('home')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl flex-1">消息通知</h1>
            <button className="text-white/60 text-xs">全部已读</button>
          </div>
          {/* Tab 切换 */}
          <div className="flex gap-2 mt-4">
            {([['system', '系统通知', unreadSystem], ['social', '灵魂社交', unreadSocial]] as const).map(([key, label, count]) => (
              <button
                key={key}
                onClick={() => setNotifTab(key)}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${notifTab === key ? 'bg-white text-[#2E4E7E]' : 'bg-white/20 text-white/70'}`}
              >
                {label}
                {count > 0 && (
                  <span className={`w-4 h-4 rounded-full text-[10px] flex items-center justify-center ${notifTab === key ? 'bg-red-500 text-white' : 'bg-white/30 text-white'}`}>{count}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {list.map(n => (
            <div key={n.id} className={`flex items-start gap-4 px-5 py-4 ${!n.read ? 'bg-white' : 'bg-gray-50'}`}>
              <div className="w-11 h-11 rounded-2xl bg-[#2E4E7E]/10 flex items-center justify-center text-xl flex-shrink-0">
                {'avatar' in n ? n.avatar : n.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-medium text-gray-800">{n.title}</span>
                    {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />}
                  </div>
                  <span className="text-xs text-gray-400 flex-shrink-0">{n.time}</span>
                </div>
                {'name' in n && <div className="text-xs text-[#2E4E7E] mt-0.5">{n.name}</div>}
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">{n.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
}

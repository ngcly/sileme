import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function PointsPage() {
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
const earnTasks = [
      { id: 'daily-checkin', icon: '📅', title: '每日签到', desc: '每天打开 App 签到', pts: 5, type: '每日' },
      { id: 'counsel-other', icon: '💬', title: '心理援助他人', desc: '在社区回复一位求助用户', pts: 30, type: '社区互助' },
      { id: 'fill-will', icon: '📝', title: '完善遗嘱', desc: '填写并保存遗嘱内容', pts: 50, type: '规划' },
      { id: 'fill-medical', icon: '🏥', title: '填写医疗意愿', desc: '完成医疗意愿表', pts: 50, type: '规划' },
      { id: 'vigil-candle', icon: '🕯️', title: '参与网络公祭', desc: '为他人点燃一根蜡烛', pts: 15, type: '社区互助' },
      { id: 'eco-plant', icon: '🌱', title: '生态葬浇水', desc: '在生态游戏中浇水', pts: 10, type: '每日' },
      { id: 'invite-family', icon: '👨‍👩‍👧', title: '邀请家人加入', desc: '成功邀请一位家人注册', pts: 100, type: '推广' },
      { id: 'share-article', icon: '📖', title: '分享生命百科', desc: '分享一篇文章给好友', pts: 20, type: '传播' },
    ]
    const redeemItems = [
      { pts: 100, title: '白事商城 ¥10 优惠券', icon: '🎫', color: 'bg-orange-50 border-orange-200', textColor: 'text-orange-700' },
      { pts: 300, title: '殡葬服务 9 折券', icon: '🎟️', color: 'bg-blue-50 border-blue-200', textColor: 'text-blue-700' },
      { pts: 500, title: '墓地维护一个月', icon: '🪦', color: 'bg-green-50 border-green-200', textColor: 'text-green-700' },
      { pts: 800, title: '升天宝免首期', icon: '✨', color: 'bg-purple-50 border-purple-200', textColor: 'text-purple-700' },
      { pts: 1000, title: '季度鲜花祭奠服务', icon: '💐', color: 'bg-pink-50 border-pink-200', textColor: 'text-pink-700' },
      { pts: 2000, title: '年度专属祭扫服务', icon: '🏆', color: 'bg-amber-50 border-amber-200', textColor: 'text-amber-700' },
    ]
    const categoryColors: Record<string, string> = {
      '每日': 'bg-green-100 text-green-700',
      '社区互助': 'bg-blue-100 text-blue-700',
      '规划': 'bg-purple-100 text-purple-700',
      '推广': 'bg-orange-100 text-orange-700',
      '传播': 'bg-pink-100 text-pink-700',
    }
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        {/* 顶部积分卡 */}
        <div className="bg-gradient-to-br from-[#2E4E7E] to-[#1a3358] pt-12 pb-8 px-5">
          <div className="flex items-center gap-3 mb-5">
            <button onClick={() => setCurrentPage('profile')} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">生命积分</h1>
          </div>
          <div className="bg-white/10 rounded-2xl p-5 border border-white/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm">当前积分</p>
                <div className="text-4xl font-bold text-[#C9A962] mt-1">{treePoints}</div>
                <p className="text-white/50 text-xs mt-1">积分越高，身后服务越优质</p>
              </div>
              <div className="text-right">
                <div className="text-white/60 text-xs mb-2">本月已获</div>
                <div className="text-xl font-bold text-white">+{completedTasks.length * 25}</div>
                <button
                  onClick={() => setCurrentPage('eco-game')}
                  className="mt-2 text-xs px-3 py-1 bg-[#C9A962] text-white rounded-full"
                >
                  去种树 →
                </button>
              </div>
            </div>
            {/* 积分进度 */}
            <div className="mt-4">
              <div className="flex justify-between text-xs text-white/50 mb-1">
                <span>距下一等级</span>
                <span>{Math.max(0, 500 - treePoints)} 分</span>
              </div>
              <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#C9A962] rounded-full"
                  style={{ width: `${Math.min(100, (treePoints / 500) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-4">
          {/* 兑换区 */}
          <div>
            <h2 className="text-sm font-semibold text-gray-700 mb-3">积分兑换</h2>
            <div className="grid grid-cols-2 gap-3">
              {redeemItems.map((item, i) => {
                const canRedeem = treePoints >= item.pts
                return (
                  <div key={i} className={`rounded-2xl p-3 border ${item.color} relative overflow-hidden`}>
                    {!canRedeem && <div className="absolute inset-0 bg-white/60" />}
                    <div className="text-xl mb-1">{item.icon}</div>
                    <div className={`text-xs font-medium ${item.textColor} leading-tight`}>{item.title}</div>
                    <div className={`text-xs mt-1.5 font-bold ${canRedeem ? item.textColor : 'text-gray-400'}`}>{item.pts} 积分</div>
                    {canRedeem && (
                      <button
                        onClick={() => setTreePoints(p => p - item.pts)}
                        className={`mt-2 w-full py-1 text-xs font-medium rounded-lg bg-white/60 ${item.textColor}`}
                      >
                        立即兑换
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* 赚取任务 */}
          <div>
            <h2 className="text-sm font-semibold text-gray-700 mb-3">获取积分</h2>
            <div className="space-y-2">
              {earnTasks.map(task => {
                const done = completedTasks.includes(task.id)
                return (
                  <div key={task.id} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3">
                    <div className="text-2xl">{task.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-800">{task.title}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded ${categoryColors[task.type] || 'bg-gray-100 text-gray-500'}`}>{task.type}</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5 truncate">{task.desc}</p>
                    </div>
                    <div className="text-right shrink-0">
                      {done ? (
                        <span className="text-xs text-green-500 flex items-center gap-1"><Check className="w-3 h-3" />已完成</span>
                      ) : (
                        <button
                          onClick={() => {
                            setCompletedTasks(prev => [...prev, task.id])
                            setTreePoints(p => p + task.pts)
                          }}
                          className="text-xs px-3 py-1.5 bg-[#2E4E7E] text-white rounded-full"
                        >
                          +{task.pts}分
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 积分说明 */}
          <div className="bg-[#2E4E7E]/5 rounded-2xl p-4 border border-[#2E4E7E]/10">
            <h3 className="text-xs font-semibold text-[#2E4E7E] mb-2">积分制度说明</h3>
            <ul className="text-xs text-gray-500 space-y-1">
              <li>• 积分永久有效，不设清零规则</li>
              <li>• 社区互助类任务积分是普通任务的 2 倍</li>
              <li>• 帮助 10 位以上用户可解锁「守护者」称号，享受全年 9 折</li>
              <li>• 积分可与「升天宝」分期优惠叠加使用</li>
            </ul>
          </div>
        </div>
      </div>
    )
}

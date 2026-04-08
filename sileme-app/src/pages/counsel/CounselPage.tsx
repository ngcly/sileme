import { useAppContext } from '@/hooks/useAppContext'
import { counselors, supportGroups, selfHelpTools, emotionOptions } from '@/mock/soul'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function CounselPage() {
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
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* 顶部 */}
      <div className="bg-gradient-to-b from-[#9C2B2B] to-[#9C2B2B]/80 pt-12 pb-6 px-5">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => setCurrentPage('encyclopedia')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-xl">心理援助</h1>
        </div>
        <p className="text-white/80 text-sm">专业悲伤疗愈，陪您走过至暗时刻</p>
      </div>

      {/* 情绪评估 */}
      <div className="mx-5 -mt-3 bg-white rounded-2xl shadow-sm p-4 mb-4">
        <p className="text-gray-700 font-medium text-sm mb-3">今天，您感觉怎么样？</p>
        <div className="flex justify-between">
          {emotionOptions.map(e => (
            <button
              key={e.label}
              onClick={() => setCounselEmotion(counselEmotion === e.label ? '' : e.label)}
              className={`flex flex-col items-center gap-1 px-2 py-1.5 rounded-xl transition-colors ${counselEmotion === e.label ? 'bg-[#9C2B2B]/10' : ''}`}
            >
              <span className="text-2xl">{e.emoji}</span>
              <span className={`text-xs ${counselEmotion === e.label ? 'text-[#9C2B2B] font-medium' : 'text-gray-400'}`}>{e.label}</span>
            </button>
          ))}
        </div>
        {counselEmotion && (() => {
          const matched = emotionOptions.find(e => e.label === counselEmotion)
          return matched ? (
            <div className="mt-3 bg-[#9C2B2B]/5 rounded-xl p-3">
              <p className="text-[#9C2B2B] text-xs leading-relaxed">{matched.tip}</p>
            </div>
          ) : null
        })()}
      </div>

      {/* 危机热线 */}
      <div className="mx-5 mb-4 bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
          <Phone className="w-5 h-5 text-red-500" />
        </div>
        <div className="flex-1">
          <div className="text-red-700 font-medium text-sm">24小时危机援助热线</div>
          <div className="text-red-500 font-bold text-lg">400-161-9995</div>
        </div>
        <button className="bg-red-500 text-white text-sm px-4 py-2 rounded-xl font-medium">拨打</button>
      </div>

      {/* Tabs */}
      <div className="flex mx-5 mb-4 bg-white rounded-2xl shadow-sm p-1 gap-1">
        {([
          { key: 'consult', label: '在线咨询' },
          { key: 'tools',   label: '自助工具' },
          { key: 'groups',  label: '支持小组' },
        ] as const).map(t => (
          <button
            key={t.key}
            onClick={() => setCounselActiveTab(t.key)}
            className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${counselActiveTab === t.key ? 'bg-[#9C2B2B] text-white' : 'text-gray-500'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 在线咨询 tab */}
      {counselActiveTab === 'consult' && (
        <div className="px-5 space-y-3">
          {counselors.map(c => (
            <div key={c.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-start gap-3">
                <div className="w-14 h-14 bg-rose-50 rounded-full flex items-center justify-center text-3xl flex-shrink-0">{c.emoji}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-gray-800">{c.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${c.isOnline ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                      {c.isOnline ? '● 在线' : '忙线'}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{c.specialty}</div>
                  <div className="flex items-center gap-1 mt-1.5">
                    {[1,2,3,4,5].map(s => (
                      <Star key={s} className={`w-3 h-3 ${s <= Math.floor(c.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
                    ))}
                    <span className="text-xs text-gray-500 ml-1">{c.rating} · 从业{c.experience} · {c.sessions}次</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => { setCounselingCounselorId(c.id); setCounselingMode('text'); setCounselingNote(''); setCounselingDone(false) }}
                  className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${c.isOnline ? 'bg-[#9C2B2B] text-white' : 'bg-gray-100 text-gray-400'}`}
                >
                  {c.isOnline ? '立即咨询' : '立即咨询'}
                </button>
                <button
                  onClick={() => { setCounselingCounselorId(c.id); setCounselingMode('text'); setCounselingNote(''); setCounselingDone(false) }}
                  className="flex-1 py-2 border border-[#9C2B2B] text-[#9C2B2B] rounded-xl text-sm font-medium"
                >
                  预约咨询
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 自助工具 tab */}
      {counselActiveTab === 'tools' && (
        <div className="px-5 space-y-3">
          {selfHelpTools.map((tool, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 ${tool.color.split(' ')[0]}`}>
                {tool.emoji}
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-800">{tool.title}</div>
                <div className="text-gray-400 text-xs mt-0.5 leading-relaxed">{tool.desc}</div>
                <div className={`text-xs mt-1 font-medium ${tool.color.split(' ')[1]}`}>⏱ {tool.duration}</div>
              </div>
              <button className="w-16 py-2 bg-gray-50 text-gray-600 rounded-xl text-xs font-medium flex-shrink-0">
                开始
              </button>
            </div>
          ))}
          {/* 推荐文章 */}
          <h3 className="font-medium text-gray-700 pt-2">疗愈文章</h3>
          {[
            { emoji: '💙', title: '如何走过丧亲之痛：悲伤的五个阶段', reads: '4.2k', tag: '悲伤疗愈' },
            { emoji: '🤝', title: '临终关怀：陪伴生命最后一段旅程', reads: '3.1k', tag: '临终关怀' },
            { emoji: '👶', title: '儿童如何理解死亡：给父母的指南', reads: '2.8k', tag: '生命教育' },
            { emoji: '🧘', title: '正念冥想：缓解丧亲后的焦虑与抑郁', reads: '2.3k', tag: '心理健康' },
          ].map((a, i) => (
            <div key={i} className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">{a.emoji}</div>
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-800 leading-tight">{a.title}</div>
                <div className="text-xs text-gray-400 mt-1">{a.tag} · {a.reads} 阅读</div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
            </div>
          ))}
        </div>
      )}

      {/* 支持小组 tab */}
      {counselActiveTab === 'groups' && (
        <div className="px-5 space-y-3">
          <p className="text-gray-400 text-xs">加入小组，与有相同经历的人互相支持</p>
          {supportGroups.map(g => (
            <div key={g.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center text-2xl flex-shrink-0">{g.emoji}</div>
                <div className="flex-1">
                  <div className="font-medium text-gray-800">{g.name}</div>
                  <div className="text-gray-400 text-xs mt-0.5 leading-relaxed">{g.desc}</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex gap-3 text-xs text-gray-400">
                  <span>👥 {g.members} 人</span>
                  <span>🕐 {g.meetTime}</span>
                </div>
                <button className="px-4 py-1.5 bg-[#9C2B2B] text-white text-xs rounded-xl font-medium">加入小组</button>
              </div>
            </div>
          ))}
          <div className="bg-[#9C2B2B]/5 rounded-2xl p-4 mt-2">
            <p className="text-[#9C2B2B] text-sm font-medium mb-1">💬 一对一倾诉</p>
            <p className="text-gray-500 text-xs leading-relaxed">如果您更希望私下倾诉，可以切换到「在线咨询」与专业咨询师一对一交流。</p>
          </div>
        </div>
      )}

      {/* 咨询预约弹窗 */}
      {counselingCounselorId && !counselingDone && (() => {
        const c = counselors.find(x => x.id === counselingCounselorId)
        if (!c) return null
        return (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-end">
            <div className="w-full bg-white rounded-t-3xl px-5 pt-4 pb-8">
              <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-gray-800 text-lg">发起咨询</h2>
                <button onClick={() => setCounselingCounselorId(null)} className="text-gray-400"><X className="w-5 h-5" /></button>
              </div>
              {/* 咨询师信息 */}
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-3 mb-4">
                <span className="text-2xl">{c.emoji}</span>
                <div>
                  <div className="font-medium text-gray-800 text-sm">{c.name}</div>
                  <div className="text-gray-400 text-xs">{c.specialty}</div>
                </div>
                <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${c.isOnline ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                  {c.isOnline ? '● 在线' : '忙线'}
                </span>
              </div>
              {/* 咨询方式 */}
              <p className="text-gray-500 text-sm mb-2">咨询方式</p>
              <div className="grid grid-cols-3 gap-2 mb-4">
                {([
                  { key: 'text' as const, label: '图文咨询', emoji: '💬' },
                  { key: 'video' as const, label: '视频咨询', emoji: '📹' },
                  { key: 'phone' as const, label: '电话咨询', emoji: '📞' },
                ]).map(m => (
                  <button
                    key={m.key}
                    onClick={() => setCounselingMode(m.key)}
                    className={`py-3 rounded-xl border text-sm flex flex-col items-center gap-1 transition-colors ${counselingMode === m.key ? 'bg-[#9C2B2B] border-[#9C2B2B] text-white' : 'border-gray-200 text-gray-600'}`}
                  >
                    <span>{m.emoji}</span>
                    <span className="text-xs">{m.label}</span>
                  </button>
                ))}
              </div>
              {/* 简述 */}
              <p className="text-gray-500 text-sm mb-2">简要描述您的困扰（可选）</p>
              <textarea
                value={counselingNote}
                onChange={e => setCounselingNote(e.target.value)}
                placeholder="例如：最近失去了亲人，情绪很低落..."
                rows={3}
                className="w-full border border-gray-200 rounded-xl p-3 text-sm text-gray-800 placeholder-gray-300 outline-none resize-none mb-4"
              />
              <button
                onClick={() => setCounselingDone(true)}
                className="w-full py-3 bg-[#9C2B2B] text-white rounded-xl font-medium"
              >
                {c.isOnline ? '立即开始咨询' : '提交预约申请'}
              </button>
            </div>
          </div>
        )
      })()}

      {/* 咨询成功 */}
      {counselingDone && (() => {
        const c = counselors.find(x => x.id === counselingCounselorId)
        if (!c) return null
        const modeLabel = { text: '图文咨询', video: '视频咨询', phone: '电话咨询' }[counselingMode]
        return (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-5">
            <div className="w-full bg-white rounded-3xl px-5 pt-8 pb-8 text-center">
              <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-500" />
              </div>
              <h2 className="font-bold text-gray-800 text-xl mb-1">
                {c.isOnline ? '咨询已连接' : '预约成功'}
              </h2>
              <p className="text-gray-500 text-sm mb-1">{c.name} · {modeLabel}</p>
              {!c.isOnline && <p className="text-gray-400 text-xs mb-6">咨询师将在24小时内与您联系确认时间</p>}
              {c.isOnline && <p className="text-gray-400 text-xs mb-6">咨询师已收到请求，请稍候片刻</p>}
              <button
                onClick={() => { setCounselingDone(false); setCounselingCounselorId(null) }}
                className="w-full py-3 bg-[#9C2B2B] text-white rounded-xl font-medium"
              >
                完成
              </button>
            </div>
          </div>
        )
      })()}
    </div>
  )
}

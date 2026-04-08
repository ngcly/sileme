import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function LegacyPage() {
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
      <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button onClick={() => { setLegacyFormOpen(false); setCurrentPage(prevPage) }} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">数字遗产</h1>
          </div>
          <span className="text-white/60 text-sm">{legacyItems.length} 项资产</span>
        </div>

        {/* 统计概览 */}
        <div className="grid grid-cols-3 gap-2">
          {['社交账号', '金融账户', '虚拟资产'].map(type => {
            const count = legacyItems.filter(i => i.type === type).length
            const meta = LEGACY_TYPE_META[type]
            return (
              <div key={type} className="bg-white/10 rounded-xl p-3 text-center">
                <div className="text-xl mb-0.5">{meta.emoji}</div>
                <div className="text-white font-bold text-lg leading-none">{count}</div>
                <div className="text-white/60 text-xs mt-0.5">{type}</div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="px-5 mt-4 space-y-4">
        {/* 分类筛选 */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {['全部', ...LEGACY_TYPES].map(cat => (
            <button
              key={cat}
              onClick={() => setLegacyFilter(cat)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs transition-all ${
                legacyFilter === cat ? 'bg-[#2E4E7E] text-white' : 'bg-white text-gray-600 shadow-sm'
              }`}
            >
              {cat === '全部' ? '全部' : `${LEGACY_TYPE_META[cat]?.emoji} ${cat}`}
            </button>
          ))}
        </div>

        {/* 新增/编辑表单 */}
        {legacyFormOpen && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border-2 border-purple-400">
            <h3 className="font-medium text-gray-800 mb-4">
              {legacyEditingId ? '编辑数字资产' : '添加数字资产'}
            </h3>
            <div className="space-y-3">
              {/* 资产类型 */}
              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">资产类型</label>
                <div className="flex flex-wrap gap-2">
                  {LEGACY_TYPES.map(t => (
                    <button
                      key={t}
                      onClick={() => setLegacyForm(f => ({ ...f, type: t }))}
                      className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                        legacyForm.type === t
                          ? 'bg-[#2E4E7E] text-white'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {LEGACY_TYPE_META[t]?.emoji} {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* 名称 + 账户 */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">资产名称 *</label>
                  <input
                    value={legacyForm.name}
                    onChange={e => setLegacyForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="微信 / 支付宝…"
                    className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">账户信息 *</label>
                  <input
                    value={legacyForm.account}
                    onChange={e => setLegacyForm(f => ({ ...f, account: e.target.value }))}
                    placeholder="手机号 / ID / 邮箱"
                    className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                  />
                </div>
              </div>

              {/* 继承方式 */}
              <div>
                <label className="text-xs text-gray-500 mb-1.5 block">继承方式</label>
                <div className="flex flex-wrap gap-2">
                  {LEGACY_METHODS.map(m => (
                    <button
                      key={m}
                      onClick={() => setLegacyForm(f => ({ ...f, method: m }))}
                      className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                        legacyForm.method === m
                          ? 'bg-purple-500 text-white'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* 继承人 */}
              <div>
                <label className="text-xs text-gray-500 mb-1 block">继承人姓名</label>
                <input
                  value={legacyForm.inheritTo}
                  onChange={e => setLegacyForm(f => ({ ...f, inheritTo: e.target.value }))}
                  placeholder="输入继承人或受赠人姓名"
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                />
              </div>

              {/* 密码提示 */}
              <div>
                <label className="text-xs text-gray-500 mb-1 block">密码提示（选填，不要填明文密码）</label>
                <input
                  value={legacyForm.passwordHint}
                  onChange={e => setLegacyForm(f => ({ ...f, passwordHint: e.target.value }))}
                  placeholder="例：生日后四位、宠物名字…"
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                />
              </div>

              {/* 备注 */}
              <div>
                <label className="text-xs text-gray-500 mb-1 block">备注（选填）</label>
                <textarea
                  value={legacyForm.notes}
                  onChange={e => setLegacyForm(f => ({ ...f, notes: e.target.value }))}
                  placeholder="其他需要交代的事项…"
                  rows={2}
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm resize-none outline-none"
                />
              </div>

              <div className="flex gap-3 pt-1">
                <button
                  onClick={() => { setLegacyFormOpen(false); setLegacyEditingId(null) }}
                  className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium"
                >
                  取消
                </button>
                <button
                  onClick={handleLegacySave}
                  disabled={!legacyForm.name.trim() || !legacyForm.account.trim()}
                  className="flex-1 py-3 bg-purple-500 text-white rounded-xl text-sm font-medium disabled:opacity-40"
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 资产列表 */}
        {filteredLegacy.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <div className="text-4xl mb-3">📭</div>
            <p className="text-sm">暂无{legacyFilter === '全部' ? '' : legacyFilter}资产</p>
          </div>
        )}

        {filteredLegacy.map(item => {
          const meta = LEGACY_TYPE_META[item.type] ?? LEGACY_TYPE_META['其他']
          return (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {/* 删除确认 */}
              {legacyDeleteId === item.id ? (
                <div className="p-4">
                  <p className="text-gray-700 text-sm text-center mb-3">
                    确认删除「{item.name}」？此操作不可恢复。
                  </p>
                  <div className="flex gap-3">
                    <button onClick={() => setLegacyDeleteId(null)} className="flex-1 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm">取消</button>
                    <button onClick={() => handleLegacyDelete(item.id)} className="flex-1 py-2.5 bg-red-500 text-white rounded-xl text-sm font-medium">确认删除</button>
                  </div>
                </div>
              ) : (
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    {/* 类型图标 */}
                    <div className={`w-12 h-12 ${meta.bg} rounded-xl flex items-center justify-center text-2xl flex-shrink-0`}>
                      {meta.emoji}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-gray-800">{item.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${meta.bg} ${meta.color}`}>{item.type}</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-0.5 truncate">账户：{item.account}</p>
                      <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                        <span className="text-xs bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full">{item.method}</span>
                        {item.inheritTo && (
                          <span className="text-xs text-gray-400">→ {item.inheritTo}</span>
                        )}
                      </div>
                      {item.passwordHint && (
                        <p className="text-xs text-amber-600 mt-1.5 flex items-center gap-1">
                          🔑 密码提示：{item.passwordHint}
                        </p>
                      )}
                      {item.notes && (
                        <p className="text-xs text-gray-400 mt-1">📝 {item.notes}</p>
                      )}
                    </div>

                    {/* 操作按钮 */}
                    <div className="flex flex-col gap-2 flex-shrink-0">
                      <button onClick={() => openLegacyEdit(item)} className="text-[#2E4E7E]">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button onClick={() => setLegacyDeleteId(item.id)} className="text-red-400">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}

        {/* 新增按钮 */}
        {!legacyFormOpen && (
          <button
            onClick={openLegacyAdd}
            className="w-full py-4 border-2 border-dashed border-purple-400 text-purple-500 rounded-2xl font-medium flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            添加数字资产
          </button>
        )}

        {/* 安全提示 */}
        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200">
          <h4 className="font-medium text-amber-800 mb-1 text-sm">🔒 安全说明</h4>
          <p className="text-xs text-amber-700">账户信息采用加密存储。请勿直接填写明文密码，建议使用密码提示。您可随时修改或删除资产记录。</p>
        </div>
      </div>
    </div>
  )
}

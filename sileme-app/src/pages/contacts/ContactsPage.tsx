import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function ContactsPage() {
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
      <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => { setContactFormOpen(false); setCurrentPage('planning') }} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-medium">紧急联系人</h1>
          </div>
          <span className="text-white/60 text-sm">{emergencyContacts.length} 人</span>
        </div>
      </div>

      <div className="p-5 space-y-3">
        <p className="text-xs text-gray-400">系统将按通知顺序联系紧急联系人，可上移调整顺序</p>

        {/* 新增/编辑表单 */}
        {contactFormOpen && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border-2 border-green-400">
            <h3 className="font-medium text-gray-800 mb-4">{contactEditingId ? '编辑联系人' : '新增联系人'}</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">姓名 *</label>
                  <input
                    value={contactForm.name}
                    onChange={e => setContactForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="联系人姓名"
                    className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">关系</label>
                  <input
                    value={contactForm.relationship}
                    onChange={e => setContactForm(f => ({ ...f, relationship: e.target.value }))}
                    placeholder="配偶/子女/父母…"
                    className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">手机号 *</label>
                <input
                  value={contactForm.phone}
                  onChange={e => setContactForm(f => ({ ...f, phone: e.target.value }))}
                  placeholder="11位手机号"
                  type="tel"
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">邮箱（选填）</label>
                <input
                  value={contactForm.email}
                  onChange={e => setContactForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="email@example.com"
                  type="email"
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                />
              </div>
              <button
                onClick={() => setContactForm(f => ({ ...f, isPrimary: !f.isPrimary }))}
                className={`w-full py-3 rounded-xl text-sm font-medium border-2 transition-all ${
                  contactForm.isPrimary ? 'border-red-400 bg-red-50 text-red-600' : 'border-gray-200 text-gray-500'
                }`}
              >
                {contactForm.isPrimary ? '✓ 已设为主要联系人' : '设为主要联系人'}
              </button>
              <div className="flex gap-3">
                <button
                  onClick={() => { setContactFormOpen(false); setContactEditingId(null) }}
                  className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium"
                >
                  取消
                </button>
                <button
                  onClick={handleContactSave}
                  disabled={!contactForm.name.trim() || !contactForm.phone.trim()}
                  className="flex-1 py-3 bg-green-500 text-white rounded-xl text-sm font-medium disabled:opacity-40"
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 联系人列表 */}
        {emergencyContacts.map((contact, index) => (
          <div key={contact.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {contactDeleteId === contact.id ? (
              <div className="p-4">
                <p className="text-gray-700 text-sm text-center mb-3">确认删除联系人「{contact.name}」？</p>
                <div className="flex gap-3">
                  <button onClick={() => setContactDeleteId(null)} className="flex-1 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm">取消</button>
                  <button onClick={() => handleContactDelete(contact.id)} className="flex-1 py-2.5 bg-red-500 text-white rounded-xl text-sm font-medium">确认删除</button>
                </div>
              </div>
            ) : (
              <div className="p-4">
                <div className="flex items-start gap-3">
                  {/* 序号/主要标识 */}
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold flex-shrink-0 ${
                    contact.isPrimary ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                  }`}>
                    {contact.isPrimary ? '主' : index + 1}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-gray-800">{contact.name}</span>
                      {contact.isPrimary && (
                        <span className="bg-red-100 text-red-600 text-xs px-2 py-0.5 rounded-full">主要联系人</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 mt-0.5">{contact.relationship}</p>
                    <p className="text-sm text-gray-600 mt-1">📱 {contact.phone}</p>
                    {contact.email && <p className="text-xs text-gray-400 mt-0.5">✉️ {contact.email}</p>}
                  </div>

                  {/* 操作按钮 */}
                  <div className="flex flex-col gap-2 ml-1">
                    <button onClick={() => openContactEdit(contact)} className="text-[#2E4E7E]">
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button onClick={() => setContactDeleteId(contact.id)} className="text-red-400">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 快捷操作行 */}
                <div className="flex gap-2 mt-3 pt-3 border-t border-gray-50">
                  {!contact.isPrimary && (
                    <button
                      onClick={() => handleContactSetPrimary(contact.id)}
                      className="flex-1 py-2 bg-red-50 text-red-500 rounded-xl text-xs font-medium"
                    >
                      设为主要
                    </button>
                  )}
                  {index > 0 && (
                    <button
                      onClick={() => handleContactMoveUp(contact.id)}
                      className="flex-1 py-2 bg-gray-100 text-gray-500 rounded-xl text-xs"
                    >
                      ↑ 上移顺序
                    </button>
                  )}
                  <button
                    onClick={() => openContactEdit(contact)}
                    className="flex-1 py-2 bg-[#2E4E7E]/10 text-[#2E4E7E] rounded-xl text-xs"
                  >
                    编辑
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* 新增按钮 */}
        {!contactFormOpen && (
          <button
            onClick={openContactAdd}
            className="w-full py-4 border-2 border-dashed border-green-400 text-green-600 rounded-2xl font-medium flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            添加紧急联系人
          </button>
        )}

        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200">
          <p className="text-sm text-blue-700">📋 建议至少设置 2-3 位联系人，并确保有一位直系亲属。</p>
        </div>
      </div>
    </div>
  
  )
}

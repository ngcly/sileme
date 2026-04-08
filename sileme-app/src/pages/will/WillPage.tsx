import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function WillPage() {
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
            <button onClick={() => { setWillFormOpen(false); setCurrentPage('planning') }} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-medium">遗嘱管理</h1>
          </div>
          <span className="text-white/60 text-sm">{wills.length} 份</span>
        </div>
      </div>

      <div className="p-5 space-y-4">

        {/* 新增/编辑表单 */}
        {willFormOpen && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border-2 border-[#2E4E7E]">
            <h3 className="font-medium text-gray-800 mb-4">
              {willEditingId ? '编辑遗嘱' : '新增遗嘱'}
            </h3>
            <div className="space-y-3">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">遗嘱标题</label>
                <input
                  value={willForm.title}
                  onChange={e => setWillForm(f => ({ ...f, title: e.target.value }))}
                  placeholder="例：主遗嘱、补充遗嘱…"
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none border border-transparent focus:border-[#2E4E7E]"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">遗嘱内容</label>
                <textarea
                  value={willForm.content}
                  onChange={e => setWillForm(f => ({ ...f, content: e.target.value }))}
                  placeholder="请详细描述您的财产分配意愿及其他遗嘱内容…"
                  rows={5}
                  className="w-full p-3 bg-gray-50 rounded-xl text-sm resize-none outline-none border border-transparent focus:border-[#2E4E7E]"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => { setWillFormOpen(false); setWillEditingId(null) }}
                  className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium"
                >
                  取消
                </button>
                <button
                  onClick={handleWillSave}
                  disabled={!willForm.title.trim() || !willForm.content.trim()}
                  className="flex-1 py-3 bg-[#2E4E7E] text-white rounded-xl text-sm font-medium disabled:opacity-40"
                >
                  保存
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 遗嘱列表 */}
        {wills.map(will => (
          <div key={will.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {/* 删除确认 */}
            {willDeleteId === will.id ? (
              <div className="p-5">
                <p className="text-gray-700 text-sm mb-4 text-center">确认删除《{will.title}》？此操作不可恢复。</p>
                <div className="flex gap-3">
                  <button onClick={() => setWillDeleteId(null)} className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl text-sm">取消</button>
                  <button onClick={() => handleWillDelete(will.id)} className="flex-1 py-3 bg-red-500 text-white rounded-xl text-sm font-medium">确认删除</button>
                </div>
              </div>
            ) : (
              <>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-medium text-gray-800">{will.title}</h3>
                        {will.isActive
                          ? <span className="bg-green-100 text-green-600 text-xs px-2 py-0.5 rounded-full">生效中</span>
                          : <span className="bg-gray-100 text-gray-400 text-xs px-2 py-0.5 rounded-full">未生效</span>
                        }
                        {will.blockchainStatus === 'verified' && (
                          <span className="bg-blue-50 text-blue-600 text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                            <span>⛓</span> 链上存证
                          </span>
                        )}
                        {will.blockchainStatus === 'pending' && (
                          <span className="bg-yellow-50 text-yellow-600 text-xs px-2 py-0.5 rounded-full">上链中…</span>
                        )}
                      </div>
                      <p className="text-xs text-gray-400 mt-1">
                        创建 {will.createdAt} · 更新 {will.updatedAt}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 ml-2">
                      <button onClick={() => openWillEdit(will)} className="text-[#2E4E7E]">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button onClick={() => setWillDeleteId(will.id)} className="text-red-400">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p
                    className={`text-sm text-gray-600 leading-relaxed ${willExpandId === will.id ? '' : 'line-clamp-2'}`}
                    onClick={() => setWillExpandId(willExpandId === will.id ? null : will.id)}
                  >
                    {will.content}
                  </p>
                  {will.content.length > 60 && (
                    <button
                      onClick={() => setWillExpandId(willExpandId === will.id ? null : will.id)}
                      className="text-xs text-[#2E4E7E] mt-1"
                    >
                      {willExpandId === will.id ? '收起' : '展开全文'}
                    </button>
                  )}
                </div>

                {will.blockchainStatus === 'verified' && will.blockchainTxHash && (
                  <div className="px-5 pb-3 text-xs text-gray-400 font-mono break-all">
                    TX: {will.blockchainTxHash}
                  </div>
                )}

                <div className="border-t border-gray-100 flex">
                  {!will.isActive && (
                    <button
                      onClick={() => handleWillToggleActive(will.id)}
                      className="flex-1 py-3 text-sm text-[#2E4E7E] font-medium"
                    >
                      设为生效遗嘱
                    </button>
                  )}
                  {(!will.blockchainStatus || will.blockchainStatus === 'none') && (
                    <button
                      onClick={() => handleWillBlockchain(will.id)}
                      className={`flex-1 py-3 text-sm text-blue-600 font-medium ${!will.isActive ? 'border-l border-gray-100' : ''}`}
                    >
                      ⛓ 区块链存证
                    </button>
                  )}
                  {will.blockchainStatus === 'pending' && (
                    <div className="flex-1 py-3 text-sm text-yellow-500 text-center">上链中…</div>
                  )}
                  {will.blockchainStatus === 'verified' && (
                    <div className="flex-1 py-3 text-sm text-blue-500 text-center">✓ 已上链存证</div>
                  )}
                </div>
              </>
            )}
          </div>
        ))}

        {/* 新增按钮 */}
        {!willFormOpen && (
          <button
            onClick={openWillAdd}
            className="w-full py-4 border-2 border-dashed border-[#2E4E7E] text-[#2E4E7E] rounded-2xl font-medium flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            添加新遗嘱
          </button>
        )}

        <div className="bg-yellow-50 rounded-2xl p-4 border border-yellow-200">
          <h4 className="font-medium text-yellow-800 mb-1">⚠️ 重要提示</h4>
          <p className="text-sm text-yellow-700">遗嘱需经公证才具法律效力，建议咨询专业律师。</p>
        </div>
      </div>
    </div>
  
  )
}

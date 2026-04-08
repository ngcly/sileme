import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function FamilyTreePage() {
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
const generations = [1, 2, 3, 4]
    const genLabels: Record<number, string> = { 1: '祖父母辈', 2: '父母辈', 3: '本人', 4: '子女辈' }
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-6 px-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button onClick={() => setCurrentPage('profile')} className="text-white">
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <h1 className="text-white font-bold text-xl">AI族谱</h1>
            </div>
            <button
              onClick={handleAiGenerate}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm transition-all ${
                aiGenerating ? 'bg-white/20 text-white/60' : 'bg-white/20 text-white active:scale-95'
              }`}
            >
              {aiGenerating ? (
                <>
                  <div className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  生成中…
                </>
              ) : (
                <>🤖 AI生成</>
              )}
            </button>
          </div>
          <p className="text-white/70 text-sm mt-2">记录家族传承，留存生命印记</p>
        </div>

        {/* 族谱可视化树形图 */}
        <div className="px-5 mt-5">
          <div className="bg-white rounded-2xl p-5 shadow-sm overflow-x-auto">
            <div className="min-w-[280px]">
              {generations.map(gen => {
                const members = familyMembers.filter(m => m.generation === gen)
                if (members.length === 0) return null
                return (
                  <div key={gen}>
                    <div className="text-xs text-gray-400 text-center mb-2">{genLabels[gen]}</div>
                    <div className="flex justify-center gap-3 mb-1">
                      {members.map(member => (
                        <div
                          key={member.id}
                          className={`flex flex-col items-center px-3 py-2 rounded-xl min-w-[64px] ${
                            member.isUser
                              ? 'bg-[#2E4E7E] text-white'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          <span className="text-xl">{member.isUser ? '👤' : gen <= 2 ? '👴' : '🧒'}</span>
                          <span className="text-xs font-medium mt-1 text-center leading-tight">{member.name}</span>
                          <span className={`text-[10px] mt-0.5 ${member.isUser ? 'text-white/70' : 'text-gray-400'}`}>
                            {member.relation}
                          </span>
                        </div>
                      ))}
                    </div>
                    {/* 连接线 */}
                    {gen < 4 && (
                      <div className="flex justify-center mb-2">
                        <div className="w-px h-5 bg-gray-300" />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* 成员列表 */}
        <div className="px-5 mt-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-gray-800">家族成员 ({familyMembers.length}人)</h3>
            <button
              onClick={() => setShowAddMember(!showAddMember)}
              className="flex items-center gap-1 text-[#2E4E7E] text-sm"
            >
              <Plus className="w-4 h-4" />
              添加成员
            </button>
          </div>

          {showAddMember && (
            <div className="bg-white rounded-2xl p-4 shadow-sm mb-3 space-y-3">
              <input
                value={newMemberName}
                onChange={e => setNewMemberName(e.target.value)}
                placeholder="姓名"
                className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
              />
              <div className="flex gap-2">
                {['祖父母辈(1)', '父母辈(2)', '兄弟姐妹(3)', '子女辈(4)'].map((label, i) => (
                  <button
                    key={i}
                    onClick={() => setNewMemberRelation(String(i + 1))}
                    className={`flex-1 py-2 rounded-xl text-xs transition-all ${
                      newMemberRelation === String(i + 1) ? 'bg-[#2E4E7E] text-white' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <button
                onClick={handleAddFamilyMember}
                className="w-full py-3 bg-[#2E4E7E] text-white rounded-xl text-sm font-medium"
              >
                确认添加
              </button>
            </div>
          )}

          <div className="space-y-2">
            {familyMembers.map(member => (
              <div key={member.id} className="bg-white rounded-xl px-4 py-3 shadow-sm flex items-center gap-3">
                <span className="text-xl">{member.isUser ? '👤' : member.generation <= 2 ? '👴' : '🧒'}</span>
                <div className="flex-1">
                  <span className="font-medium text-gray-800 text-sm">{member.name}</span>
                  <span className="text-gray-400 text-xs ml-2">{member.relation}</span>
                </div>
                <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full">
                  第{member.generation}代
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 导出按钮 */}
        <div className="px-5 mt-5">
          <button className="w-full py-4 bg-gradient-to-r from-[#C9A962] to-amber-500 text-white rounded-2xl font-medium flex items-center justify-center gap-2">
            <Save className="w-5 h-5" />
            导出族谱
          </button>
        </div>
      </div>
    )
}

import { useAppContext } from '@/hooks/useAppContext'
import type { PageType } from '@/types'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function EncyclopediaPage() {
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
          <h1 className="text-white font-bold text-xl">丧葬百科</h1>
        </div>
        <p className="text-white/70 text-sm mt-2">了解生命文化，规划从容未来</p>
      </div>

      <div className="p-5 pt-0">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-4">文化指南</h3>
          <div className="grid grid-cols-4 gap-3">
            {[
              { icon: <MapPin className="w-5 h-5" />, title: '文化地图', page: 'culture-map' as PageType },
              { icon: <BookOpen className="w-5 h-5" />, title: '地域风俗', page: 'customs' as PageType },
              { icon: <Shield className="w-5 h-5" />, title: '政策解读', page: 'policy' as PageType },
              { icon: <Users className="w-5 h-5" />, title: '民俗专家', page: 'expert' as PageType },
            ].map((item, i) => (
              <div
                key={i}
                onClick={() => {
                  if (item.page === 'culture-map') { setCultureMapRegion(null); setCultureMapProvince(null) }
                  if (item.page) setCurrentPage(item.page)
                }}
                className={`flex flex-col items-center gap-2 ${item.page ? 'cursor-pointer active:scale-95 transition-transform' : ''}`}
              >
                <div className="w-12 h-12 bg-[#2E4E7E]/10 rounded-xl flex items-center justify-center text-[#2E4E7E]">
                  {item.icon}
                </div>
                <span className="text-xs text-gray-600">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 pt-0">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-4">生命驿站</h3>
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: <Heart className="w-5 h-5" />, title: '心理援助', page: 'counsel' as PageType },
              { icon: <MapPin className="w-5 h-5" />, title: '周边服务', page: 'nearby' as PageType },
              { icon: <Smile className="w-5 h-5" />, title: '生命教育', page: 'life-edu' as PageType },
            ].map((item, i) => (
              <div
                key={i}
                onClick={() => item.page && setCurrentPage(item.page)}
                className={`flex flex-col items-center gap-2 ${item.page ? 'cursor-pointer active:scale-95 transition-transform' : ''}`}
              >
                <div className="w-12 h-12 bg-[#C9A962]/10 rounded-xl flex items-center justify-center text-[#C9A962]">
                  {item.icon}
                </div>
                <span className="text-xs text-gray-600">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 mt-5">
        <h3 className="font-medium text-gray-800 mb-3">热门推荐</h3>
        <div className="space-y-3">
          {[
            { title: '如何撰写一份有效的遗嘱', tag: '临终规划', views: '2.3k', content: '遗嘱是一个人对自己身后事的法律表达，是保护家人的最后礼物。\n\n一、遗嘱的法律形式\n\n根据《民法典》，遗嘱有五种法定形式：公证遗嘱、自书遗嘱、代书遗嘱、打印遗嘱、录音录像遗嘱。其中，公证遗嘱效力最高，自书遗嘱成本最低。\n\n二、撰写要点\n\n1. 明确列出所有财产：房产、存款、股票、保险、数字资产等；\n2. 指定每份财产的继承人及份额；\n3. 指定遗嘱执行人，负责实际执行；\n4. 注明日期和地点，亲笔签名。\n\n三、常见误区\n\n· 口头遗嘱除非在临终紧急情形，否则法律效力极弱；\n· 夫妻共同财产中，个人遗嘱只能处分自己的那一半；\n· 遗嘱未经公证不代表无效，但公证遗嘱最难被推翻。\n\n四、数字遗产补充\n\n建议在遗嘱附件中列明社交账号、加密货币钱包、云存储等数字资产的访问方式，并指定数字遗产执行人。' },
            { title: '各地丧葬习俗大盘点', tag: '文化指南', views: '1.8k', content: '中国幅员辽阔，各地丧葬习俗因地域、民族、宗教信仰不同而呈现出丰富多彩的面貌。\n\n【华北地区】\n北京、天津等地讲究"三七"与"五七"烧纸，丧期门口挂白布，出殡时有唢呐引路。近年火化已普及，但骨灰仍回乡安葬者甚多。\n\n【华南地区】\n潮汕地区保留精致的纸扎文化，纸扎品从豪宅、汽车到手机一应俱全；客家人重视"捡金"——数年后开棺将骨骸清洗装坛迁葬，视为对祖先的二次礼遇。\n\n【西南地区】\n四川道教氛围浓厚，"坐夜"守灵通宵达旦；云南部分少数民族有树葬、崖葬等特殊葬式。\n\n【藏区】\n天葬是藏传佛教的神圣仪式，将遗体献给神鹰，象征灵魂升天；地位崇高的活佛则行火葬，骨灰塑入佛塔供奉。\n\n随着城镇化加速，各地传统习俗正在与现代殡葬服务逐步融合。' },
            { title: '心理援助：面对失去挚爱', tag: '心理援助', views: '3.1k', content: '失去至亲是人生中最沉重的经历之一。哀伤是正常的，但在某些情况下需要专业支持。\n\n一、正常哀伤的表现\n\n哭泣、麻木、愤怒、内疚感、睡眠障碍、食欲下降——这些都是正常反应，通常在数周至数月内逐渐缓解。\n\n二、何时需要专业帮助\n\n· 哀伤持续超过6个月且无改善；\n· 出现伤害自己的念头；\n· 无法正常工作生活；\n· 用酒精或药物麻痹自己。\n\n三、自我照顾建议\n\n1. 允许自己悲伤，不要强迫"振作"；\n2. 维持基本生活规律（睡眠、饮食、运动）；\n3. 寻求家人或朋友的陪伴；\n4. 参加哀伤支持小组，与有类似经历的人交流；\n5. 必要时寻求心理咨询或药物辅助。\n\n四、关于孩子的哀伤\n\n孩子失去亲人的反应因年龄而异，不要回避或隐瞒，用简单诚实的语言解释死亡，维持日常规律给孩子安全感。' },
            { title: '数字遗产继承全攻略', tag: '数字遗产', views: '2.5k', content: '我们在数字世界积累了大量资产，这些"看不见的财富"同样需要传承规划。\n\n一、什么是数字遗产\n\n· 金融类：支付宝余额、理财账户、加密货币钱包；\n· 社交类：微信、微博、抖音账号及其粉丝资源；\n· 娱乐类：游戏账号、皮肤道具、会员权益；\n· 创作类：公众号、视频频道、版权内容；\n· 存储类：云盘、照片库、邮件归档。\n\n二、如何提前规划\n\n1. 建立数字资产清单，记录账号、密码提示、估值；\n2. 指定数字遗产执行人，最好是懂技术的家人或朋友；\n3. 在遗嘱中明确数字遗产的处置方式（继承、删除或捐赠）；\n4. 使用密码管理器，并将主密码安全托管。\n\n三、平台申请流程\n\n目前国内主流平台支持经公证的继承申请，需提供：死亡证明、亲属关系证明、公证书。处理周期约30-90个工作日。\n\n使用"死了么"APP的数字遗产功能，可一站式管理并提前授权执行人，大幅简化继承流程。' },
          ].map((article, i) => (
            <div
              key={i}
              onClick={() => { setSelectedArticle(article); setCurrentPage('article') }}
              className="bg-white rounded-xl p-4 shadow-sm flex items-center justify-between cursor-pointer active:scale-98 transition-transform"
            >
              <div>
                <div className="text-sm font-medium text-gray-800">{article.title}</div>
                <div className="text-xs text-gray-400 mt-1">{article.tag} · {article.views} 阅读</div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

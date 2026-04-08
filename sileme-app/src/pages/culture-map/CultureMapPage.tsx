import { useAppContext } from '@/hooks/useAppContext'
import { Heart, Search, Bell, Home, Sparkles, BookOpen, User, ChevronRight, ChevronDown, MapPin, Music, Image, Users, Plus, Check, Clock, Shield, Smile, Leaf, ShoppingCart, Video, HeartHandshake, FileText, Phone, Stethoscope, Plane, Save, X, Edit3, Smartphone, Zap, Tv, Star, Send, MessageCircle, Flame, Wifi, WifiOff, Activity, Package, GitBranch, Navigation, Award } from 'lucide-react'

export default function CultureMapPage() {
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
const regionsData = [
      {
        id: 'northeast', name: '东北', emoji: '🧊', color: 'bg-blue-500', textColor: 'text-blue-700', bg: 'bg-blue-50',
        desc: '满族萨满·朝鲜族礼仪',
        mapPos: { left: '68%', top: '6%' },
        provinces: [
          { name: '黑龙江', custom: '赫哲族有"鱼皮葬"传统，以鱼皮包裹遗体入土；满族萨满举行"跳神"送魂仪式，鼓声彻夜不停。' },
          { name: '吉林', custom: '朝鲜族保留传统五跪三叩首礼，亡者着传统白色寿衣，男女分开守灵。' },
          { name: '辽宁', custom: '沈阳汉族盛行唢呐开路出殡，锦州地区"摔老盆"习俗至今保留。' },
        ],
      },
      {
        id: 'north', name: '华北', emoji: '🏯', color: 'bg-teal-600', textColor: 'text-teal-700', bg: 'bg-teal-50',
        desc: '儒家礼制核心·京津冀',
        mapPos: { left: '55%', top: '20%' },
        provinces: [
          { name: '北京', custom: '八宝山是全国最具代表性的火葬场，火化后骨灰葬入公墓是主流；老北京讲究"出大殡"，仪仗队伍绵延数十米。' },
          { name: '天津', custom: '卫派文化影响下，丧事热闹不亚于喜事，出殡时锣鼓喧天；天后宫周边有专职"白事帮"承接服务。' },
          { name: '河北', custom: '冀南地区保留土葬习俗，讲究"停尸三日"；白洋淀渔民有"水路出殡"传统。' },
          { name: '山西', custom: '晋南运城等地讲究"大焰口"超度法事，请和尚道士连做三天三夜；晋中商帮文化影响下，丧葬排场极大。' },
          { name: '内蒙古', custom: '蒙古族传统为"野葬"——将遗体置于荒野任由飞禽走兽分食，视为魂归天地；王公贵族则行土葬秘墓，不立碑不封土。', locked: true, lockId: 'inner-mongolia-wild', requiredPts: 100 },
        ],
      },
      {
        id: 'northwest', name: '西北', emoji: '🏜️', color: 'bg-amber-600', textColor: 'text-amber-700', bg: 'bg-amber-50',
        desc: '丝路文化·伊斯兰葬俗',
        mapPos: { left: '10%', top: '12%' },
        provinces: [
          { name: '新疆', custom: '维吾尔族严格遵循伊斯兰教义，三日内必须下葬，禁止焚烧纸钱；哈萨克族传统为草原土葬，墓上建穹顶石屋。' },
          { name: '甘肃', custom: '临夏回族自治州是中国穆斯林人口最密集地区，葬礼全程阿訇诵经，亲友齐聚送别；敦煌地区有古老的岩洞壁画记录汉代葬俗。' },
          { name: '青海', custom: '藏族聚居区以天葬为主，塔葬仅限高僧活佛；土族有"扭达"头饰作为陪葬的传统。' },
          { name: '宁夏', custom: '回族自治区，穆斯林葬仪为主流：净身（水洗）→缠白布（克凡）→土葬（头朝麦加方向）；禁止任何纸钱祭祀。' },
          { name: '陕西', custom: '关中"打碗碗"习俗：出殡时长子在路口摔碎瓦碗，象征断绝与阴间联系；秦腔"哭丧调"悲壮凄美，由专业哭丧女演唱。' },
        ],
      },
      {
        id: 'east', name: '华东', emoji: '🌊', color: 'bg-sky-500', textColor: 'text-sky-700', bg: 'bg-sky-50',
        desc: '吴越文化·江南水乡',
        mapPos: { left: '72%', top: '42%' },
        provinces: [
          { name: '上海', custom: '城市化程度最高，火葬+骨灰盒+公墓是绝对主流；福寿园等高端生命纪念公园引领现代殡葬美学。' },
          { name: '江苏', custom: '苏北徐州仍有土葬习俗；苏南吴文化区"做七"仪式每七天一次，共做七轮；昆曲文化影响下有专业"丧曲"演唱团体。' },
          { name: '浙江', custom: '温州"做功德"道教超度仪式隆重，持续三至七天；宁波有将骨灰撒入东海的海葬传统；金华义乌商人重视"风水地"，不惜重金选穴。' },
          { name: '安徽', custom: '徽州古村落祠堂祭祀是核心，每逢清明族人聚集；皖北地区"推锅儿"习俗：出殡前用陶锅盛饭，摔碎以断阴阳界。' },
          { name: '山东', custom: '儒家文化影响最深，三年守孝在农村仍有保留；孔孟之乡曲阜的丧葬礼仪被列为非遗，完整呈现《礼记》所载仪制。' },
          { name: '福建', custom: '闽南"做功德"法事三至七天；客家人"捡金"（开棺洗骨再葬）是对祖先最高礼遇；妈祖信仰区渔民有"海葬"传统。' },
        ],
      },
      {
        id: 'central', name: '华中', emoji: '🏞️', color: 'bg-green-600', textColor: 'text-green-700', bg: 'bg-green-50',
        desc: '含湘西神秘赶尸文化',
        mapPos: { left: '52%', top: '50%' },
        provinces: [
          { name: '河南', custom: '中原是汉族丧葬礼仪发源地；豫东"吹鼓手"班子是核心，唢呐曲目从悲泣到欢快依时序演奏；郑州周边"纸马集"专营祭祀纸扎品。' },
          { name: '湖北', custom: '武汉有"丧鼓"打丧歌习俗，通宵达旦；土家族"撒尔嗬"是围棺起舞的丧葬歌舞，以欢庆形式送别长者。' },
          {
            name: '湖南', custom: '湖南丧葬融合汉、苗、土家多民族风俗，哭嫁与哭丧并重；长沙等地殡葬业发达，是中国殡仪车辆产业中心。',
            special: { id: 'xiangxi-corpse', name: '湘西赶尸秘术', requiredPts: 200,
              content: '赶尸（又称"行尸走路"）是湘西苗族巫文化的传奇习俗。\n\n据民间记载，赶尸人（又称"赶尸匠"或"移魂师"）可在夜间驱使死者遗体行走数百里，将客死他乡的游子送回故土安葬。\n\n【核心仪式】\n赶尸启程前，赶尸匠需在死者额头贴符咒，燃点特制香烛，口念苗族咒语。行路时死者戴宽檐斗笠遮面，双手伸前，赶尸匠在前方持铃铛引路，只走夜路、山路，遇人必绕道。\n\n【现代研究】\n多数学者认为赶尸是一种"借尸还乡"的商业服务：由挑夫秘密运输遗体，对外以"赶尸"说法保持神秘以避免盘查。湘西地形崎岖，此法比棺材运输更为灵活。\n\n【现状】\n真正意义上的赶尸仪式已消失，但湘西凤凰古城仍有民俗表演保留这一文化记忆。' }
          },
        ],
      },
      {
        id: 'southwest', name: '西南', emoji: '🏔️', color: 'bg-purple-600', textColor: 'text-purple-700', bg: 'bg-purple-50',
        desc: '多民族神秘葬俗集中地',
        mapPos: { left: '22%', top: '55%' },
        provinces: [
          { name: '四川', custom: '道教重镇，"坐夜"守灵通宵；川西坝子出殡时唢呐锣鼓震天，亲友自发跟随送行；都江堰青城山有道教葬仪传统。' },
          { name: '重庆', custom: '土家族"撒尔嗬"丧舞是国家级非遗，亲友围棺跳舞歌唱，以欢乐送别有德望的老人；渝东南苗族有"放蛊"等巫文化禁忌。' },
          { name: '贵州', custom: '苗族"牯藏节"每13年一次的大型祭祖仪式，宰杀水牛数十头；侗族有"停柩候葬"习俗，等待吉日才下葬，最长可停放数年。' },
          { name: '云南', custom: '纳西族东巴经文超度仪式由东巴（祭司）主持；傣族有佛教火葬与水葬并存；彝族"毕摩"祭司持特制经书念诵，引领亡灵归祖。' },
          {
            name: '西藏', custom: '藏传佛教认为人死后灵魂转世，遗体只是空壳；天葬、水葬、火葬、土葬、塔葬五种葬式依身份地位而定。',
            special: { id: 'tibet-sky-burial', name: '西藏天葬全程纪录', requiredPts: 300,
              content: '天葬（藏语：བྱ་གཏོར་，意为"喂鸟"）是藏传佛教最神圣的葬式，被视为肉身最后一次布施。\n\n【仪式流程】\n凌晨，家属将遗体以特定姿势捆绑，由天葬师（本觉）引领至天葬台。僧侣诵经超度，燃烧桑烟引来秃鹫（藏人称"达雅"，意为天使）。天葬师将遗体依序分解，确保遗体被完全带走——秃鹫带走越干净，象征亡者业障越轻，转世越顺。\n\n【禁忌】\n· 严禁外人拍照或围观\n· 非佛教徒及家属不得进入天葬台\n· 遗体必须在吉日（由喇嘛择定）后方可处理\n\n【现状与保护】\n天葬台通常位于高山僻静处，西藏自治区政府已立法保护这一传统，禁止商业化和旅游参观。目前仍有约60%的藏族人选择天葬。' }
          },
        ],
      },
      {
        id: 'south', name: '华南', emoji: '🌺', color: 'bg-rose-500', textColor: 'text-rose-700', bg: 'bg-rose-50',
        desc: '粤港澳殡葬文化圈',
        mapPos: { left: '58%', top: '72%' },
        provinces: [
          { name: '广东', custom: '潮汕纸扎文化全国之最，纸扎品从豪宅汽车到iPhone应有尽有；客家"捡金"（数年后开棺洗骨装坛迁葬）是对祖先二次礼遇；粤港澳华人圈盛行豪华殡仪服务。' },
          { name: '广西', custom: '壮族"二次葬"传统：初葬数年后开棺，将骨骸洗净装入陶坛（金坛）改葬；桂北瑶族有"砍牛祭祖"大型仪式，宰杀十数头水牛。' },
          { name: '海南', custom: '黎族"船形屋"文化影响葬仪，有"屋内葬"传统；三亚地区受佛教影响深，火化率较高；疍家渔民有将骨灰撒入南海的习俗。' },
        ],
      },
    ]

    const selectedRegionData = regionsData.find(r => r.id === cultureMapRegion)
    const selectedProvinceData = selectedRegionData?.provinces.find(p => p.name === cultureMapProvince)

    // ── 省份详情层 ──────────────────────────────────────────
    if (cultureMapProvince && selectedProvinceData) {
      const hasSpecial = 'special' in selectedProvinceData && selectedProvinceData.special
      const isUnlocked = hasSpecial && cultureUnlocked.includes((selectedProvinceData as typeof selectedProvinceData & { special?: { id: string } }).special!.id)
      const sp = hasSpecial ? (selectedProvinceData as typeof selectedProvinceData & { special: { id: string; name: string; requiredPts: number; content: string } }).special : null

      return (
        <div className="bg-gray-50 min-h-screen pb-20">
          <div className={`${selectedRegionData!.color} pt-12 pb-5 px-5`}>
            <div className="flex items-center gap-3 mb-1">
              <button onClick={() => setCultureMapProvince(null)} className="text-white">
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <span className="text-white/70 text-sm">{selectedRegionData!.name}</span>
              <span className="text-white/40 text-sm">/</span>
              <h1 className="text-white font-bold text-lg">{cultureMapProvince}</h1>
            </div>
          </div>
          <div className="p-5 space-y-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="font-medium text-gray-800 mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#2E4E7E]" />
                主要习俗
              </h3>
              <p className="text-sm text-gray-600 leading-7">{selectedProvinceData.custom}</p>
            </div>

            {sp && (
              <div className={`rounded-2xl overflow-hidden border-2 ${isUnlocked ? 'border-amber-300' : 'border-dashed border-gray-300'}`}>
                {isUnlocked ? (
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-lg">🔓</span>
                      <h3 className="font-bold text-amber-700">{sp.name}</h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-7 whitespace-pre-line">{sp.content}</p>
                  </div>
                ) : (
                  <div className="bg-gray-900/5 p-5 text-center">
                    <div className="text-3xl mb-2">🔒</div>
                    <h3 className="font-bold text-gray-700 mb-1">{sp.name}</h3>
                    <p className="text-xs text-gray-400 mb-4">此内容涉及敏感民俗文化，需消耗积分解锁</p>
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-3 ${treePoints >= sp.requiredPts ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-400'}`}>
                      <Award className="w-4 h-4" />
                      需要 {sp.requiredPts} 积分（当前 {treePoints} 分）
                    </div>
                    <button
                      disabled={treePoints < sp.requiredPts}
                      onClick={() => {
                        setTreePoints(p => p - sp.requiredPts)
                        setCultureUnlocked(prev => [...prev, sp.id])
                      }}
                      className={`w-full py-3 rounded-xl font-medium text-sm ${treePoints >= sp.requiredPts ? 'bg-amber-500 text-white active:scale-95 transition-transform' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                    >
                      {treePoints >= sp.requiredPts ? '消耗积分·立即解锁' : '积分不足，去赚取'}
                    </button>
                    {treePoints < sp.requiredPts && (
                      <button onClick={() => setCurrentPage('points')} className="mt-2 text-xs text-[#2E4E7E] underline">
                        前往积分中心
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {'locked' in selectedProvinceData && selectedProvinceData.locked && (
              <div className="bg-gray-100 rounded-2xl p-5 text-center">
                <div className="text-3xl mb-2">🔒</div>
                <p className="text-sm text-gray-500">此地区内容需要 {(selectedProvinceData as typeof selectedProvinceData & { requiredPts: number }).requiredPts} 积分解锁</p>
              </div>
            )}
          </div>
        </div>
      )
    }

    // ── 大区层 ──────────────────────────────────────────────
    if (cultureMapRegion && selectedRegionData) {
      return (
        <div className="bg-gray-50 min-h-screen pb-20">
          <div className={`${selectedRegionData.color} pt-12 pb-5 px-5`}>
            <div className="flex items-center gap-3 mb-1">
              <button onClick={() => setCultureMapRegion(null)} className="text-white">
                <ChevronRight className="w-5 h-5 rotate-180" />
              </button>
              <span className="text-2xl">{selectedRegionData.emoji}</span>
              <h1 className="text-white font-bold text-xl">{selectedRegionData.name}</h1>
            </div>
            <p className="text-white/70 text-sm">{selectedRegionData.desc}</p>
          </div>
          <div className="p-5 space-y-3">
            {selectedRegionData.provinces.map(prov => {
              const hasSpecial = 'special' in prov
              const isLocked = 'locked' in prov && prov.locked
              return (
                <div
                  key={prov.name}
                  onClick={() => !isLocked && setCultureMapProvince(prov.name)}
                  className={`bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3 ${!isLocked ? 'cursor-pointer active:bg-gray-50' : 'opacity-60'}`}
                >
                  <div className={`w-10 h-10 rounded-xl ${selectedRegionData.bg} flex items-center justify-center`}>
                    <span className={`text-sm font-bold ${selectedRegionData.textColor}`}>{prov.name[0]}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-800">{prov.name}</span>
                      {hasSpecial && (
                        <span className="text-[10px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                          🔒 神秘习俗
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{prov.custom}</p>
                  </div>
                  {!isLocked && <ChevronRight className="w-4 h-4 text-gray-300 shrink-0" />}
                  {isLocked && <Shield className="w-4 h-4 text-gray-300 shrink-0" />}
                </div>
              )
            })}
          </div>
        </div>
      )
    }

    // ── 全国地图层 ───────────────────────────────────────────
    return (
      <div className="bg-gray-50 min-h-screen pb-20">
        <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-5 px-5">
          <div className="flex items-center gap-3 mb-1">
            <button onClick={() => { setCultureMapRegion(null); setCultureMapProvince(null); setCurrentPage('encyclopedia') }} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <h1 className="text-white font-bold text-xl">文化地图</h1>
          </div>
          <p className="text-white/70 text-sm">点击大区深入探索 · 部分内容需积分解锁</p>
        </div>

        {/* 伪地图区域 */}
        <div className="relative mx-5 mt-4 bg-[#EAF2FF] rounded-2xl overflow-hidden border border-[#2E4E7E]/10" style={{ height: 280 }}>
          {/* 背景网格 */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle, #2E4E7E 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }} />
          <div className="relative w-full h-full">
            {/* 海洋背景提示 */}
            <span className="absolute bottom-3 right-3 text-[10px] text-[#2E4E7E]/30 font-medium">太平洋</span>
            <span className="absolute bottom-12 left-3 text-[10px] text-[#2E4E7E]/30 font-medium">印度洋</span>
            {regionsData.map(r => (
              <button
                key={r.id}
                onClick={() => setCultureMapRegion(r.id)}
                style={{ position: 'absolute', left: r.mapPos.left, top: r.mapPos.top }}
                className={`${r.color} rounded-xl px-2.5 py-1.5 shadow-md active:scale-95 transition-transform`}
              >
                <div className="flex items-center gap-1">
                  <span className="text-sm">{r.emoji}</span>
                  <span className="text-white text-xs font-bold whitespace-nowrap">{r.name}</span>
                </div>
                <div className="text-white/60 text-[9px] mt-0.5">{r.provinces.length} 省市</div>
              </button>
            ))}
          </div>
        </div>

        {/* 大区卡片列表 */}
        <div className="px-5 mt-4 space-y-2">
          <p className="text-xs text-gray-400 mb-2">全部大区 — 点击任意区域开始探索</p>
          <div className="grid grid-cols-2 gap-2">
            {regionsData.map(r => {
              const lockedCount = r.provinces.filter(p => 'special' in p).length
              return (
                <div
                  key={r.id}
                  onClick={() => setCultureMapRegion(r.id)}
                  className={`${r.bg} border border-current/10 rounded-2xl p-3 cursor-pointer active:scale-95 transition-transform`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">{r.emoji}</span>
                    <span className={`font-bold text-sm ${r.textColor}`}>{r.name}</span>
                  </div>
                  <p className={`text-xs ${r.textColor} opacity-70 leading-tight`}>{r.desc}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] text-gray-400">{r.provinces.length} 省市</span>
                    {lockedCount > 0 && (
                      <span className="text-[10px] bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded-full">
                        🔒 {lockedCount} 神秘内容
                      </span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
}

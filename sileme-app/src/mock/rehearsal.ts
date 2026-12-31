export const jobs = ['总导演', '交通', '司仪', '吃席']
export const cast = ['阿饼', '葱花', '大毛', '小满']
export const styles = [
  ['缺德喜剧', '请在笑出声前，先确认当事人也在笑。'],
  ['赛博朋克', '肉身已下线，弹窗问是否恢复上次会话。'],
  ['温柔欢送', '把喜欢的事再做一遍，散场一起走回家。'],
]
export const bans = ['不聊工作', '拒绝哭戏', '不搞拼团', '不碰酒']
export interface Material {
  id: string
  label: string
  price: number
  desc: string
  retort?: string
  ban?: string
  section?: string
}

const highlight: Material[][] = [
  [
    {id:'curtain',label:'自助谢幕',price:0,desc:'本人亲自拉幕，亲自鞠躬，亲自锁门。',retort:'走可以，钥匙得给我留一把。'},
    {id:'annual',label:'葬礼改成年会',price:88,ban:'不聊工作',desc:'老板沉痛宣布，走了一位同事，腾出了一个优秀员工名额。',retort:'我人都走了，全勤奖就差今天？'},
    {id:'group',label:'周报告别式 · 烧周报',price:4,ban:'不搞拼团',desc:'四份周报进炉，老板发来消息：能不能再热一下上周的？',retort:'骨灰盒拿远点，那是我的碎纸机！'},
    {id:'hug',label:'散场抱一抱',price:8,desc:'进场每人发一粒种子，明年到树荫下集合。',retort:'我先把明年那顿饭订上。'},
  ],
  [
    {id:'walk',label:'全员步行',price:0,desc:'队伍绕小区一圈，顺路拿了三个快递。',retort:'我的快递先别点确认收货！'},
    {id:'bike',label:'共享单车',price:2,desc:'车停在阴阳交界，超出运营区，棺材押在了路边。',retort:'谁拿我手机扫的码？还在计费！'},
    {id:'bus',label:'末班公交',price:1,desc:'司机说往后走。后排坐着我的前世和前前世。',retort:'师傅，我这算换乘，半价吧？'},
    {id:'train',label:'高铁静音车厢',price:66,desc:'全车静默，只有我的闹钟坚持每五分钟复活一次。',retort:'再睡五分钟，真的。'},
  ],
  [
    {id:'quiet',label:'默哀三秒',price:0,desc:'第二秒有人肚子叫，第三秒全票通过开席。',retort:'叫的是我，先给我盛一碗。'},
    {id:'comic',label:'相声说悼词',price:18,desc:'逗哏：他生前没有遗憾。捧哏：那他怎么一直在底下举手？',retort:'你俩把我说活了，出场费算三份！'},
    {id:'tears',label:'哭丧包月',price:30,ban:'拒绝哭戏',desc:'第一个月免费哭，第二个月自动扣费，取消还得本人到场。',retort:'停！我本人来了，退订！'},
    {id:'resign',label:'宣读离职信',price:6,ban:'不聊工作',desc:'人事在棺盖上贴了便签：走之前把下辈子的工作交接一下。',retort:'投胎都得提前三十天打申请？'},
  ],
  [
    {id:'tea',label:'自带保温杯',price:0,desc:'席间交换养生秘诀，本人被一致评为反面教材。',retort:'把我那杯枸杞续上！'},
    {id:'pot',label:'鸳鸯火锅',price:68,desc:'遗像前摆了副碗筷。蘸料按人头收，遗像也算一个。',retort:'都收我餐位费了，给我烫片毛肚！'},
    {id:'wine',label:'最后一杯',price:9,ban:'不碰酒',desc:'大舅从第一桌敬到最后一桌，成功把葬礼办成了自己的寿宴。',retort:'舅，你吹的是我的蜡烛。'},
    {id:'leftovers',label:'遗产打包席',price:12,desc:'公证员当场宣读：长子继承半只鸡，次女继承塑料袋。',retort:'汤归我，房贷你们再商量。'},
  ],
]

const DRIVER_OPTIONS = [
  { id: 'standard', label: '标准专业司机', desc: '持证上岗，稳重本分', price: 0, emoji: '🤵' },
  { id: 'handsome', label: '帅哥精英司机', desc: '颜值爆表，会漂移会甩尾，到达率100%', price: 888, emoji: '😎', hot: true },
  { id: 'veteran', label: '佛系老师傅', desc: '跑灵车40年，路熟到闭眼开', price: 0, emoji: '👴' },
  { id: 'autopilot', label: '全自动无人驾驶', desc: '特斯拉灵车，自动驾驶，算法护送', price: 1888, emoji: '🤖' },
]

const HEARSE_OPTIONS = [
  { id: 'standard', label: '标准灵车', desc: '低调大方', price: 0, emoji: '🚐' },
  { id: 'carriage', label: '古风马车', desc: '八匹白马，汉代礼制复原版', price: 3888, emoji: '🐴', hot: true },
  { id: 'cyberpunk', label: '赛博朋克飞艇', desc: '蒸汽朋克引擎，低空贴地飞行', price: 6666, emoji: '🛸', hot: true },
  { id: 'supercar', label: '豪车护送队列', desc: '12辆劳斯莱斯开道，气派拉满', price: 9999, emoji: '🏎️' },
  { id: 'delivery', label: '外卖风格接运', desc: '小黄车+后备箱，30分钟必达', price: 0, emoji: '🛵' },
]

const MUSIC_OPTIONS = [
  { id: 'good_day', label: '今天是个好日子', desc: '喜庆出发，积极离场', price: 0, emoji: '🎵' },
  { id: 'better', label: '明天会更好', desc: '鼓励下一站也要努力', price: 0, emoji: '🎶' },
  { id: 'sail', label: '今晚就远航', desc: '浪漫主义，诗意告别', price: 0, emoji: '⛵' },
  { id: 'popular', label: '最炫民族风', desc: '走时也要嗨翻天', price: 0, emoji: '🪘' },
  { id: 'cool', label: '凉凉', desc: '经典送别，含泪打call', price: 0, emoji: '🌙' },
  { id: 'camel', label: '沙漠骆驼', desc: '去往另一片沙漠', price: 0, emoji: '🐪' },
  { id: 'custom_dj', label: 'AI DJ混音定制', desc: '把你最爱的歌混成送葬神曲', price: 666, emoji: '🎛️', hot: true },
]

const TEAM_OPTIONS = [
  { id: 'standard', label: '标准礼仪队', desc: '西装笔挺，专业有序', price: 0, emoji: '👔' },
  { id: 'black', label: '抬棺舞蹈团', desc: '地府业余8人组，整齐划一，配乐起舞', price: 2888, emoji: '🕺', hot: true },
  { id: 'lama', label: '喇嘛诵经团', desc: '藏传佛教高僧，颂钵转经，超度八方', price: 1888, emoji: '🔔' },
  { id: 'monk', label: '少林武僧超度队', desc: '武僧诵经+武术表演，震慑邪祟', price: 2288, emoji: '⛩️' },
  { id: 'cry', label: '专业哭喊队', desc: '按分贝计费，哭声越响越显孝心', price: 1999, emoji: '😭', hot: true },
  { id: 'dance', label: '钢管舞祭台表演', desc: '告别仪式也可以很热闹（成人场次）', price: 3888, emoji: '💃' },
]

const COSTUME_OPTIONS = [
  { id: 'white', label: '传统白服', desc: '中式经典，端庄肃穆', price: 0, emoji: '👘' },
  { id: 'floral', label: '大花袄（东北限定）', desc: '色彩斑斓，走得喜庆', price: 188, emoji: '🌸', hot: true },
  { id: 'hanfu', label: '汉服霓裳', desc: '穿越回盛唐，仙气飘飘', price: 888, emoji: '🏯' },
  { id: 'bikini', label: '比基尼（限量版）', desc: '人生最后一次放肆，活得明白', price: 1888, emoji: '🩱', hot: true },
  { id: 'tuxedo', label: '黑色豪华西装', desc: '永远衣冠楚楚，优雅离场', price: 388, emoji: '🤵' },
  { id: 'cosplay', label: '孙悟空战袍', desc: '大闹阴曹地府，阎王见了也让路', price: 668, emoji: '🐒' },
]

const MORTICIAN_OPTIONS = [
  { id: 'standard', label: '专业入殓师', desc: '持证从业，技术精湛', price: 0, emoji: '👩‍⚕️' },
  { id: 'beauty', label: '颜值美女入殓师', desc: '最后一眼，值得美好', price: 1888, emoji: '💄', hot: true },
  { id: 'sexy', label: '性感美女入殓师', desc: '"走时开心"系列，含最后微笑整容', price: 3888, emoji: '🔥', hot: true },
  { id: 'muscle', label: '肌肉帅哥入殓师', desc: '"硬核送行"系列，力量与美学并存', price: 2888, emoji: '💪' },
  { id: 'celeb', label: 'AI明星脸入殓师', desc: '定制AI面模，换脸成你喜欢的明星来服务', price: 4888, emoji: '⭐' },
]

const CREMATION_OPTIONS = [
  { id: 'standard', label: '标准温度', desc: '温度随心情，阴晴不定', price: 0, emoji: '🔥' },
  { id: 'golden', label: '两面金黄', desc: '受热均匀，色泽漂亮（寿司师傅监督）', price: 666, emoji: '🍳', hot: true },
  { id: 'charcoal', label: '炭火慢烤', desc: '香飘十里，邻里皆知，传统工艺', price: 888, emoji: '♨️', hot: true },
  { id: 'turbo', label: '极速高温（5分钟极速）', desc: '快到本人还没进场就散场了', price: 1666, emoji: '⚡' },
  { id: 'eco', label: '绿色低温水解', desc: '化作一场太阳雨', price: 999, emoji: '🌿' },
]

const CEMETERY_OPTIONS = [
  { id: 'public', label: '普通公墓', desc: '传统安息，庄重平和', price: 0, emoji: '⛏️' },
  { id: 'bigdata', label: '大数据推荐墓地', desc: '算法精选，旁边可能是你认识的人', price: 4999, emoji: '📊', hot: true },
  { id: 'ar', label: 'AR元宇宙陵园', desc: '永久在线，家人随时VR探望，还能交互', price: 9999, emoji: '🥽', hot: true },
  { id: 'sea', label: '海葬（太平洋套餐）', desc: '自由随风，天涯海角皆为墓地', price: 3888, emoji: '🌊' },
  { id: 'tree', label: '树葬（化作春泥）', desc: '成为一棵树，继续见证四季', price: 2888, emoji: '🌳' },
  { id: 'space', label: '太空陵园（卫星轨道）', desc: '绕地球飞行，每天看日出90次', price: 99999, emoji: '🚀', hot: true },
]

const BURIAL_ITEMS = [
  { id: 'money', label: '冥界豪华纸钱', desc: '百亿冥币，先囤着', price: 99, emoji: '💰' },
  { id: 'mansion', label: '阴宅大豪宅', desc: '三层别墅附带地下车库', price: 888, emoji: '🏠' },
  { id: 'car', label: '纸扎豪车车队', desc: '劳斯莱斯+法拉利组合', price: 666, emoji: '🚗' },
  { id: 'lady', label: '纸扎性感美女×8', desc: '"冥界生活助理"套装', price: 1888, emoji: '💃', hot: true },
  { id: 'hunk', label: '纸扎肌肉帅哥×8', desc: '"冥界贴身保镖"套装', price: 1888, emoji: '💪' },
  { id: 'phone', label: '冥界 iPhone 999 Pro', desc: '带5G+WiFi，能打电话回来', price: 488, emoji: '📱', hot: true },
  { id: 'dog', label: '冥界导盲犬', desc: '陪你熟悉地府地形', price: 288, emoji: '🐕' },
  { id: 'mahjong', label: '麻将桌全套', desc: '三缺一永不再发生', price: 388, emoji: '🀄' },
]

const CEREMONY_OPTIONS = [
  { id: 'shaman', label: '跳大神超度', desc: '东北萨满，腰铃作响，驱鬼辟邪', price: 1888, emoji: '🪄', hot: true },
  { id: 'ritual', label: '道场法事三天', desc: '全套道法，超度亡魂，断绝因果', price: 3888, emoji: '☯️' },
  { id: 'comedy', label: '相声专场追思会', desc: '笑中带泪，地下包袱铺出品', price: 6666, emoji: '🎭', hot: true },
  { id: 'ktv', label: 'KTV式追思会', desc: '包厢通宵，点歌送别，嗨翻最后一趟', price: 2888, emoji: '🎤' },
  { id: 'esports', label: '电竞告别式', desc: '屏幕亮起，队友全服告别，开黑送行', price: 1999, emoji: '🎮' },
  { id: 'mahjong_party', label: '麻将告别宴', desc: '先打三圈，再送别，赢了的留下祭奠', price: 1688, emoji: '🀄' },
  { id: 'fengshui', label: '风水大师云看房', desc: '大师打开扫雷，建议先插一面旗', price: 4888, emoji: '🧿' },
]


function extra(section: string, items: Material[]) {
  return items.map(({id, label, desc, price}) => ({
    section, label, desc, price, id: section + id,
    ban: ['cry','cool','comedy'].includes(id) ? '拒绝哭戏' : undefined,
  }))
}
export const catalog: Material[][] = [
  [...highlight[0], ...extra('造型', COSTUME_OPTIONS), ...extra('化妆', MORTICIAN_OPTIONS), ...extra('特效', CREMATION_OPTIONS), ...extra('归宿', CEMETERY_OPTIONS)],
  [...highlight[1], ...extra('司机', DRIVER_OPTIONS), ...extra('车队', HEARSE_OPTIONS)],
  [...highlight[2], ...extra('点歌', MUSIC_OPTIONS), ...extra('排场', TEAM_OPTIONS), ...extra('仪式', CEREMONY_OPTIONS)],
  [...highlight[3], ...extra('伴手礼', BURIAL_ITEMS)],
]

export const tricks = [
  {label:'还阳喇叭', unlock:'报到即送', key:'', line:'喇叭突然响了：请遗失肉身的失主前往失物招领处，凭脸领取。'},
  {label:'阴阳叫号机', unlock:'批阅公文', key:'daily:', line:'请 404 号到窗口投胎。重复一遍，查无此人，请本人前来证明。'},
  {label:'孟婆撤回键', unlock:'完成彩排', key:'play:', line:'孟婆撤回了一碗汤。你突然记起，随礼名单上还有三个没扫钱。'},
  {label:'猫爪公章', unlock:'接收调剂', key:'post:', line:'橘猫踩过生死簿。红印盖歪三厘米，全场获批再来一条命。'},
]
export const cues = [
  ['唢呐刚吸了一口气。','车还没动，导航先走了。','台下把纸巾换成了瓜子。','最后一桌，给本人留个凳子。'],
  ['云端载入完毕，肉身驱动缺失。','路线重算中，目的地不在本宇宙。','麦克风权限已授予前世。','检测到跨服进食，请先验证灵魂。'],
  ['老朋友们把椅子围成了一个圈。','沿路的风捎来熟悉的香味。','大家轮流讲了一件你的糗事。','碗筷一响，大家又像从前一样。'],
]

import { useState } from 'react'
import { useNavigation, useExplore } from '@/contexts'
import { ChevronRight, MapPin, BookOpen, Shield, Users, Search, Clock, Eye } from 'lucide-react'
import type { PageType } from '@/types'

const GUIDES = [
  {
    page: 'culture-map' as PageType,
    icon: <MapPin className="w-5 h-5" />,
    color: 'bg-amber-500',
    title: '文化地图',
    desc: '各省丧葬文化差异，可视化地图呈现',
  },
  {
    page: 'customs' as PageType,
    icon: <BookOpen className="w-5 h-5" />,
    color: 'bg-indigo-500',
    title: '地域风俗',
    desc: '华北、华南、西南等地区习俗详解',
  },
  {
    page: 'policy' as PageType,
    icon: <Shield className="w-5 h-5" />,
    color: 'bg-teal-500',
    title: '政策解读',
    desc: '殡葬改革、绿色安葬补贴等最新法规',
  },
  {
    page: 'expert' as PageType,
    icon: <Users className="w-5 h-5" />,
    color: 'bg-purple-500',
    title: '民俗专家',
    desc: '连线专业顾问，解答地域礼仪疑问',
  },
]

type Category = '全部' | '习俗' | '法律' | '规划' | '科普'

const ARTICLES = [
  {
    title: '湘西赶尸：死了也要回家的执念',
    tag: '奇俗异事',
    tagClass: 'bg-purple-100 text-purple-600',
    category: '习俗' as Category,
    readTime: '9',
    views: '6.6k',
    content: '湘西赶尸，学名"移魂术"，是流传于湘西苗族土家族地区的一种神秘民俗，与湘西落洞、湘西蛊毒并称"湘西三大奇术"。核心信念只有一个：死在外面不要紧，但必须回家入土。\n\n一、为什么要赶尸\n\n湘西山高路远，古时外出务工、经商或从军的人一旦客死异乡，家属无力运回遗体。入土为安是刻入骨髓的执念，于是便产生了专门"送死人回家"的职业——赶尸匠。\n\n二、赶尸匠怎么操作\n\n赶尸匠头戴宽边黑帽，身着黑袍，手持铃铛，专走夜路、偏僻小道。尸体被处理后直立行进，每逢有人靠近，赶尸匠便摇铃高喊"回避，死人过路"。据说整个旅程不能停歇，尸体一旦停下便无法再动。\n\n三、科学怎么解释\n\n民俗学者和历史学家提出了几种说法：\n· 活人说：棺材内藏真人，外部用稻草人模拟；\n· 竹竿说：两人抬一根竹竿，遗体悬于其上随步伐颠动，远看形似行走；\n· 药物说：利用某种苗药短暂维持尸体硬度，配合绳索牵引。\n\n无论真相如何，赶尸习俗背后那份"落叶归根、死也要回家"的执念，倒是真实得令人动容。\n\n四、现状\n\n随着交通发展，赶尸已基本绝迹，如今仅作为湘西旅游文化的表演项目存在。但"死了也要回家"的情感，从未在湘西人心中消散。',
  },
  {
    title: '黑哥抬棺：加纳人把葬礼办成了演唱会',
    tag: '世界奇俗',
    tagClass: 'bg-orange-100 text-orange-600',
    category: '习俗' as Category,
    readTime: '7',
    views: '9.4k',
    content: '2020年，全球互联网被一段视频刷屏：西非加纳的几位黑衣壮汉，举着棺材，随着电音《Astronomia》扭胯热舞，整齐划一，表情严肃却步伐骚气——"棺材舞"（Coffin Dance）席卷全球，成为年度最大表情包。但这并不是段子，这是加纳人认认真真操办的葬礼。\n\n一、为什么葬礼要跳舞\n\n加纳 Ga 族人认为：死亡不是悲剧，而是生命的升华。逝者完成了在人间的使命，值得以最隆重、最热烈的方式送别。哭泣是不够的，要让全村都知道这个人活得精彩、走得体面。\n\n二、棺材舞团队\n\n最出名的是 Benjamin Aidoo 带领的"Nana Otafrija Pallbearing & Waiting Service"团队，成立于2003年。他们的服务报价约合人民币 3000 元起，视舞蹈难度和路程而定。接到订单后，团队会根据逝者生前喜好定制舞步和配乐——爱打麻将的，可以配《好日子》。\n\n三、棺材也不普通\n\n加纳还有"幻想棺材"（Fantasy Coffin）传统，棺材被做成逝者生前最爱之物的形状：渔民用鱼形棺材，飞行员用飞机形，爱喝可乐的用可乐瓶形。每口棺材由工匠手工打造，造价约 400-600 美元，耗时两周。\n\n四、2020年爆火之后\n\nBenjamin Aidoo 一夜之间成了国际网红，接受 BBC、CNN 专访，还开设了网络课教人跳棺材舞。他的回应很平静："我们只是在做本职工作——让逝者走得有尊严，让生者记得要好好活着。"\n\n这大概是对死亡最潇洒的态度：走就走吧，但得走出排面。',
  },
  {
    title: '如何撰写一份有效的遗嘱',
    tag: '法律规划',
    tagClass: 'bg-blue-100 text-blue-600',
    category: '法律' as Category,
    readTime: '8',
    views: '2.3k',
    content: '遗嘱是一个人对自己身后事的法律表达，是保护家人的最后礼物。\n\n一、遗嘱的法律形式\n\n根据《民法典》，遗嘱有五种法定形式：公证遗嘱、自书遗嘱、代书遗嘱、打印遗嘱、录音录像遗嘱。其中，公证遗嘱效力最高，自书遗嘱成本最低。\n\n二、撰写要点\n\n1. 明确列出所有财产：房产、存款、股票、保险、数字资产等；\n2. 指定每份财产的继承人及份额；\n3. 指定遗嘱执行人，负责实际执行；\n4. 注明日期和地点，亲笔签名。\n\n三、常见误区\n\n· 口头遗嘱除非在临终紧急情形，否则法律效力极弱；\n· 夫妻共同财产中，个人遗嘱只能处分自己的那一半；\n· 遗嘱未经公证不代表无效，但公证遗嘱最难被推翻。',
  },
  {
    title: '各地丧葬习俗大盘点',
    tag: '文化习俗',
    tagClass: 'bg-amber-100 text-amber-600',
    category: '习俗' as Category,
    readTime: '12',
    views: '1.8k',
    content: '中国幅员辽阔，各地丧葬习俗因地域、民族、宗教信仰不同而呈现出丰富多彩的面貌。\n\n【华北地区】\n北京、天津等地讲究"三七"与"五七"烧纸，丧期门口挂白布，出殡时有唢呐引路。\n\n【华南地区】\n潮汕地区保留精致的纸扎文化；客家人重视"捡金"——数年后开棺将骨骸清洗装坛迁葬。\n\n【西南地区】\n四川道教氛围浓厚，"坐夜"守灵通宵达旦；云南部分少数民族有树葬、崖葬等特殊葬式。\n\n【藏区】\n天葬是藏传佛教的神圣仪式，将遗体献给神鹰，象征灵魂升天。',
  },
  {
    title: '面对失去挚爱：哀伤心理学指南',
    tag: '心理科普',
    tagClass: 'bg-rose-100 text-rose-600',
    category: '科普' as Category,
    readTime: '6',
    views: '3.1k',
    content: '失去至亲是人生中最沉重的经历之一。哀伤是正常的，但在某些情况下需要专业支持。\n\n一、正常哀伤的表现\n\n哭泣、麻木、愤怒、内疚感、睡眠障碍、食欲下降——这些都是正常反应，通常在数周至数月内逐渐缓解。\n\n二、何时需要专业帮助\n\n· 哀伤持续超过6个月且无改善；\n· 出现伤害自己的念头；\n· 无法正常工作生活。\n\n三、自我照顾建议\n\n允许自己悲伤，维持基本生活规律，寻求家人陪伴，必要时寻求心理咨询。',
  },
  {
    title: '数字遗产继承全攻略',
    tag: '法律规划',
    tagClass: 'bg-blue-100 text-blue-600',
    category: '规划' as Category,
    readTime: '10',
    views: '2.5k',
    content: '我们在数字世界积累了大量资产，这些"看不见的财富"同样需要传承规划。\n\n一、什么是数字遗产\n\n· 金融类：支付宝余额、理财账户、加密货币钱包；\n· 社交类：微信、微博、抖音账号及其粉丝资源；\n· 娱乐类：游戏账号、皮肤道具、会员权益。\n\n二、如何提前规划\n\n1. 建立数字资产清单，记录账号、密码提示、估值；\n2. 指定数字遗产执行人；\n3. 在遗嘱中明确数字遗产的处置方式。',
  },
  {
    title: '绿色殡葬：生态安葬的选择与实践',
    tag: '环保科普',
    tagClass: 'bg-green-100 text-green-600',
    category: '科普' as Category,
    readTime: '7',
    views: '1.2k',
    content: '随着环保意识增强，越来越多的人选择生态安葬方式。\n\n一、主要方式\n\n· 树葬：将骨灰埋于树根，化作春泥更护花；\n· 海葬：骨灰撒入大海，回归自然；\n· 草坪葬：骨灰埋于草坪，不立碑，节约土地；\n· 花坛葬：骨灰葬于花坛，以鲜花为记。\n\n二、政策支持\n\n多地民政部门对选择生态葬的家庭提供补贴，金额从500元至5000元不等。',
  },
  {
    title: '殡葬改革最新政策解读（2024）',
    tag: '政策法规',
    tagClass: 'bg-teal-100 text-teal-600',
    category: '法律' as Category,
    readTime: '9',
    views: '4.2k',
    content: '2024年民政部发布新版殡葬管理条例，重点推进绿色殡葬和惠民殡葬政策。\n\n一、主要变化\n\n· 火化率提升要求：全国火化率目标提升至75%以上；\n· 惠民殡葬扩围：遗体接运、冷藏、火化、骨灰寄存等基本服务费用减免；\n· 违规处罚升级：违规土葬罚款上限提至5万元。\n\n二、绿色安葬补贴\n\n各省市对树葬、海葬、花坛葬等生态安葬方式给予500-5000元不等的补贴。',
  },
]

const CATEGORIES: Category[] = ['全部', '习俗', '法律', '规划', '科普']

export default function EncyclopediaPage() {
  const { setCurrentPage } = useNavigation()
  const { setCultureMapRegion, setCultureMapProvince, setSelectedArticle } = useExplore()
  const [activeCategory, setActiveCategory] = useState<Category>('全部')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = ARTICLES.filter(a => {
    const matchCat = activeCategory === '全部' || a.category === activeCategory
    const matchSearch = searchQuery === '' || a.title.includes(searchQuery) || a.tag.includes(searchQuery)
    return matchCat && matchSearch
  })

  return (
    <div className="bg-gray-50 min-h-screen pb-20">

      {/* Header */}
      <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pt-12 pb-5 px-5">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={() => setCurrentPage('home')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-bold text-xl">丧葬百科</h1>
        </div>
        <p className="text-white/70 text-sm mb-4">了解生命文化，规划从容未来</p>
        <div className="flex items-center gap-2 bg-white/15 rounded-xl px-3 py-2">
          <Search className="w-4 h-4 text-white/60 flex-shrink-0" />
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="搜索文章、习俗、政策…"
            className="flex-1 bg-transparent text-white text-sm placeholder-white/50 outline-none"
          />
        </div>
      </div>

      {/* 文化指南 */}
      <div className="px-5 mt-5">
        <h2 className="font-medium text-gray-800 mb-3">文化指南</h2>
        <div className="grid grid-cols-2 gap-3">
          {GUIDES.map((g, i) => (
            <div
              key={i}
              onClick={() => {
                if (g.page === 'culture-map') { setCultureMapRegion(null); setCultureMapProvince(null) }
                setCurrentPage(g.page)
              }}
              className="bg-white rounded-2xl p-4 shadow-sm cursor-pointer active:scale-95 transition-transform"
            >
              <div className={`${g.color} w-10 h-10 rounded-xl flex items-center justify-center text-white mb-3`}>
                {g.icon}
              </div>
              <div className="font-medium text-gray-800 text-sm">{g.title}</div>
              <div className="text-xs text-gray-400 mt-1 leading-relaxed">{g.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 知识专题 */}
      <div className="mt-6">
        <div className="px-5 flex items-center justify-between mb-3">
          <h2 className="font-medium text-gray-800">知识专题</h2>
          <span className="text-xs text-gray-400">{filtered.length} 篇</span>
        </div>

        {/* 分类 Tab */}
        <div className="flex gap-2 px-5 overflow-x-auto pb-1 mb-3 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap flex-shrink-0 transition-colors ${
                activeCategory === cat
                  ? 'bg-[#2E4E7E] text-white'
                  : 'bg-white text-gray-500 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 文章列表 */}
        <div className="px-5 space-y-3 pb-4">
          {filtered.length === 0 ? (
            <div className="text-center py-10 text-gray-400 text-sm">未找到相关内容</div>
          ) : (
            filtered.map((a, i) => (
              <div
                key={i}
                onClick={() => { setSelectedArticle(a); setCurrentPage('article') }}
                className="bg-white rounded-2xl p-4 shadow-sm cursor-pointer active:scale-98 transition-transform"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-gray-800 leading-snug mb-2">{a.title}</div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${a.tagClass}`}>{a.tag}</span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />{a.readTime}分钟
                      </span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Eye className="w-3 h-3" />{a.views}
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0 mt-0.5" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  )
}

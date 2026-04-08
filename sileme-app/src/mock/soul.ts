import type { CounselorItem, ExpertItem, FamilyMember } from '@/types'

export const counselors: CounselorItem[] = [
  { id: '1', name: '李心怡', specialty: '悲伤疗愈 · 临终关怀', rating: 4.9, isOnline: true, experience: '10年', emoji: '👩‍⚕️', sessions: 1842 },
  { id: '2', name: '王建明', specialty: '丧亲支持 · 创伤修复', rating: 4.8, isOnline: false, experience: '15年', emoji: '👨‍⚕️', sessions: 2631 },
  { id: '3', name: '张慧颖', specialty: '家庭治疗 · 情绪疏导', rating: 4.7, isOnline: true, experience: '7年', emoji: '🧑‍⚕️', sessions: 986 },
  { id: '4', name: '刘静雯', specialty: '青少年心理 · 生命教育', rating: 4.8, isOnline: false, experience: '8年', emoji: '👩‍🏫', sessions: 1203 },
]

export const supportGroups = [
  { id: '1', emoji: '💙', name: '丧亲互助小组', desc: '为失去亲人的朋友提供情感支持与同伴陪伴', members: 128, meetTime: '每周四 20:00', isJoined: false },
  { id: '2', emoji: '🤝', name: '临终关怀家属支持', desc: '帮助临终患者家属共同应对心理压力与照护挑战', members: 76, meetTime: '每周二 19:30', isJoined: false },
  { id: '3', emoji: '🌱', name: '生命意义探索圈', desc: '探讨生命价值与意义，共建积极面对死亡的心态', members: 54, meetTime: '每周六 10:00', isJoined: false },
]

export const selfHelpTools = [
  { emoji: '🫁', title: '4-7-8 呼吸法', desc: '吸气4秒，屏息7秒，呼气8秒，快速平复情绪', duration: '5分钟', color: 'bg-blue-50 text-blue-600' },
  { emoji: '📔', title: '情绪日记', desc: '用文字记录并整理今天的感受，帮助情绪流动', duration: '随时', color: 'bg-amber-50 text-amber-600' },
  { emoji: '🧘', title: '正念冥想引导', desc: '专为丧亲人群设计的10分钟引导冥想音频', duration: '10分钟', color: 'bg-purple-50 text-purple-600' },
  { emoji: '📖', title: '悲伤五阶段指南', desc: '了解否认、愤怒、协议、抑郁、接受的正常过程', duration: '阅读', color: 'bg-green-50 text-green-600' },
]

export const emotionOptions = [
  { emoji: '😢', label: '悲伤', tip: '悲伤是正常且合理的。有人愿意倾听您，请不要独自承受。' },
  { emoji: '😰', label: '焦虑', tip: '焦虑时可以先试试4-7-8呼吸法，也可以预约咨询师获得专业支持。' },
  { emoji: '😕', label: '迷茫', tip: '感到迷茫是悲伤过程中常见的阶段，我们为您准备了专业疗愈指南。' },
  { emoji: '😶', label: '麻木', tip: '麻木感有时是心理的自我保护机制，请给自己多一些时间和空间。' },
  { emoji: '🙂', label: '好转', tip: '很高兴听到您有所好转，继续保持，我们一直陪伴着您。' },
]

export const experts: ExpertItem[] = [
  { id: '1', name: '陈礼文', region: '华北地区', specialty: '北方丧葬习俗 · 汉族礼仪', rating: 4.9, answeredCount: 3241, emoji: '👴', methods: ['图文', '视频', '电话'] },
  { id: '2', name: '吴梅芳', region: '华南地区', specialty: '广东白事 · 潮汕风俗', rating: 4.8, answeredCount: 2156, emoji: '👩', methods: ['图文', '视频'] },
  { id: '3', name: '林宏法师', region: '全国', specialty: '佛教葬礼 · 道教仪式', rating: 4.9, answeredCount: 1892, emoji: '🧑', methods: ['图文', '电话'] },
  { id: '4', name: '赵云山', region: '西南地区', specialty: '少数民族葬俗 · 彝族火葬', rating: 4.7, answeredCount: 987, emoji: '👨', methods: ['图文'] },
]

export const initialFamilyMembers: FamilyMember[] = [
  { id: '1', name: '张爷爷', relation: '祖父', generation: 1 },
  { id: '2', name: '张奶奶', relation: '祖母', generation: 1 },
  { id: '3', name: '张父亲', relation: '父亲', generation: 2 },
  { id: '4', name: '王母亲', relation: '母亲', generation: 2 },
  { id: '5', name: '您', relation: '本人', generation: 3, isUser: true },
  { id: '6', name: '张小明', relation: '儿子', generation: 4 },
  { id: '7', name: '张小红', relation: '女儿', generation: 4 },
]

export const initialBarrageMessages = [
  '愿您一路走好 💫',
  '永远怀念您 🕯️',
  '您在天上还好吗',
  '思念如故，岁月无声',
  '感谢您给我们的一切',
  '安息吧，一路好走 🌸',
]

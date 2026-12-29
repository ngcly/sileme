export interface AppCopy {
  brandTitle: string
  brandSlogan: string
  navTabs: {
    home: string
    soul: string
    shop: string
    profile: string
  }
  checkInTitle: string
  checkInAction: string
  checkInDoneText: string
  checkInSub: (streak: number, contactName: string) => string
  emergencyButton: string
  emergencyModalTitle: string
  emergencyModalDesc: string
  emergencyConfirmLabel: string
  pointsLabel: string
  soulTitle: string
  soulSubtitle: string
  shopTitle: string
}

const DEFAULT_COPY: AppCopy = {
  brandTitle: '死了么',
  brandSlogan: '死了别叫妈，就叫死了么',
  navTabs: {
    home: '生命服务',
    soul: '灵魂广场',
    shop: '白事商城',
    profile: '我的',
  },
  checkInTitle: '今日存活确认',
  checkInAction: '今天还活着 ✓',
  checkInDoneText: '恭喜，又续命 1 天',
  checkInSub: (streak, contactName) =>
    `已连续签到 ${streak} 天 · 失联将自动提醒 ${contactName}`,
  emergencyButton: '长按启动一键收尸',
  emergencyModalTitle: '确认启动服务',
  emergencyModalDesc: '您确定要启动身后事服务吗？可提前彩排定制方案，或直接联系紧急联系人。',
  emergencyConfirmLabel: '进入定制',
  pointsLabel: '阴德积分',
  soulTitle: '灵魂世界',
  soulSubtitle: '探索生命的另一种可能',
  shopTitle: '白事商城',
}

const SERIOUS_COPY: AppCopy = {
  brandTitle: '死了么',
  brandSlogan: '生命规划与身后事助手',
  navTabs: {
    home: '生命服务',
    soul: '纪念空间',
    shop: '服务用品',
    profile: '我的',
  },
  checkInTitle: '每日平安报备',
  checkInAction: '今日平安确认',
  checkInDoneText: '今日已完成平安确认',
  checkInSub: (streak, contactName) =>
    `已连续报备 ${streak} 天 · 超时未确认将通知 ${contactName}`,
  emergencyButton: '长按启动紧急求助',
  emergencyModalTitle: '确认启动应急协助',
  emergencyModalDesc: '确认后将进入殡仪服务与紧急联络页面，协助您快速协调后续安排。',
  emergencyConfirmLabel: '进入协助',
  pointsLabel: '生命积分',
  soulTitle: '纪念空间',
  soulSubtitle: '线上追思与家庭纪念馆',
  shopTitle: '殡仪用品',
}

export function getCopy(seriousMode: boolean): AppCopy {
  return seriousMode ? SERIOUS_COPY : DEFAULT_COPY
}

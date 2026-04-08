import type { LegacyItem } from '@/types'

export const initialLegacyItems: LegacyItem[] = [
  { id: '1', type: '社交账号', name: '微信', account: '138****8888', method: '指定继承人', inheritTo: '配偶张三', notes: '聊天记录请勿公开' },
  { id: '2', type: '金融账户', name: '支付宝', account: 'zhangsan@email.com', method: '家人继承', inheritTo: '儿子李四', passwordHint: '生日后四位' },
  { id: '3', type: '游戏装备', name: '王者荣耀', account: '王者ID: 123456', method: '赠与好友', inheritTo: '好友王五' },
  { id: '4', type: '虚拟资产', name: '数字藏品', account: 'NFT平台账户', method: '指定继承人', inheritTo: '配偶张三', notes: '共3件，见附件清单' },
]

export const LEGACY_TYPES = ['社交账号', '金融账户', '游戏装备', '虚拟资产', '云存储', '其他']
export const LEGACY_METHODS = ['指定继承人', '家人继承', '赠与好友', '平台处理', '注销删除']
export const LEGACY_TYPE_META: Record<string, { emoji: string; color: string; bg: string }> = {
  '社交账号': { emoji: '💬', color: 'text-blue-500', bg: 'bg-blue-50' },
  '金融账户': { emoji: '💰', color: 'text-green-600', bg: 'bg-green-50' },
  '游戏装备': { emoji: '🎮', color: 'text-pink-500', bg: 'bg-pink-50' },
  '虚拟资产': { emoji: '💎', color: 'text-purple-500', bg: 'bg-purple-50' },
  '云存储':   { emoji: '☁️', color: 'text-sky-500', bg: 'bg-sky-50' },
  '其他':     { emoji: '📁', color: 'text-gray-500', bg: 'bg-gray-100' },
}

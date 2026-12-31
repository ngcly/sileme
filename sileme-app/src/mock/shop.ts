import type { ShopProduct } from '@/types'

export const shopProducts: ShopProduct[] = [
  { kind: 'demo', id: 'plain', name: '手工折纸花束', price: 68, emoji: '💐', category: '鲜花' },
  { kind: 'parody', id: 'play1', name: '剪纸灵感 · 剪纸避班符', price: 0, emoji: '✂️', category: '虚拟道具', description: '借用剪纸题材的虚构道具，无非遗认证或实际效果。不能代替请假。', pattern: '剪掉周一，周二顶上。碎纸没扔干净，自己拼出了「周六补班」。' },
  { kind: 'fiction', id: 'play2', name: '孟婆汤 · 撤回券', price: 0, emoji: '🍵', category: '虚拟道具', description: '虚构的电子玩具，只能在这里试玩。', pattern: '已撤回一段尴尬发言' },
  // 应急物资
  { kind: 'demo', id: 'e1', name: '低温遗体保存袋（专业级）', category: '应急物资', price: 298, emoji: '🧊', isEmergency: true },
  { kind: 'demo', id: 'e2', name: '遗体清洁消毒套装', category: '应急物资', price: 188, emoji: '🧴', isEmergency: true },
  { kind: 'demo', id: 'e3', name: '一次性接运手套（50双）', category: '应急物资', price: 68, emoji: '🧤', isEmergency: true },
  { kind: 'demo', id: 'e4', name: '专业遗体防腐液（1L）', category: '应急物资', price: 358, emoji: '💧', isEmergency: true },
  { kind: 'demo', id: 'e5', name: '遗体转运专用袋', category: '应急物资', price: 228, emoji: '🛍️', isEmergency: true },
  // 非遗题材
  { kind: 'demo', id: 'h1', name: '景泰蓝骨灰盒', category: '非遗题材', price: 28800, emoji: '🏺', isHeritage: true },
  { kind: 'demo', id: 'h2', name: '苏绣寿衣·松鹤延年', category: '非遗题材', price: 8800, emoji: '🧵', isHeritage: true, canARTryOn: true, pattern: '松鹤延年' },
  { kind: 'demo', id: 'h3', name: '景德镇青花手绘骨灰瓮', category: '非遗题材', price: 6800, emoji: '🏛️', isHeritage: true },
  { kind: 'demo', id: 'h4', name: '蜀锦寿衣·牡丹富贵', category: '非遗题材', price: 5600, emoji: '🧶', isHeritage: true, canARTryOn: true, pattern: '牡丹富贵' },
  // 骨灰盒
  { kind: 'demo', id: '1', name: '实木桃木骨灰盒', category: '骨灰盒', price: 2800, emoji: '📦', isRecommended: true },
  { kind: 'demo', id: '2', name: '金丝楠木骨灰盒', category: '骨灰盒', price: 8800, emoji: '📦' },
  { kind: 'demo', id: '3', name: '青瓷骨灰罐', category: '骨灰盒', price: 1200, emoji: '🏺' },
  // 寿衣
  { kind: 'demo', id: '4', name: '传统寿衣·松鹤延年（男）', category: '寿衣', price: 980, emoji: '👘', isRecommended: true, canARTryOn: true, pattern: '松鹤延年' },
  { kind: 'demo', id: '5', name: '传统寿衣·牡丹凤凰（女）', category: '寿衣', price: 980, emoji: '👘', canARTryOn: true, pattern: '牡丹凤凰' },
  { kind: 'demo', id: '6', name: '现代简约寿衣（男）', category: '寿衣', price: 480, emoji: '👔', canARTryOn: true, pattern: '素雅' },
  { kind: 'demo', id: '7', name: '现代简约寿衣（女）', category: '寿衣', price: 480, emoji: '👗', canARTryOn: true, pattern: '素雅' },
  // 鲜花
  { kind: 'demo', id: '8', name: '白菊花束（大）', category: '鲜花', price: 188, emoji: '💐', isRecommended: true },
  { kind: 'demo', id: '9', name: '白玫瑰花篮', category: '鲜花', price: 288, emoji: '🌹' },
  { kind: 'demo', id: '10', name: '百合花礼盒', category: '鲜花', price: 168, emoji: '🌸' },
  // 祭祀用品
  { kind: 'demo', id: '11', name: '纸钱（传统套装）', category: '祭祀用品', price: 58, emoji: '📜' },
  { kind: 'demo', id: '12', name: '香烛礼盒', category: '祭祀用品', price: 128, emoji: '🕯️', isRecommended: true },
  { kind: 'demo', id: '13', name: '电子蜡烛（防风）', category: '祭祀用品', price: 68, emoji: '✨' },
  { kind: 'demo', id: '14', name: '祭祀礼盒（豪华）', category: '祭祀用品', price: 398, emoji: '🎁' },
]

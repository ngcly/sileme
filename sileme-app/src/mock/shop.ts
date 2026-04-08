import type { ShopProduct } from '@/types'

export const shopProducts: ShopProduct[] = [
  // 应急物资
  { id: 'e1', name: '低温遗体保存袋（专业级）', category: '应急物资', price: 298, emoji: '🧊', isEmergency: true, deliveryTime: '30分钟达' },
  { id: 'e2', name: '遗体清洁消毒套装', category: '应急物资', price: 188, emoji: '🧴', isEmergency: true, deliveryTime: '30分钟达' },
  { id: 'e3', name: '一次性接运手套（50双）', category: '应急物资', price: 68, emoji: '🧤', isEmergency: true, deliveryTime: '30分钟达' },
  { id: 'e4', name: '专业遗体防腐液（1L）', category: '应急物资', price: 358, emoji: '💧', isEmergency: true, deliveryTime: '30分钟达' },
  { id: 'e5', name: '遗体转运专用袋', category: '应急物资', price: 228, emoji: '🛍️', isEmergency: true, deliveryTime: '30分钟达' },
  // 非遗制品
  { id: 'h1', name: '景泰蓝骨灰盒（故宫授权）', category: '非遗制品', price: 28800, emoji: '🏺', isHeritage: true, craftsmanName: '王志远', craftsmanCert: '国家级非遗传承人' },
  { id: 'h2', name: '苏绣寿衣·松鹤延年', category: '非遗制品', price: 8800, emoji: '🧵', isHeritage: true, craftsmanName: '陈秀芳', craftsmanCert: '苏绣省级传承人', canARTryOn: true, pattern: '松鹤延年' },
  { id: 'h3', name: '景德镇青花手绘骨灰瓮', category: '非遗制品', price: 6800, emoji: '🏛️', isHeritage: true, craftsmanName: '李明远', craftsmanCert: '景德镇制瓷大师' },
  { id: 'h4', name: '蜀锦寿衣·牡丹富贵', category: '非遗制品', price: 5600, emoji: '🧶', isHeritage: true, craftsmanName: '张云锦', craftsmanCert: '蜀锦织造技艺传承人', canARTryOn: true, pattern: '牡丹富贵' },
  // 骨灰盒
  { id: '1', name: '实木桃木骨灰盒', category: '骨灰盒', price: 2800, emoji: '📦', isRecommended: true },
  { id: '2', name: '金丝楠木骨灰盒', category: '骨灰盒', price: 8800, emoji: '📦' },
  { id: '3', name: '青瓷骨灰罐', category: '骨灰盒', price: 1200, emoji: '🏺' },
  // 寿衣
  { id: '4', name: '传统寿衣·松鹤延年（男）', category: '寿衣', price: 980, emoji: '👘', isRecommended: true, canARTryOn: true, pattern: '松鹤延年' },
  { id: '5', name: '传统寿衣·牡丹凤凰（女）', category: '寿衣', price: 980, emoji: '👘', canARTryOn: true, pattern: '牡丹凤凰' },
  { id: '6', name: '现代简约寿衣（男）', category: '寿衣', price: 480, emoji: '👔', canARTryOn: true, pattern: '素雅' },
  { id: '7', name: '现代简约寿衣（女）', category: '寿衣', price: 480, emoji: '👗', canARTryOn: true, pattern: '素雅' },
  // 鲜花
  { id: '8', name: '白菊花束（大）', category: '鲜花', price: 188, emoji: '💐', isRecommended: true },
  { id: '9', name: '白玫瑰花篮', category: '鲜花', price: 288, emoji: '🌹' },
  { id: '10', name: '百合花礼盒', category: '鲜花', price: 168, emoji: '🌸' },
  // 祭祀用品
  { id: '11', name: '纸钱（传统套装）', category: '祭祀用品', price: 58, emoji: '📜' },
  { id: '12', name: '香烛礼盒', category: '祭祀用品', price: 128, emoji: '🕯️', isRecommended: true },
  { id: '13', name: '电子蜡烛（防风）', category: '祭祀用品', price: 68, emoji: '✨' },
  { id: '14', name: '祭祀礼盒（豪华）', category: '祭祀用品', price: 398, emoji: '🎁' },
]

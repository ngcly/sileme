import type { CemeteryPlot } from '@/types'

export const cemeteryPlots: CemeteryPlot[] = [
  { id: '1', name: '安宁园 A-01', type: 'normal', price: 28800, area: '1.2m²', orientation: '坐北朝南', features: ['松柏环绕', '交通便利', '双穴位'], available: true, position: { x: 22, y: 38 } },
  { id: '2', name: '青松苑 B-07', type: 'eco', price: 15600, area: '0.5m²', orientation: '坐西朝东', features: ['生态绿葬', '松树旁', '政府认证'], available: true, position: { x: 62, y: 28 } },
  { id: '3', name: '翠柏园 C-12', type: 'art', price: 45000, area: '1.8m²', orientation: '坐北朝南', features: ['艺术雕刻', '私密空间', '景观一流'], available: true, position: { x: 78, y: 52 } },
  { id: '4', name: '宁远轩 D-03', type: 'normal', price: 32000, area: '1.4m²', orientation: '坐东朝西', features: ['宽敞通道', '风水宝地', '家族可扩'], available: false, position: { x: 38, y: 62 } },
  { id: '5', name: '碧海区 E-05', type: 'sea', price: 8800, area: '骨灰撒海', orientation: '—', features: ['环保低碳', '海葬仪式', '纪念证书'], available: true, position: { x: 52, y: 22 } },
  { id: '6', name: '桃源居 F-09', type: 'eco', price: 12000, area: '0.6m²', orientation: '坐南朝北', features: ['树葬形式', '绿色环保', '可定制碑文'], available: true, position: { x: 85, y: 42 } },
]

export const PLOT_TYPE_META = {
  normal: { label: '传统墓', color: 'text-blue-600 bg-blue-50', markerColor: '#3B82F6', emoji: '🪦' },
  eco:    { label: '生态葬', color: 'text-green-600 bg-green-50', markerColor: '#22C55E', emoji: '🌿' },
  art:    { label: '艺术墓', color: 'text-purple-600 bg-purple-50', markerColor: '#A855F7', emoji: '🎨' },
  sea:    { label: '海葬',   color: 'text-cyan-600 bg-cyan-50',   markerColor: '#06B6D4', emoji: '🌊' },
}

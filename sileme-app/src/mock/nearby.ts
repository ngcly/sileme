import type { NearbyService } from '@/types'

export const nearbyServices: NearbyService[] = [
  { kind: 'demo', id: '1', name: '示例一馆', type: '殡仪馆', distance: '2.3km', rating: 4.5, hours: '24小时' },
  { kind: 'fiction', id: 'bridge', name: '奈何桥失物招领处', type: '虚构', distance: '', rating: 0, hours: '', story: '本处仅受理遗失的周末。经查询，您的周末已被调休领走。' },
  { kind: 'parody', id: 'lantern', name: '走马灯放映厅', type: '演绎', distance: '', rating: 0, hours: '', story: '借民俗题材编写的故事。放映员只肯快进加班片段，拒绝快进童年暑假。' },
  { kind: 'demo', id: '2', name: '示例二馆', type: '殡仪馆', distance: '5.6km', rating: 4.4, hours: '24小时' },
  { kind: 'demo', id: '3', name: '示例西园', type: '公墓', distance: '45km', rating: 4.8, hours: '08:00-17:30' },
  { kind: 'demo', id: '4', name: '示例东园', type: '公墓', distance: '38km', rating: 4.6, hours: '07:30-18:00' },
  { kind: 'demo', id: '5', name: '示例用品店', type: '殡葬用品', distance: '1.1km', rating: 4.3, hours: '09:00-20:00' },
  { kind: 'demo', id: '6', name: '示例花店', type: '花店', distance: '0.8km', rating: 4.7, hours: '08:00-21:00' },
]

export const initialNearbyReviews: Record<string, { user: string; rating: number; text: string; date: string }[]> = {
  '1': [
    { user: '王女士', rating: 5, text: '服务非常专业，人员态度温和，让家人得到了体面的安葬。', date: '2026-03-28' },
    { user: '李先生', rating: 4, text: '预约流程顺畅，等候区环境整洁，停车方便。', date: '2026-03-15' },
  ],
  '2': [
    { user: '张先生', rating: 5, text: '24小时接待，深夜处理得也很妥帖，收费透明。', date: '2026-04-01' },
    { user: '刘女士', rating: 4, text: '工作人员有耐心，帮我们办理了很多繁杂手续。', date: '2026-03-20' },
  ],
  '3': [
    { user: '赵先生', rating: 5, text: '环境优美，依山而建，是老人生前的心愿，非常满意。', date: '2026-03-10' },
  ],
  '4': [
    { user: '陈女士', rating: 4, text: '墓区规划整齐，绿化好，清明扫墓停车位充足。', date: '2026-02-28' },
  ],
  '5': [
    { user: '黄先生', rating: 4, text: '品种齐全，骨灰盒质量不错，价格实在。', date: '2026-03-25' },
  ],
  '6': [
    { user: '吴女士', rating: 5, text: '花束扎得很好看，白菊非常新鲜，配送很及时。', date: '2026-04-02' },
  ],
}

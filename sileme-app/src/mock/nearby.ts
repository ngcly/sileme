import type { NearbyService } from '@/types'

export const nearbyServices: NearbyService[] = [
  { id: '1', name: '北京市第一殡仪馆', type: '殡仪馆', distance: '2.3km', rating: 4.5, phone: '010-88888881', hours: '24小时' },
  { id: '2', name: '长安殡葬服务中心', type: '殡仪馆', distance: '5.6km', rating: 4.4, phone: '010-88888882', hours: '24小时' },
  { id: '3', name: '八达岭陵园', type: '公墓', distance: '45km', rating: 4.8, phone: '010-77777771', hours: '08:00-17:30' },
  { id: '4', name: '天寿陵园', type: '公墓', distance: '38km', rating: 4.6, phone: '010-77777772', hours: '07:30-18:00' },
  { id: '5', name: '裕龙殡葬用品店', type: '殡葬用品', distance: '1.1km', rating: 4.3, phone: '010-66666661', hours: '09:00-20:00' },
  { id: '6', name: '思念鲜花店', type: '花店', distance: '0.8km', rating: 4.7, phone: '010-55555551', hours: '08:00-21:00' },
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

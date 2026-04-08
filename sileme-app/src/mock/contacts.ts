import type { EmergencyContact, Will } from '@/types'

export const initialEmergencyContacts: EmergencyContact[] = [
  { id: '1', name: '张三', relationship: '配偶', phone: '13800138000', email: 'zhangsan@email.com', isPrimary: true, notifyOrder: 1 },
  { id: '2', name: '李四', relationship: '儿子', phone: '13900139000', email: 'lisi@email.com', isPrimary: false, notifyOrder: 2 },
]

export const initialWills: Will[] = [
  {
    id: '1',
    title: '主遗嘱',
    content: '本人去世后，所有财产由配偶张三继承...',
    createdAt: '2025-01-15',
    updatedAt: '2026-03-20',
    isActive: true,
    blockchainStatus: 'verified',
    blockchainTxHash: '0x7f3a9b2c1d8e4f5a...',
  },
]

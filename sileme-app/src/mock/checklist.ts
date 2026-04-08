import type { ChecklistItem } from '@/types'

export const initialChecklistItems: ChecklistItem[] = [
  { id: '1', title: '撰写遗嘱', description: '明确财产分配和身后事意愿', isCompleted: true, dueDate: '2026-06-01', priority: 'high' },
  { id: '2', title: '整理银行账户', description: '列出所有银行账户信息', isCompleted: true, dueDate: '2026-05-15', priority: 'normal' },
  { id: '3', title: '指定紧急联系人', description: '设置主要和次要紧急联系人', isCompleted: true, dueDate: '2026-04-20', priority: 'high' },
  { id: '4', title: '选择殡仪馆', description: '考察并选定服务机构', isCompleted: false, dueDate: '2026-07-01', priority: 'normal' },
  { id: '5', title: '安排告别仪式', description: '确定仪式形式和参与人员', isCompleted: false, dueDate: '2026-08-01', priority: 'low' },
]

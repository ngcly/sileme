import type { ChecklistItem } from '@/types'

export const initialChecklistItems: ChecklistItem[] = [
  { id: '1', title: '撰写遗嘱', description: '明确财产分配和身后事意愿', isCompleted: false, dueDate: '', priority: 'high' },
  { id: '2', title: '整理银行账户', description: '列出所有银行账户信息', isCompleted: false, dueDate: '', priority: 'normal' },
  { id: '3', title: '指定紧急联系人', description: '设置主要和次要紧急联系人', isCompleted: false, dueDate: '', priority: 'high' },
  { id: '4', title: '选择殡仪馆', description: '考察并选定服务机构', isCompleted: false, dueDate: '', priority: 'normal' },
  { id: '5', title: '安排告别仪式', description: '确定仪式形式和参与人员', isCompleted: false, dueDate: '', priority: 'low' },
]

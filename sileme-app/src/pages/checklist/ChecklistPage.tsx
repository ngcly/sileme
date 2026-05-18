import { useNavigation, usePlanning } from '@/contexts'
import { Check, ChevronRight, Plus } from 'lucide-react'

export default function ChecklistPage() {
  const { setCurrentPage, handleServiceCardClick } = useNavigation()
  const { checklistItems } = usePlanning()

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('profile')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-medium">生前清单</h1>
        </div>
      </div>
      <div className="p-5 space-y-3">
        {checklistItems.map(item => (
          <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-start gap-3">
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                item.isCompleted ? 'bg-green-500 border-green-500' : 'border-gray-300'
              }`}>
                {item.isCompleted && <Check className="w-3 h-3 text-white" />}
              </div>
              <div className="flex-1">
                <div className={`font-medium ${item.isCompleted ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                  {item.title}
                </div>
                <div className="text-sm text-gray-500 mt-1">{item.description}</div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-gray-400">截止: {item.dueDate}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    item.priority === 'high' ? 'bg-red-100 text-red-600' :
                    item.priority === 'normal' ? 'bg-blue-100 text-blue-600' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {item.priority === 'high' ? '紧急' : item.priority === 'normal' ? '普通' : '延期'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
        <button className="w-full py-4 border-2 border-dashed border-gray-300 rounded-2xl text-gray-400 flex items-center justify-center gap-2">
          <Plus className="w-5 h-5" />
          添加新事项
        </button>
      </div>
    </div>
  
  )
}

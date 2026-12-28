import { useNavigation, useHome, usePlanning } from '@/contexts'
import type { ServiceItem } from '@/types'
import { Bell, BookOpen, Check, ChevronDown, ChevronRight, FileText, Film, HeartHandshake, MapPin, ShoppingCart, Smartphone } from 'lucide-react'

export default function HomePage() {
  const { setCurrentPage, handleServiceCardClick } = useNavigation()
  const { expandedSection, setExpandedSection, isLongPressing, longPressProgress, handleLongPressStart, handleLongPressEnd } = useHome()
  const { checklistItems, setChecklistItems } = usePlanning()

  const serviceGrid: ServiceItem[] = [
    { id: '1', title: '临终规划', icon: <FileText className="w-6 h-6" />, color: 'bg-[#2E4E7E]' },
    { id: '3', title: '云上灵堂', icon: <Film className="w-6 h-6" />, color: 'bg-amber-500' },
    { id: '2', title: '生命驿站', icon: <HeartHandshake className="w-6 h-6" />, color: 'bg-teal-500' },
    { id: '4', title: '服务预约', icon: <ShoppingCart className="w-6 h-6" />, color: 'bg-[#9C2B2B]' },
    { id: '5', title: '周边服务', icon: <MapPin className="w-6 h-6" />, color: 'bg-sky-500' },
    { id: '6', title: '丧葬百科', icon: <BookOpen className="w-6 h-6" />, color: 'bg-violet-500' },
  ]

  const renderServiceCard = (item: ServiceItem) => (
    <div
      key={item.id}
      onClick={() => handleServiceCardClick(item.id)}
      className="bg-white rounded-2xl p-4 shadow-sm flex flex-col items-center justify-center gap-2 cursor-pointer active:scale-95 transition-transform"
    >
      <div className={`${item.color} w-12 h-12 rounded-xl flex items-center justify-center text-white`}>
        {item.icon}
      </div>
      <span className="text-sm text-gray-700">{item.title}</span>
    </div>
  )

  return (
    <div className="pb-20">
      <div className="bg-gradient-to-b from-[#2E4E7E] to-[#2E4E7E]/90 pb-4 pt-12 px-5 rounded-b-3xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-xl">
              💀
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">死了么</h1>
              <p className="text-white/70 text-xs">死了别叫妈，就叫死了么</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setCurrentPage('notifications')} className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
              <Bell className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        <div
          onClick={() => setCurrentPage('device')}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 cursor-pointer active:scale-98 transition-transform"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-white/90 text-sm font-medium">智能监护</span>
            <span className="text-green-400 text-xs flex items-center gap-1">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              设备已连接
            </span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">72</div>
                <div className="text-white/60 text-xs">心率</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">98%</div>
                <div className="text-white/60 text-xs">血氧</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">正常</div>
                <div className="text-white/60 text-xs">状态</div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <Smartphone className="w-4 h-4 text-white/60" />
              <span className="text-white/50 text-xs">点击管理</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 -mt-6 relative z-10">
        <div 
          className={`bg-gradient-to-br from-[#9C2B2B] to-[#7A2020] rounded-full h-16 flex items-center justify-center relative overflow-hidden ${isLongPressing ? 'scale-95' : ''}`}
          onMouseDown={handleLongPressStart}
          onMouseUp={handleLongPressEnd}
          onMouseLeave={handleLongPressEnd}
          onTouchStart={handleLongPressStart}
          onTouchEnd={handleLongPressEnd}
        >
          {isLongPressing && (
            <div 
              className="absolute inset-0 bg-white/20 transition-all duration-75"
              style={{ width: `${longPressProgress}%` }}
            />
          )}
          <span className="text-white font-medium text-sm relative z-10">
            {isLongPressing ? `${Math.round(longPressProgress)}%` : '长按启动一键收尸'}
          </span>
        </div>
      </div>

      <div className="px-5 mt-6">
        <div className="grid grid-cols-3 gap-3">
          {serviceGrid.map(renderServiceCard)}
        </div>
      </div>

      <div className="px-5 mt-6">
        <div 
          className="bg-white rounded-2xl overflow-hidden shadow-sm"
          onClick={() => setExpandedSection(expandedSection === 'checklist' ? null : 'checklist')}
        >
          <div className="p-4 flex items-center justify-between bg-gradient-to-r from-[#2E4E7E] to-[#3D6A9E]">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5 text-white" />
              <span className="text-white font-medium">生前清单</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white/80 text-sm">{checklistItems.filter(i => i.isCompleted).length}/{checklistItems.length}</span>
              {expandedSection === 'checklist' ? 
                <ChevronDown className="w-4 h-4 text-white" /> : 
                <ChevronRight className="w-4 h-4 text-white" />
              }
            </div>
          </div>
          
          {expandedSection === 'checklist' && (
            <div className="p-3 space-y-2">
              {checklistItems.map(item => (
                <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setChecklistItems(prev => prev.map(i => i.id === item.id ? { ...i, isCompleted: !i.isCompleted } : i))
                    }}
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${item.isCompleted ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}
                  >
                    {item.isCompleted && <Check className="w-3 h-3 text-white" />}
                  </button>
                  <div className="flex-1">
                    <div className={`text-sm ${item.isCompleted ? 'text-gray-400 line-through' : 'text-gray-800'}`}>{item.title}</div>
                    <div className="text-xs text-gray-400">{item.dueDate}</div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    item.priority === 'high' ? 'bg-red-100 text-red-600' :
                    item.priority === 'normal' ? 'bg-blue-100 text-blue-600' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {item.priority === 'high' ? '紧急' : item.priority === 'normal' ? '普通' : '延期'}
                  </span>
                </div>
              ))}
              <button 
                onClick={(e) => { e.stopPropagation(); setCurrentPage('checklist'); }}
                className="w-full py-3 text-[#2E4E7E] text-sm font-medium"
              >
                查看全部清单
              </button>
            </div>
          )}
        </div>
      </div>

    </div>
  
  )
}

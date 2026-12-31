import { PageHeader } from '@/components/layout/PageHeader'
import { useState } from 'react'
import {useService,useNavigation} from '@/contexts'
import {Check, Circle, Star, Users,UserRound} from 'lucide-react'
import {
  CEMETERY_STYLES,
  CEREMONY_TEMPLATES,
  CONSULTANTS,
  HEARSE_STYLES,
  PACKAGES,
  SERVICES,
} from './data'

export interface BookingTarget {
  packageId: string | null
  serviceId: string | null
}

interface BookingSheetProps {
  target: BookingTarget
  onClose: () => void
  onViewOrder: (id:string) => void
}

export function BookingSheet({ target, onClose, onViewOrder }: BookingSheetProps) {
  const {record}=useService()
  const {leaf,showLeaf,depth,setCurrentPage}=useNavigation()
  const bookingStep=Number(leaf)||1
  function setBookingStep(next:number){showLeaf(String(next))}
  const [selectedConsultant, setSelectedConsultant] = useState<string | null>(null)
  const [bookingDate, setBookingDate] = useState('')
  const [bookingTime, setBookingTime] = useState('10:00')
  const [timeInput,setTimeInput]=useState('')
  const time=bookingTime==='自定义'?timeInput:bookingTime
  const [bookingLocation, setBookingLocation] = useState('')
  const [bookingNotes, setBookingNotes] = useState('')
  const [selectedHearse, setSelectedHearse] = useState<string | null>(null)
  const [selectedCemetery, setSelectedCemetery] = useState<string | null>(null)
  const [selectedCeremony, setSelectedCeremony] = useState<string | null>(null)
  const bookingDone=leaf.startsWith('booked/')?leaf.slice(7):''
  const returnToList=()=>history.state?.silemeV2?.previous==='funeral-service'
    ?history.go(-depth-1)
    :setCurrentPage('funeral-service')

  const isCustomPackage = target.packageId === 'custom'

  const selectedName = target.packageId
    ? `${PACKAGES.find((p) => p.id === target.packageId)?.name ?? ''}套餐`
    : SERVICES.find((s) => s.id === target.serviceId)?.name ?? ''

  const selectedPrice = target.packageId
    ? PACKAGES.find((p) => p.id === target.packageId)?.price ?? 0
    : SERVICES.find((s) => s.id === target.serviceId)?.price ?? 0

  const selectedConsultantName =
    CONSULTANTS.find((c) => c.id === selectedConsultant)?.name ?? '未选择'

  const bookingStepTitle = () => {
    if (bookingDone) return '模拟预约完成'
    switch (bookingStep) {
      case 1:
        return '服务确认'
      case 2:
        return '时间地点'
      case 3:
        return '个性化定制'
      case 4:
        return '模拟预约'
      default:
        return '预约'
    }
  }

  const handleNextStep = () => {
    if (bookingStep === 2 && !isCustomPackage) {
      setBookingStep(4)
    } else {
      setBookingStep(bookingStep+1)
    }
  }

  return (
    <div className="bg-surface min-h-screen pb-20">
      <div>
        <PageHeader title={bookingStepTitle()} onBack={bookingDone?returnToList:onClose}/>
        {!bookingDone && (
          <div className="flex items-center justify-center gap-1 py-4 px-2">
            {[1, 2, 3, 4].map((step) => {
              if (!isCustomPackage && step === 3) return null
              const actualStep = !isCustomPackage && step === 4 ? 3 : step
              const isActive =
                bookingStep === step || (!isCustomPackage && bookingStep === 4 && step === 4)
              const isDone =
                bookingStep > step || (!isCustomPackage && bookingStep === 4 && step < 4)
              const stepLabels: Record<number, string> = {
                1: '服务确认',
                2: '时间地点',
                3: '个性定制',
                4: '模拟预约',
              }
              return (
                <div key={step} className="flex items-center gap-2">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                        isActive
                          ? 'bg-brand text-white'
                          : isDone
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      {isDone && !isActive ? <Check className="w-3.5 h-3.5" /> : actualStep}
                    </div>
                    <span className="text-[10px] text-gray-400 mt-0.5 whitespace-nowrap">
                      {stepLabels[step]}
                    </span>
                  </div>
                  {step < (isCustomPackage ? 4 : 3) && (
                    <div
                      className={`w-3 h-0.5 mb-3 ${
                        bookingStep > step ? 'bg-green-400' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              )
            })}
          </div>
        )}

        <div className="px-5 pb-8">
          {bookingStep === 1 && !bookingDone && (
            <div>
              <div className="bg-gray-50 rounded-2xl p-4 mb-4">
                <p className="text-xs text-gray-400 mb-1">模拟示例 · 请使用虚构资料</p>
                <p className="text-base font-bold text-gray-800">{selectedName}</p>
                <p className="text-brand font-bold mt-1">
                  {selectedPrice > 0 ? `¥${selectedPrice.toLocaleString()}` : '免费咨询'}
                </p>
              </div>

              <div className="mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-4 h-4 text-brand" />
                  <p className="text-sm font-medium text-gray-700">选择顾问</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {CONSULTANTS.map((c) => (
                    <button
                      key={c.id}
                      aria-pressed={selectedConsultant===c.id}
                      onClick={() => setSelectedConsultant(selectedConsultant===c.id?null:c.id)}
                      className={`flex-shrink-0 bg-white rounded-2xl p-3 text-left border-2 transition-colors ${
                        selectedConsultant === c.id
                          ? 'border-brand bg-brand/5'
                          : 'border-gray-100'
                      }`}
                    >
                      <div className="text-2xl mb-2"><UserRound size={22}/></div>
                      <p className="text-sm font-bold text-gray-800">{c.name}</p>
                      <p className="text-xs text-gray-400">{c.title}</p>
                      <p className="text-xs text-gray-400">{c.exp}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-3 h-3 text-accent fill-accent" />
                        <span className="text-xs text-accent font-medium">{c.rating}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setBookingStep(2)}
                className="w-full bg-brand text-white py-3 rounded-2xl font-medium text-sm"
              >
                下一步
              </button>
            </div>
          )}

          {bookingStep === 2 && !bookingDone && (
            <div>
              <div className="space-y-4 mb-6">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">服务日期</label>
                  <input
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-1 block">服务时间</label>
                  <div className="flex gap-2 flex-wrap">
                    {['09:00', '10:00', '14:00', '自定义'].map((t) => (
                      <button
                        key={t}
                        aria-pressed={bookingTime===t}
                        onClick={() => setBookingTime(t)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium border transition-colors ${
                          bookingTime === t
                            ? 'bg-brand text-white border-brand'
                            : 'bg-white text-gray-600 border-gray-200'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  {bookingTime==='自定义'&&<input type="time" aria-label="自定义服务时间" className="w-full mt-2 border p-2" value={timeInput} onChange={e=>setTimeInput(e.target.value)}/>}
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-1 block">服务地点</label>
                  <input
                    type="text"
                    value={bookingLocation}
                    onChange={(e) => setBookingLocation(e.target.value)}
                    placeholder="请输入服务地点或殡仪馆名称"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-brand"
                  />
                </div>

                <div>
                  <label className="text-xs text-gray-500 mb-1 block">备注</label>
                  <textarea
                    value={bookingNotes}
                    onChange={(e) => setBookingNotes(e.target.value)}
                    placeholder="其他特殊需求或说明..."
                    rows={3}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-300 focus:outline-none focus:border-brand resize-none"
                  />
                </div>
              </div>

              <button
                disabled={!time} onClick={handleNextStep}
                className="w-full bg-brand text-white py-3 rounded-2xl font-medium text-sm"
              >
                下一步
              </button>
            </div>
          )}

          {bookingStep === 3 && isCustomPackage && !bookingDone && (
            <div>
              <div className="space-y-5 mb-6">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">灵车风格</p>
                  <div className="grid grid-cols-2 gap-2">
                    {HEARSE_STYLES.map((h) => (
                      <button
                        key={h.id}
                        aria-pressed={selectedHearse===h.id}
                        onClick={() => setSelectedHearse(selectedHearse===h.id?null:h.id)}
                        className={`flex items-center gap-2 p-3 rounded-xl border transition-colors ${
                          selectedHearse === h.id
                            ? 'border-brand bg-brand/5'
                            : 'border-gray-100 bg-white'
                        }`}
                      >
                        {selectedHearse===h.id?<Check size={16}/>:<Circle size={16}/>}
                        <span className="text-xs text-gray-700 text-left">{h.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">虚拟墓地景观</p>
                  <div className="grid grid-cols-2 gap-2">
                    {CEMETERY_STYLES.map((c) => (
                      <button
                        key={c.id}
                        aria-pressed={selectedCemetery===c.id}
                        onClick={() => setSelectedCemetery(selectedCemetery===c.id?null:c.id)}
                        className={`flex items-center gap-2 p-3 rounded-xl border transition-colors ${
                          selectedCemetery === c.id
                            ? 'border-brand bg-brand/5'
                            : 'border-gray-100 bg-white'
                        }`}
                      >
                        {selectedCemetery===c.id?<Check size={16}/>:<Circle size={16}/>}
                        <span className="text-xs text-gray-700 text-left">{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">告别仪式模板</p>
                  <div className="grid grid-cols-2 gap-2">
                    {CEREMONY_TEMPLATES.map((t) => (
                      <button
                        key={t.id}
                        aria-pressed={selectedCeremony===t.id}
                        onClick={() => setSelectedCeremony(selectedCeremony===t.id?null:t.id)}
                        className={`flex items-center gap-2 p-3 rounded-xl border transition-colors ${
                          selectedCeremony === t.id
                            ? 'border-brand bg-brand/5'
                            : 'border-gray-100 bg-white'
                        }`}
                      >
                        {selectedCeremony===t.id?<Check size={16}/>:<Circle size={16}/>}
                        <span className="text-xs text-gray-700 text-left">{t.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setBookingStep(4)}
                className="w-full bg-brand text-white py-3 rounded-2xl font-medium text-sm"
              >
                下一步
              </button>
            </div>
          )}

          {bookingStep === 4 && !bookingDone && (
            <div>
              <div className="bg-gray-50 rounded-2xl p-4 mb-4 space-y-3">
                <h3 className="text-sm font-bold text-gray-700 mb-2">预约信息确认</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">服务</span>
                    <span className="text-gray-800 font-medium">{selectedName}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">顾问</span>
                    <span className="text-gray-800 font-medium">{selectedConsultantName}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">日期</span>
                    <span className="text-gray-800 font-medium">{bookingDate || '待确认'}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">时间</span>
                    <span className="text-gray-800 font-medium">{time}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">地点</span>
                    <span className="text-gray-800 font-medium text-right max-w-[60%]">
                      {bookingLocation || '待确认'}
                    </span>
                  </div>
                  {bookingNotes&&<p className="break-words">备注 · {bookingNotes}</p>}
                  {isCustomPackage && (
                    <>
                      {selectedHearse && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">灵车</span>
                          <span className="text-gray-800 font-medium">
                            {HEARSE_STYLES.find((h) => h.id === selectedHearse)?.name}
                          </span>
                        </div>
                      )}
                      {selectedCemetery && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">墓地景观</span>
                          <span className="text-gray-800 font-medium">
                            {CEMETERY_STYLES.find((c) => c.id === selectedCemetery)?.name}
                          </span>
                        </div>
                      )}
                      {selectedCeremony && (
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">仪式模板</span>
                          <span className="text-gray-800 font-medium">
                            {CEREMONY_TEMPLATES.find((t) => t.id === selectedCeremony)?.name}
                          </span>
                        </div>
                      )}
                    </>
                  )}
                  <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
                    <span className="text-gray-500 font-medium">费用</span>
                    <span className="text-brand font-bold">
                      {selectedPrice === 0 ? '免费咨询' : `¥${selectedPrice.toLocaleString()}`}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  const lines=[selectedConsultantName,(bookingDate||'日期待定')+' · '+time,
                    HEARSE_STYLES.find(x=>x.id===selectedHearse)?.name??'', CEMETERY_STYLES.find(x=>x.id===selectedCemetery)?.name??'',
                    CEREMONY_TEMPLATES.find(x=>x.id===selectedCeremony)?.name??''].filter(Boolean)
                  const id=record({kind:'预约',name:selectedName,amount:selectedPrice,lines})
                  showLeaf('booked/'+id,true)
                }}
                className="w-full bg-brand text-white py-3 rounded-2xl font-medium text-sm"
              >
                完成模拟预约
              </button>
            </div>
          )}

          {bookingDone && (
            <div className="flex flex-col items-center py-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Check className="w-10 h-10 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">模拟预约完成！</h3>
              <p className="text-sm text-gray-400 text-center mb-8">
                仅供演示，未向机构发送预约
              </p>
              <button
                onClick={()=>onViewOrder(bookingDone)}
                className="w-full bg-brand text-white py-3 rounded-2xl font-medium text-sm mb-3"
              >
                查看本次预约
              </button>
              <button
                onClick={returnToList}
                className="w-full bg-gray-100 text-gray-600 py-3 rounded-2xl font-medium text-sm"
              >
                返回服务列表
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

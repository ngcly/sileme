import { useNavigation, usePlanning } from '@/contexts'
import { Check, ChevronRight, Save } from 'lucide-react'

export default function MedicalPage() {
  const { setCurrentPage, handleServiceCardClick } = useNavigation()
  const { medicalWish, setMedicalWish, medicalSaved, handleMedicalSave } = usePlanning()

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('planning')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-medium">医疗意愿</h1>
        </div>
      </div>

      <div className="p-5 space-y-4">
        <p className="text-sm text-gray-500">当您无法表达意愿时，这些选择将作为您的医疗决策依据。</p>

        {/* 心肺复苏 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">❤️ 心肺复苏 (CPR)</h3>
          <div className="flex gap-2">
            {(['yes', 'no', 'unsure'] as const).map(option => (
              <button
                key={option}
                onClick={() => setMedicalWish({...medicalWish, cprWish: option})}
                className={`flex-1 py-2 rounded-xl text-sm transition-all ${
                  medicalWish.cprWish === option 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option === 'yes' ? '愿意' : option === 'no' ? '不愿意' : '不确定'}
              </button>
            ))}
          </div>
        </div>

        {/* 呼吸机 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">💨 呼吸机维持</h3>
          <div className="flex gap-2">
            {(['yes', 'no', 'unsure'] as const).map(option => (
              <button
                key={option}
                onClick={() => setMedicalWish({...medicalWish, ventilatorWish: option})}
                className={`flex-1 py-2 rounded-xl text-sm transition-all ${
                  medicalWish.ventilatorWish === option 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option === 'yes' ? '愿意' : option === 'no' ? '不愿意' : '不确定'}
              </button>
            ))}
          </div>
        </div>

        {/* 鼻饲 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">🍼 鼻饲管喂食</h3>
          <div className="flex gap-2">
            {(['yes', 'no', 'unsure'] as const).map(option => (
              <button
                key={option}
                onClick={() => setMedicalWish({...medicalWish, tubeFeedingWish: option})}
                className={`flex-1 py-2 rounded-xl text-sm transition-all ${
                  medicalWish.tubeFeedingWish === option 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option === 'yes' ? '愿意' : option === 'no' ? '不愿意' : '不确定'}
              </button>
            ))}
          </div>
        </div>

        {/* 透析 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">🩸 透析治疗</h3>
          <div className="flex gap-2">
            {(['yes', 'no', 'unsure'] as const).map(option => (
              <button
                key={option}
                onClick={() => setMedicalWish({...medicalWish, dialysisWish: option})}
                className={`flex-1 py-2 rounded-xl text-sm transition-all ${
                  medicalWish.dialysisWish === option 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option === 'yes' ? '愿意' : option === 'no' ? '不愿意' : '不确定'}
              </button>
            ))}
          </div>
        </div>

        {/* 器官捐赠 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">💚 器官捐赠</h3>
          <div className="flex gap-2">
            {(['yes', 'no', 'unsure'] as const).map(option => (
              <button
                key={option}
                onClick={() => setMedicalWish({...medicalWish, organDonor: option})}
                className={`flex-1 py-2 rounded-xl text-sm transition-all ${
                  medicalWish.organDonor === option 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option === 'yes' ? '愿意' : option === 'no' ? '不愿意' : '不确定'}
              </button>
            ))}
          </div>
        </div>

        {/* 镇痛管理 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">💊 镇痛管理</h3>
          <div className="flex gap-2">
            {(['comfort', 'extend', 'unsure'] as const).map(option => (
              <button
                key={option}
                onClick={() => setMedicalWish({...medicalWish, painManagement: option})}
                className={`flex-1 py-2 rounded-xl text-sm transition-all ${
                  medicalWish.painManagement === option 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option === 'comfort' ? '舒适优先' : option === 'extend' ? '延长生命' : '不确定'}
              </button>
            ))}
          </div>
        </div>

        {/* 附加说明 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">📝 附加说明</h3>
          <textarea
            value={medicalWish.additionalNotes}
            onChange={(e) => setMedicalWish({...medicalWish, additionalNotes: e.target.value})}
            placeholder="请输入您对医疗决策的其他说明..."
            className="w-full h-24 p-3 bg-gray-50 rounded-xl text-sm resize-none"
          />
        </div>

        <button
          onClick={handleMedicalSave}
          className={`w-full py-4 rounded-2xl font-medium flex items-center justify-center gap-2 transition-all ${
            medicalSaved ? 'bg-green-500 text-white' : 'bg-[#2E4E7E] text-white'
          }`}
        >
          {medicalSaved ? <><Check className="w-5 h-5" />已保存</> : <><Save className="w-5 h-5" />保存医疗意愿</>}
        </button>
      </div>
    </div>
  
  )
}

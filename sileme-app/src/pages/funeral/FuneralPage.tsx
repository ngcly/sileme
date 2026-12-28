import { useState } from 'react'
import { useNavigation, usePlanning, useAR } from '@/contexts'
import { Check, ChevronRight, MapPin, Save } from 'lucide-react'

export default function FuneralPage() {
  const { setActiveTab, setCurrentPage } = useNavigation()
  const { funeralPref, setFuneralPref, funeralSaved, handleFuneralSave } = usePlanning()
  const { setArOriginTab, setArPurpose, setArViewMode, setShowARView } = useAR()

  const [musicGenerating, setMusicGenerating] = useState(false)
  const [musicSuggestions, setMusicSuggestions] = useState<string[]>([])

  const handleMusicAI = () => {
    setMusicGenerating(true)
    setMusicSuggestions([])
    setTimeout(() => {
      setMusicSuggestions(['《高山流水》古琴独奏', '《送别》李叔同词·弘一法师', '《梁祝》小提琴协奏曲'])
      setMusicGenerating(false)
    }, 1800)
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentPage('planning')} className="text-white">
            <ChevronRight className="w-5 h-5 rotate-180" />
          </button>
          <h1 className="text-white font-medium">丧葬偏好</h1>
        </div>
      </div>

      <div className="p-5 space-y-4">
        {/* 遗体处理方式 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">处理方式</h3>
          <div className="grid grid-cols-3 gap-2">
            {['火化', '土葬', '生态葬'].map(option => (
              <button
                key={option}
                onClick={() => setFuneralPref({...funeralPref, bodyDisposal: option})}
                className={`py-2 rounded-xl text-sm transition-all ${
                  funeralPref.bodyDisposal === option 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* 仪式类型 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">仪式类型</h3>
          <div className="grid grid-cols-2 gap-2">
            {['告别仪式', '追思会', '宗教仪式', '一切从简'].map(option => (
              <button
                key={option}
                onClick={() => setFuneralPref({...funeralPref, ceremonyType: option})}
                className={`py-2 rounded-xl text-sm transition-all ${
                  funeralPref.ceremonyType === option 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* 宗教类型 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">宗教信仰</h3>
          <div className="grid grid-cols-4 gap-2">
            {['佛教', '道教', '基督教', '无'].map(option => (
              <button
                key={option}
                onClick={() => setFuneralPref({...funeralPref, religionType: option})}
                className={`py-2 rounded-xl text-sm transition-all ${
                  funeralPref.religionType === option 
                    ? 'bg-purple-500 text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* 下葬地点 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">安葬地点</h3>
          <input
            type="text"
            value={funeralPref.burialLocation}
            onChange={(e) => setFuneralPref({...funeralPref, burialLocation: e.target.value})}
            placeholder="请输入您希望安葬的地点"
            className="w-full p-3 bg-gray-50 rounded-xl text-sm mb-3"
          />
          <button
            onClick={() => { setArOriginTab('home'); setArPurpose('select'); setArViewMode('ar'); setActiveTab('soul'); setCurrentPage('soul'); setShowARView(true) }}
            className="w-full py-2.5 bg-[#2E4E7E]/10 text-[#2E4E7E] rounded-xl text-sm font-medium flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <MapPin className="w-4 h-4" /> AR实景选墓
          </button>
        </div>

        {/* 棺木类型 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">棺木选择</h3>
          <div className="grid grid-cols-3 gap-2">
            {['实木', '简易', '环保'].map(option => (
              <button
                key={option}
                onClick={() => setFuneralPref({...funeralPref, coffinType: option})}
                className={`py-2 rounded-xl text-sm transition-all ${
                  funeralPref.coffinType === option 
                    ? 'bg-[#2E4E7E] text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* 音乐偏好 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-gray-800">音乐偏好</h3>
            <button
              onClick={handleMusicAI}
              disabled={musicGenerating}
              className="flex items-center gap-1.5 bg-[#2E4E7E]/10 text-[#2E4E7E] text-xs px-3 py-1.5 rounded-full active:scale-95 transition-transform disabled:opacity-50"
            >
              {musicGenerating ? '生成中…' : '✨ AI推荐曲目'}
            </button>
          </div>
          <input
            type="text"
            value={funeralPref.musicPreferences}
            onChange={(e) => setFuneralPref({...funeralPref, musicPreferences: e.target.value})}
            placeholder="请输入您希望播放的音乐"
            className="w-full p-3 bg-gray-50 rounded-xl text-sm"
          />
          {musicSuggestions.length > 0 && (
            <div className="mt-3 space-y-2">
              <p className="text-xs text-gray-400">AI 推荐 · 点击采用</p>
              {musicSuggestions.map((song, i) => (
                <button
                  key={i}
                  onClick={() => setFuneralPref({...funeralPref, musicPreferences: song})}
                  className="w-full text-left p-3 bg-blue-50 border border-blue-100 rounded-xl text-sm text-[#2E4E7E] active:bg-blue-100"
                >
                  🎵 {song}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 花束偏好 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">花束选择</h3>
          <input
            type="text"
            value={funeralPref.flowerPreferences}
            onChange={(e) => setFuneralPref({...funeralPref, flowerPreferences: e.target.value})}
            placeholder="请输入您希望使用的花束"
            className="w-full p-3 bg-gray-50 rounded-xl text-sm"
          />
        </div>

        {/* 讣告文本 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">讣告内容</h3>
          <textarea
            value={funeralPref.obituaryText}
            onChange={(e) => setFuneralPref({...funeralPref, obituaryText: e.target.value})}
            placeholder="请输入您希望在讣告中显示的内容..."
            className="w-full h-24 p-3 bg-gray-50 rounded-xl text-sm resize-none"
          />
        </div>

        {/* 预算范围 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">预算范围</h3>
          <div className="grid grid-cols-3 gap-2">
            {['3万以下', '3-5万', '5-10万', '10-20万', '20万以上', '不限'].map(option => (
              <button
                key={option}
                onClick={() => setFuneralPref({...funeralPref, budgetRange: option})}
                className={`py-2 rounded-xl text-sm transition-all ${
                  funeralPref.budgetRange === option 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* 特殊说明 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium text-gray-800 mb-3">特殊说明</h3>
          <textarea
            value={funeralPref.specialInstructions}
            onChange={(e) => setFuneralPref({...funeralPref, specialInstructions: e.target.value})}
            placeholder="请输入任何其他特殊要求或说明..."
            className="w-full h-24 p-3 bg-gray-50 rounded-xl text-sm resize-none"
          />
        </div>

        <button
          onClick={handleFuneralSave}
          className={`w-full py-4 rounded-2xl font-medium flex items-center justify-center gap-2 transition-all ${
            funeralSaved ? 'bg-green-500 text-white' : 'bg-purple-500 text-white'
          }`}
        >
          {funeralSaved ? <><Check className="w-5 h-5" />已保存</> : <><Save className="w-5 h-5" />保存丧葬偏好</>}
        </button>
      </div>
    </div>
  
  )
}

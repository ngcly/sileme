import { useState } from 'react'
import { ShieldCheck, X } from 'lucide-react'
import { useProfile } from '@/contexts'

export function SeriousModeHint() {
  const { seriousMode, setSeriousMode } = useProfile()
  const [dismissed, setDismissed] = useState(false)

  if (seriousMode || dismissed) return null

  return (
    <div className="mx-5 mt-3 bg-brand/10 border border-brand/20 rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5">
      <ShieldCheck className="w-4 h-4 text-brand flex-shrink-0" />
      <p className="text-xs text-gray-700 flex-1 leading-snug">
        如需专注办理事宜，可随时切换为无娱乐内容的正常版
      </p>
      <button
        onClick={() => setSeriousMode(true)}
        className="text-xs font-medium bg-brand text-white px-2.5 py-1 rounded-lg flex-shrink-0"
      >
        切换正常版
      </button>
      <button
        onClick={() => setDismissed(true)}
        aria-label="关闭提示"
        className="text-gray-400 hover:text-gray-700 flex-shrink-0"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  )
}

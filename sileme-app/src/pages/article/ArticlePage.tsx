import { useNavigation, useExplore } from '@/contexts'
import { ChevronRight } from 'lucide-react'

export default function ArticlePage() {
  const { setCurrentPage } = useNavigation()
  const { selectedArticle, setSelectedArticle } = useExplore()
if (!selectedArticle) return null
    return (
      <div className="bg-white min-h-screen pb-20">
        <div className="bg-[#2E4E7E] pt-12 pb-4 px-5">
          <div className="flex items-center gap-3">
            <button onClick={() => { setSelectedArticle(null); setCurrentPage('encyclopedia') }} className="text-white">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
            <span className="text-white/80 text-sm">{selectedArticle.tag}</span>
          </div>
        </div>
        <div className="p-5">
          <h1 className="text-xl font-bold text-gray-900 mb-4 leading-snug">{selectedArticle.title}</h1>
          <div className="text-sm text-gray-600 leading-7 whitespace-pre-line">{selectedArticle.content}</div>
        </div>
      </div>
    )
}

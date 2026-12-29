import { useNavigation, useExplore } from '@/contexts'
import { PageHeader } from '@/components/layout/PageHeader'

export default function ArticlePage() {
  const { setCurrentPage } = useNavigation()
  const { selectedArticle, setSelectedArticle } = useExplore()
if (!selectedArticle) return null
    return (
      <div className="bg-white min-h-screen pb-20">
        <PageHeader
          title={selectedArticle.tag}
          onBack={() => { setSelectedArticle(null); setCurrentPage('encyclopedia') }}
        />
        <div className="p-5">
          <h1 className="text-xl font-bold text-gray-900 mb-4 leading-snug">{selectedArticle.title}</h1>
          <div className="text-sm text-gray-600 leading-7 whitespace-pre-line">{selectedArticle.content}</div>
        </div>
      </div>
    )
}

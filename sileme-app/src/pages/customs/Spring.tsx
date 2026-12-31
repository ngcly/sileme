import { Mark } from '@/components/ContentMark'
import { Reference } from '@/components/Reference'
import { useNavigation } from '@/contexts'
import { stale } from '@/services/guide'

export default function Spring(){
  const {readArticle}=useNavigation()
  return <section className="bg-white rounded-2xl p-4 my-4">
    <Mark kind="practical" note="北京 · 节气资料"/>
    {!stale('spring') && <button className="block text-brand font-semibold py-3" onClick={()=>readArticle('spring')}>清明，带一只风筝出门 →</button>}
    <Reference id="spring"/>
  </section>
}

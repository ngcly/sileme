import { useNavigation } from '@/contexts'
import { Illustration } from '@/components/Print'
import { additions } from '@/pages/coordination/prints'

export default function Extensions({step=0}:{step?:number}){
  const {openItem,setCurrentPage:go}=useNavigation()
  const picks=additions.filter(x=>!step||x[0]===step)
  return <section className="additions">
    <div className="between"><h2>地府加项</h2><small>虚拟恶搞 · 只用本人纸替身</small></div>
    <div className={picks.length===2?'two':''}>{picks.map(([,label,id,art])=>
      <button key={id} onClick={()=>id==='curtain'?go('pickup-custom'):id==='reborn'?go('reincarnation'):openItem('paper-show',id)}>
        <Illustration name={art}/>{label}
      </button>)}</div>
  </section>
}

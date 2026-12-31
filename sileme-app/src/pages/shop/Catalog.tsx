import { Package, Shield, ShoppingCart } from 'lucide-react'
import { useShop,useNavigation } from '@/contexts'
import { Illustration } from '@/components/Print'
import { PaperMonday } from '@/pages/shop/PaperMonday'
import type { ShopProduct } from '@/types'

const art:Record<string,string>={plain:'flowers',play2:'soup','1':'wood','2':'wood','3':'jar','4':'shirt','5':'robe','6':'shirt','7':'robe','8':'flowers','9':'basket','10':'lotus','11':'lotus','12':'candles','13':'candles','14':'basket',e1:'ice',e5:'ice'}
export function ItemArt({product:p,take=0}:{product:ShopProduct;take?:number}){
  const Icon=p.isEmergency?Shield:Package
  return <div className={'catalog-art tone-'+(p.id.charCodeAt(0)%4)}>
    {p.id==='play1'?<PaperMonday key={take} cut={take>0}/>:p.isHeritage?<img className="woodcut" alt={p.name+' · 模拟样品插画'} src={'/prints/craft-'+p.id+'.svg'}/>:art[p.id]?<Illustration name={art[p.id]}/>:<Icon size={65} strokeWidth={1.2}/>}
  </div>
}

export function Basket(){
  const {cartItems}=useShop()
  const {setCurrentPage:go}=useNavigation()
  const count=cartItems.reduce((n,i)=>n+i.quantity,0)
  return <button aria-label={'模拟购物车 '+count} onClick={()=>go('cart')}><ShoppingCart size={17}/>购物车 {count}</button>
}

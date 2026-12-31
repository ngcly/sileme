import {useService} from '@/contexts'
import { Check, Minus, Plus } from 'lucide-react'
import { useNavigation,useShop } from '@/contexts'
import { Header } from '@/components/World'
import { ItemArt } from '@/pages/shop/Catalog'

export default function CartPage(){
  const {goBack,setCurrentPage:go,leaf,showLeaf,openItem}=useNavigation()
  const {cartItems,setCartItems,shopProducts,cartTotal,handleAddToCart}=useShop()
  const {record,receipts}=useService()
  const lines=cartItems.flatMap(item=>{
    const p=shopProducts.find(x=>x.id===item.productId&&x.kind==='demo')
    return p?[p.name+' · '+item.spec+' × '+item.quantity+' · ¥'+(p.price*item.quantity).toLocaleString()]:[]
  })
  const receipt=receipts.find(r=>leaf==='done/'+r.id)
  if(leaf==='review'&&lines.length)return <main className="world"><Header title="核对结算"/>
    <article className="paper"><h2>商品明细</h2>{lines.map((line,i)=><p key={i}>{line}</p>)}<strong>合计 ¥{cartTotal.toLocaleString()}</strong></article>
    <p>仅生成本标签页内的模拟记录，不付款、不配送。</p>
    <button className="solid" onClick={()=>{
      const id=record({kind:'商城',name:'商城结算 · '+cartItems.reduce((s,x)=>s+x.quantity,0)+' 件',lines,amount:cartTotal})
      setCartItems([])
      showLeaf('done/'+id,true)
    }}>确认模拟结算</button>
    <button className="light" onClick={goBack}>返回修改</button></main>
  return <main className="world">
    {receipt!==undefined?<><div className="paper"><Check size={32}/><h2>模拟结算完成</h2>
      <p>没有真实订单，不扣款、不配送</p><strong>¥{receipt.amount.toLocaleString()}</strong></div>
      <button className="light" onClick={()=>openItem('tracking',receipt.id)}>查看结算明细</button>
      <button className="solid" onClick={goBack}>完成</button></>:<>
      <Header title="模拟购物车"/><small>本次打开有效，不发货、不扣款。</small>
      {!cartItems.length?<><p>还没有选中商品。</p><button className="light" onClick={()=>go('market')}>去白事商城</button></>:
        cartItems.map(({productId:id,quantity,spec})=>{
          const p=shopProducts.find(x=>x.id===id)
          if(!p)return null
          return <article className="cart-row" key={id+spec}>
            <ItemArt product={p}/><div><strong>{p.name}</strong><small>{spec}</small>
            <div className="pair">
              <button aria-label={'减少'+p.name} disabled={quantity===1} onClick={()=>setCartItems(list=>list.map(i=>i.productId===id&&i.spec===spec?{...i,quantity:i.quantity-1}:i))}><Minus size={16}/></button>
              <b>{quantity}</b><button aria-label={'增加'+p.name} onClick={()=>handleAddToCart(id,spec)}><Plus size={16}/></button>
            </div></div>
            <div><b>¥{(p.price*quantity).toLocaleString()}</b>
              <button onClick={()=>setCartItems(list=>list.filter(i=>i.productId!==id||i.spec!==spec))}>移除</button></div>
          </article>
        })}
      <div className="between py-4"><strong>合计</strong><b>¥{cartTotal.toLocaleString()}</b></div>
      <button className="solid" disabled={!cartItems.length} onClick={()=>showLeaf('review')}>模拟结算 · 不付款</button>
    </>}
  </main>
}

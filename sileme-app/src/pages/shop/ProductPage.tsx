import { craftInfo } from '@/services/crafts'
import {keepStub} from '@/services/stubs'
import { useState } from 'react'
import { useNavigation,useShop } from '@/contexts'
import { Header,CopyText } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { Entry } from '@/components/Print'
import { Basket,ItemArt } from '@/pages/shop/Catalog'

export default function ProductPage(){
  const {item,openItem,setCurrentPage}=useNavigation()
  const {shopProducts,cartItems,handleAddToCart,handleShopARStart}=useShop()
  const p=shopProducts.find(p=>p.id===item)
  const [take,tryOn]=useState(0)
  const [spec,pick]=useState('标准款')
  const [failed,fail]=useState(false)
  if(!p)return <main className="world"><Header title="商品详情"/><p>当前商品不可用</p></main>
  const sample=p.kind==='demo'
  const note=sample?'仅示价，不发货':'虚拟道具，无实物'
  const craft=craftInfo(p.id)
  const source=craft&&!craft.due?'工艺参考 · 中国非物质文化遗产网《'+craft.name+'》 · '+craft.checked+' 复核\n'+craft.href:''
  const sharing=['【'+(sample?'模拟示例':p.kind==='parody'?'真假混编 · 仅供娱乐':'虚构娱乐')+' · '+note+'】'+p.name,
    p.isHeritage?'题材插画，无非遗认证，不代表真实商品。':'',source,
    p.kind==='parody'?'虚构演绎 · '+p.pattern+'。无实际效果。':''].filter(Boolean).join('\n')
  const amount=cartItems.find(i=>i.productId===p.id&&i.spec===spec)?.quantity
  return <main className="world"><Header title="商品详情"><Basket/></Header>
    <ItemArt product={p} take={take}/>
    <h2>{p.name}</h2><div className="between"><strong>{sample?'¥'+p.price.toLocaleString():'免费试玩'}</strong>
      <Mark kind={p.kind} note={note}/></div>
    {craft&&<section className="sheet">
      <strong>工艺参考 · {craft.name}</strong>
      {craft.due?<p>资料待复核，暂时隐藏说明。</p>:<p>{craft.design}</p>}
      <a className="entry text-brand underline" rel="noreferrer" href={craft.href} target="_blank">中国非物质文化遗产网 · 原文 ↗</a>
      <small>{craft.checked} 复核 · 仅为题材参考。插画及样品无非遗认证，不代表传承人作品。</small>
    </section>}
    {p.kind==='parody'&&<h2>虚构演绎</h2>}
    <p>{p.description||'演示商品，无真实商户、库存和认证。价格不能作为实际报价。'}</p>
    {sample?<><h2>规格</h2><div className="filters">{['标准款',...(p.canARTryOn?['丝绸','麻布','蕾丝']:['简装','礼盒装'])].map(x=><button key={x} aria-pressed={spec===x} onClick={()=>pick(x)}>{x}</button>)}</div>
      <button className="solid" onClick={()=>handleAddToCart(p.id,spec)}>加入模拟购物车 {amount?'×'+amount:''}</button></>:
      <><button className="solid" onClick={e=>{
        tryOn(n=>n+1)
        if(p.id==='play1'){
          const art=e.currentTarget.closest('main')?.querySelector('.catalog-art')
          if(art&&art.getBoundingClientRect().top<0)art.scrollIntoView({block:'start'})
        }
      }}>{take>0&&p.id==='play1'?'再剪一次':'试玩道具'}</button>
      {take>0&&<div className="verdict" role="status">{p.pattern}<button className="light" onClick={()=>keepStub(p.name,p.pattern??'试玩成功')?setCurrentPage('stubs'):fail(true)}>保存道具回执</button></div>}
      {failed&&<p role="alert">无法保存回执</p>}
      {p.id==='play2'&&<Entry art="soup" title="地府茶馆" desc="去替孟婆顶班" page="teahouse"/>}</>}
    {sample&&p.canARTryOn&&<button className="light" onClick={()=>{handleShopARStart(p.id);openItem('fitting',p.id)}}>模拟 AR 试穿</button>}
    <details className="sheet"><summary>分享预览</summary><CopyText text={sharing}/></details>
  </main>
}

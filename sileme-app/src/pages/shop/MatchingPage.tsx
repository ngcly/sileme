import {useState} from 'react'
import { useNavigation, useShop } from '@/contexts'
import { Header } from '@/components/World'
import { ItemArt } from '@/pages/shop/Catalog'

export default function MatchingPage(){
  const {goBack,leaf,showLeaf,setCurrentPage}=useNavigation()
  const {shopSceneGender,setShopSceneGender,shopSceneAge,setShopSceneAge,shopProducts,getSceneProducts,handleAddToCart}=useShop()
  const [purpose,choose]=useState('礼仪全套')
  const [skip,setSkip]=useState<string[]>([])
  const sceneProducts=purpose==='礼仪全套'?getSceneProducts():shopProducts.filter(p=>(purpose==='祭扫献礼'?['8','9','12','plain']:['e1','e2','e3']).includes(p.id))
  const selected=sceneProducts.filter(p=>!skip.includes(p.id))
    const sceneAge = parseInt(shopSceneAge) || 0
    const sceneDesc = sceneAge >= 70
      ? `为${sceneAge}岁${shopSceneGender === 'male' ? '男性' : '女性'}逝者推荐传统礼俗套餐，${shopSceneGender === 'male' ? '松鹤延年' : '牡丹凤凰'}纹样寓意吉祥`
      : sceneAge >= 40
      ? `为中年逝者推荐简约现代风格，庄重典雅`
      : `为逝者精选素雅简约款式`

  return <main className="world"><Header title="场景搭配"/>
    <small>模拟搭配 · 仅填写虚构资料</small>
    {!leaf?<><h2>使用场景</h2><div className="filters">{['礼仪全套','祭扫献礼','应急准备'].map(x=><button key={x} aria-pressed={purpose===x} onClick={()=>choose(x)}>{x}</button>)}</div>
      {purpose==='礼仪全套'&&<>
      <h2>性别</h2><div className="filters">{(['male','female'] as const).map(g=>
        <button key={g} aria-pressed={shopSceneGender===g} onClick={()=>setShopSceneGender(g)}>{g==='male'?'男性':'女性'}</button>)}</div>
      <label>年龄<input className="block w-full" type="number" value={shopSceneAge} onChange={e=>setShopSceneAge(e.target.value)} placeholder="请输入逝者年龄"/></label></>}
      <button className="solid" disabled={purpose==='礼仪全套'&&(!shopSceneAge||sceneAge<0||!Number.isFinite(sceneAge))} onClick={()=>{setSkip([]);showLeaf('review')}}>生成推荐方案</button>
    </>:<>
      <h2>搭配示例</h2><p>{purpose==='礼仪全套'?sceneDesc:purpose}</p>
      {sceneProducts.map(p=><article key={p.id} className="cart-row"><ItemArt product={p}/><div><strong>{p.name}</strong><small>{p.pattern}</small></div><button aria-pressed={!skip.includes(p.id)} onClick={()=>setSkip(skip.includes(p.id)?skip.filter(x=>x!==p.id):[...skip,p.id])}>{skip.includes(p.id)?'添加':'移除'} · ¥{p.price.toLocaleString()}</button></article>)}
      <strong>已选 {selected.length} 件 · ¥{selected.reduce((sum,p)=>sum+p.price,0).toLocaleString()}</strong>
      <button className="light" onClick={goBack}>重新选择</button>
      <button className="solid" disabled={!selected.length} onClick={()=>{selected.forEach(p=>handleAddToCart(p.id));setCurrentPage('cart')}}>一键加入套餐</button>
    </>}
  </main>
}

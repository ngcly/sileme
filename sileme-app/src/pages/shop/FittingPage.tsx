import { useEffect } from 'react'
import {ItemArt} from '@/pages/shop/Catalog'
import { Header } from '@/components/World'
import { useNavigation,useShop } from '@/contexts'

export default function FittingPage(){
  const {item,goBack}=useNavigation()
  const {shopProducts, shopARProductId, handleShopARStart, shopARStage, shopARMaterial, setShopARMaterial,
    shopARReflect, setShopARReflect, handleAddToCart, handleShopARScan}=useShop()
  const arProduct=shopProducts.find(p=>p.id===item&&p.canARTryOn)
  useEffect(()=>{
    if(arProduct&&arProduct.id!==shopARProductId)handleShopARStart(arProduct.id)
  },[arProduct,shopARProductId,handleShopARStart])
  if(!arProduct)return <main className="world"><Header title="模拟试穿"/>请先选择可试穿的商品。</main>
    const materialMeta = {
      silk: { label: '丝绸', desc: '光泽柔和，高贵典雅', reflect: '高反光' },
      hemp: { label: '麻布', desc: '质朴天然，透气亲肤', reflect: '低反光' },
      lace: { label: '蕾丝', desc: '细腻精致，纹样丰富', reflect: '中等光泽' },
    }

  const cloth=materialMeta[shopARMaterial]
  return <main className="world"><Header title="AR试穿"/>
    <small>仅动画演示 · 不开启相机，不采集体型数据</small>
    <div className={'fitting-preview '+shopARStage} style={{filter:'brightness('+(0.73+shopARReflect/220)+') sepia('+(shopARMaterial==='hemp'?0.8:shopARMaterial==='silk'?0.3:0)+')'}}>
      <ItemArt product={arProduct}/>
    </div>
    <h2>{arProduct.name}</h2><p>{arProduct.pattern}</p>
    {shopARStage==='init'?<button className="solid" onClick={handleShopARScan}>开始体型扫描</button>:
    shopARStage==='scanning'?<p role="status">正在扫描体型数据…</p>:<>
      <h2>材质模拟</h2>
      <div className="filters">{(['silk','hemp','lace'] as const).map(m=>
        <button key={m} aria-pressed={shopARMaterial===m} onClick={()=>setShopARMaterial(m)}>{materialMeta[m].label} · {materialMeta[m].reflect}</button>)}</div>
      <p>{cloth.desc}</p>
      <label>反光强度 {shopARReflect}%<input className="block w-full" type="range" value={shopARReflect} min={0} max={100} onChange={e=>setShopARReflect(+e.target.value)}/></label>
      <button className="solid" onClick={()=>{handleAddToCart(arProduct.id,cloth.label+' · 反光 '+shopARReflect+'%');goBack()}}>加入购物车</button>
    </>}
    <button className="light" onClick={goBack}>退出</button>
  </main>
}

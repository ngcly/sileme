import { craftInfo } from '@/services/crafts'
import { ChevronRight, ScrollText, Drama } from 'lucide-react'
import { useListField,useNavigation } from '@/contexts/navigation'
import { useProfile,useShop } from '@/contexts'
import { Mark } from '@/components/ContentMark'
import { Filter, filterLabels, type FilterKind } from '@/components/Filter'
import { Header, LinkRow } from '@/components/World'
import { Illustration, Title } from '@/components/Print'
import { Basket, ItemArt } from '@/pages/shop/Catalog'

const featured=['8','3','4','12','10','9','plain','play1','play2']
const rank=(id:string)=>featured.includes(id)?featured.indexOf(id):featured.length
const short:Record<string,string>={'祭祀用品':'祭祀','非遗题材':'工艺','应急物资':'应急','虚拟道具':'道具'}
export default function ShopPage(){
  const {seriousMode}=useProfile()
  const {shopProducts,setShopSceneDone}=useShop()
  const {focus:visit,leaf,showLeaf,goBack,openItem,setCurrentPage:go}=useNavigation()
  const [choice,change]=useListField<FilterKind>('filter','all')
  const filter=seriousMode&&(choice==='fiction'||choice==='parody')?'practical':choice
  const [query,search]=useListField<string>('q','')
  const [selected,pick]=useListField<string>('category','全部')

  const categories=['全部',...new Set(shopProducts.slice().sort((a,b)=>rank(a.id)-rank(b.id)).map(p=>p.category))]
  const category=categories.includes(selected)?selected:'全部'
  if(leaf==='voice')return <main className="world directory"><Header title="语音选品"/>
    <div className="folio"><Illustration name="mic"/><span>模拟语音搜索<small>不采集声音。选择一句试试。</small></span></div>
    {categories.filter(c=>c!=='全部').map(c=><button className="light" key={c} onClick={()=>{window.addEventListener('popstate',()=>pick(c),{once:true});goBack()}}>我想找{c}</button>)}
  </main>
  // 用途与分类独立，扩大搜索范围由用户决定。见 2026-12-31-directory-access.md。
  const keyword=query.trim()
  const items=shopProducts.filter(p=>(filter==='all'||p.kind===filter)&&(category==='全部'||p.category===category)
    &&(p.name+p.category).includes(keyword)).sort((a,b)=>rank(a.id)-rank(b.id))
  const showGuide=category==='全部'&&(filter==='all'||filter==='practical')&&'询价核对单'.includes(keyword)
  const showInsurance=category==='全部'&&filter==='all'&&!seriousMode&&'荒诞保险'.includes(keyword)
  const empty=!items.length&&!showGuide&&!showInsurance
  const guide=<LinkRow page="policy" icon={ScrollText} title="询价核对单" kind="practical"/>
  return <main className="world directory market">
    <Title title="白事商城"><Basket/></Title>
    <form className="search-line" onSubmit={e=>{e.preventDefault();e.currentTarget.querySelector('input')?.blur()}}>
      <input type="search" aria-label="搜索商品" placeholder="搜索商品" value={query}
        onChange={e=>search(e.target.value)}/>
      <button>搜索</button>
    </form>
    <div className="categories" role="group" aria-label="商品分类">{categories.map(cat=>
      <button key={cat} aria-pressed={category===cat} onClick={()=>pick(cat)}>{short[cat]||cat}</button>)}
    </div>
    <div className="market-tools">
      <small>样品 · 不发货</small>
      <button onClick={()=>go('deals')}>两人拼团<ChevronRight size={14}/></button>
      <button onClick={()=>{setShopSceneDone(false);go('matching')}}>场景搭配<ChevronRight size={14}/></button>
      <button onClick={()=>showLeaf('voice')}>语音选品<ChevronRight size={14}/></button>
    </div>
    {visit&&showGuide&&<div className="rows">{guide}</div>}
    <details className="purpose" open={filter!=='all'}>
      <summary>按用途筛选{filter!=='all'&&' · '+filterLabels[filter]}</summary>
      <Filter value={filter} change={change}/>
    </details>
    {items.length>0&&<div className="catalog">{items.map(p=>
        <button key={p.id} onClick={()=>openItem('product',p.id)}>
          <ItemArt product={p}/>
          <strong>{p.name}</strong>
          {p.kind==='demo'&&<span><Mark kind="demo" note={p.isHeritage?'未认证':'不发货'}/></span>}
          {p.isHeritage&&<small>工艺参考 · {craftInfo(p.id)?.name} <br/>中国非物质文化遗产网</small>}
          <span>{p.kind==='demo'?<><b>¥{p.price.toLocaleString()}</b><small>{p.category}</small></>:<Mark kind={p.kind} note="试玩"/>}</span>
        </button>)}</div>}
    {empty&&<div className="market-empty">
      <p role="status">{filter==='practical'?'「只看实用」下只有询价核对单。':'没有符合当前条件的商品。'}</p>
      {filter!=='all'&&<button className="light" onClick={()=>change('all')}>清除「{filterLabels[filter]}」用途筛选</button>}
      {category!=='全部'&&<button className="light" onClick={()=>pick('全部')}>
        {keyword?'在全部分类搜索「'+keyword+'」':'查看全部分类'}
      </button>}
      {keyword&&<button className="light" onClick={()=>search('')}>清空关键词</button>}
    </div>}
    {((!visit&&showGuide)||showInsurance)&&<div className="rows">
      {!visit&&showGuide&&guide}
      {showInsurance&&<LinkRow icon={Drama} kind="fiction" page="insurance" title="荒诞保险"/>}
    </div>}
  </main>
}

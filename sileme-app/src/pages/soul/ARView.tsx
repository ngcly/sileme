import {useEffect} from 'react'
import { useAR, useSoul, useNavigation, usePlanning, useService } from '@/contexts'
import { cemeteryPlots, PLOT_TYPE_META } from '@/mock/cemetery'
import { Header } from '@/components/World'
import { Entry, Illustration } from '@/components/Print'
import { Heart, Mail } from 'lucide-react'
import {pilot} from '@/services/care'

export default function ARView(){
  const {arPurpose}=useAR()
  return arPurpose==='sweep'?<Sweep/>:<Plots/>
}

function Sweep(){
  const {leaf,showLeaf}=useNavigation()
  const {memorials}=useSoul()
  const person=memorials.find(m=>m.id===leaf)
  const {setArSweepMemorialId,arSweepActions:counts,setArSweepActions,arSweepMessage,setArSweepMessage,
    arSweepShowMsg,setArSweepShowMsg,arSweepFeedback,setArSweepFeedback,handleArSweepAction,
    setArSweepStage,setArSweepScanning,setArSweepOfferings,setArSweepAiPrayer}=useAR()
  useEffect(()=>{
    setArSweepMemorialId(person?.id??null)
    setArSweepMessage('')
    setArSweepShowMsg(false)
    setArSweepFeedback('')
    setArSweepStage('ar-scan')
    setArSweepScanning(false)
    setArSweepOfferings([])
    setArSweepAiPrayer('')
    setArSweepActions({incense:0,flower:0,bow:0})
  },[person?.id,setArSweepMemorialId,setArSweepMessage,setArSweepShowMsg,setArSweepFeedback,setArSweepStage,
    setArSweepScanning,setArSweepOfferings,setArSweepAiPrayer,setArSweepActions])
  if(!person)return <main className="world"><Header title="选择纪念馆" backLabel="退出"/>
    <small>选择要扫墓的纪念馆 · 模拟场景，不使用相机或位置。</small>
    {!memorials.length&&<p>暂无纪念馆，请先添加</p>}
    {memorials.map(m=><Entry key={m.id} art="shrine" title={m.name} desc={m.birthDate+' — '+m.deathDate} tag={m.visits+' 次'} onOpen={()=>showLeaf(m.id)}/>)}
  </main>
  return <main className="world"><Header title="模拟扫墓"/>
    <article className="paper text-center">
      <img alt="" src="/prints/shrine.webp" className="mx-auto w-48 max-h-[27svh] object-contain"/>
      <h2>{person.name}</h2><small>{person.birthDate} — {person.deathDate}</small>
      <p>祭扫次数 · {person.visits+counts.bow+counts.incense+counts.flower}</p>
      <p role="status">{arSweepFeedback||'本机演示 · 不同步到灵堂'}</p>
    </article>
    <div className="dish-grid">{([['incense','上香','candles'],['flower','献花','flowers'],['bow','鞠躬','bow']] as const).map(([k,name,art])=>
      <button key={k} className="flex-col" onClick={()=>handleArSweepAction(k)}><Illustration name={art}/>{name} × {counts[k]}</button>)}</div>
    <button className="light" onClick={()=>setArSweepShowMsg(!arSweepShowMsg)}><Mail size={17}/>留言</button>
    {arSweepShowMsg&&<form className="chat" onSubmit={e=>{e.preventDefault();setArSweepShowMsg(false);setArSweepMessage('');setArSweepFeedback('仅本机预览留言');setTimeout(()=>setArSweepFeedback(''),2000)}}>
      <input placeholder="写下您想说的话..." value={arSweepMessage} onChange={e=>setArSweepMessage(e.target.value)}/><button disabled={!arSweepMessage.trim()}>发送</button></form>}
  </main>
}

function Plots(){
  const {leaf,showLeaf,goBack,closeLeaves}=useNavigation()
  const { arScanning,arScanDone,arViewMode,setArViewMode,arPlotFilter,setArPlotFilter,
    favoritePlotIds,arBookingDate,setArBookingDate,arBookingTime,setArBookingTime,
    handleArStartScan,handleToggleFavoritePlot,getBookingDates,setArSelectedPlotId,setArActionMode,setArDoneType }=useAR()
  const {setFuneralPref,funeralPref}=usePlanning()
  const {record}=useService()
  const [id,stage]=leaf.split('/')
  const plot=cemeteryPlots.find(p=>p.id===id)
  const list=arViewMode==='list'
  useEffect(()=>{
    setArSelectedPlotId(plot?.id??null)
    setArActionMode(stage==='selecting'||stage==='booking'?stage:stage?'done':'none')
  },[plot,stage,setArActionMode,setArSelectedPlotId])
  if(!plot)return <main className="world">
    <Header title={list?'墓地列表':'模拟选墓'} backLabel="退出">
      <button onClick={()=>setArViewMode(list?'ar':'list')}>{list?'AR模式':'列表模式'}</button></Header>
    <small>仅预览虚构场景，不使用相机或位置。</small>
    {!list&&!arScanDone?<article className="paper text-center">
      <img alt="" src="/prints/tree.webp" className="mx-auto w-48"/><h2>AR墓地选位</h2>
      <button className="solid" disabled={arScanning} onClick={handleArStartScan}>{arScanning?'模拟扫描中…':'预览模拟扫描'}</button>
    </article>:<>
      {!list&&<><p>模拟展示 {cemeteryPlots.filter(p=>p.available).length} 处可选墓地 · 按编号查看</p>
        <div className="ink-map">{cemeteryPlots.map(p=><button key={p.id} aria-label={p.name} onClick={()=>showLeaf(p.id)}
          style={{left:p.position.x+'%',top:p.position.y+'%'}}>{p.available?p.id:'售'}</button>)}</div></>}
      <div className="filters">{[['all','全部'],['normal','传统墓'],['eco','生态葬'],['art','艺术墓'],['sea','海葬'],['saved','收藏']].map(([key,label])=>
        <button key={key} aria-pressed={arPlotFilter===key} onClick={()=>setArPlotFilter(key)}>{label}</button>)}</div>
      {arPlotFilter==='saved'&&!favoritePlotIds.length&&<p>尚未收藏墓位。</p>}
      {cemeteryPlots.filter(p=>arPlotFilter==='all'||p.type===arPlotFilter||arPlotFilter==='saved'&&favoritePlotIds.includes(p.id)).map(p=>
        <Entry key={p.id} art={favoritePlotIds.includes(p.id)?Heart:'tree'} title={p.name} desc={p.id+' · '+PLOT_TYPE_META[p.type].label+' · '+p.area+' · '+p.orientation}
          tag={p.available?'¥'+p.price.toLocaleString():'已售'} onOpen={()=>showLeaf(p.id)}/>)}
    </>}
  </main>
  const fav=favoritePlotIds.includes(id)
  const saved=funeralPref.burialLocation===plot.name
  return <main className="world"><Header title={stage==='booking'?'预约参观':stage==='selecting'?'选定核对':stage?'模拟结果':'墓位资料'}/>
    <article className="paper"><h2>{plot.name}</h2>
      <small>{PLOT_TYPE_META[plot.type].label} · {plot.area} · {plot.orientation}</small>
      <p>{plot.features.join(' · ')}</p><strong>参考价格 ¥{plot.price.toLocaleString()}</strong>
    </article>
    {!plot.available?<p>该墓位已售出</p>:!stage?<>
      <button className="light" aria-pressed={fav} onClick={()=>handleToggleFavoritePlot(id)}><Heart size={18}/>{fav?'取消收藏':'收藏'}</button>
      <button className="light" onClick={()=>{setArBookingDate('');setArBookingTime('');showLeaf(id+'/booking')}}>预约参观</button>
      <button className="solid" onClick={()=>showLeaf(id+'/selecting')}>立即选定</button>
    </>:stage==='booking'?<>
      <h2>选择参观日期</h2><div className="filters">{getBookingDates().map(d=><button key={d.value} aria-pressed={arBookingDate===d.value}
        onClick={()=>setArBookingDate(d.value)}>{d.weekday} {d.label}</button>)}</div>
      <h2>选择参观时间</h2><div className="dish-grid">{['09:00','10:00','11:00','14:00','15:00','16:00'].map(t=>
        <button key={t} aria-pressed={arBookingTime===t} onClick={()=>setArBookingTime(t)}>{t}</button>)}</div>
      <button className="solid" disabled={!arBookingDate||!arBookingTime} onClick={()=>{
        record({kind:'预约',name:'预约参观 · '+plot.name,amount:0,lines:[arBookingDate+' '+arBookingTime]})
        setArDoneType('booking');showLeaf(id+'/booked',true)
      }}>确认预约</button></>:stage==='selecting'?<>
      <p>模拟选择，不会签约或联系。</p>
      <button className="solid" onClick={()=>{setArDoneType('selecting');showLeaf(id+'/chosen',true)}}>确认选定</button>
      <button className="light" onClick={goBack}>取消</button></>:<>
      {stage==='booked'?<><h2>模拟预约完成！</h2><p>{arBookingDate} {arBookingTime} · 可在服务与订单中查看</p></>:
      <><h2>模拟选择完成！</h2>{!pilot&&<button className="light" disabled={saved} onClick={()=>setFuneralPref({...funeralPref,burialLocation:plot.name})}>
        {saved?'已带入草稿 · 请到丧葬偏好保存':'带入丧葬偏好草稿'}</button>}</>}
      <button className="solid" onClick={closeLeaves}>完成</button>
    </>}
  </main>
}

import { useEffect, useRef, useState } from 'react'
import { Court } from '@/pages/vigil/Court'
import { Download, Star } from 'lucide-react'
import { programs } from '@/mock/programs'
import { results,star,type Result } from '@/services/tickets'
import '@/pages/points/poster.css'

function row(round:string){return results().find(r=>r.round===round)}

async function printPoster(card:Result,court?:SVGSVGElement|null){
  const p=programs.find(x=>x.id===card.id)!
  const art=new Image()
  art.src=p.art
  await art.decode()
  const canvas=document.createElement('canvas')
  canvas.width=900;canvas.height=1190
  const ctx=canvas.getContext('2d')
  if(!ctx)throw Error()
  ctx.fillStyle='#28241d';ctx.fillRect(0,0,900,1190)
  ctx.fillStyle='#fff1ce';ctx.fillRect(18,18,864,1154)
  ctx.lineWidth=4;ctx.strokeStyle='#91502f';ctx.strokeRect(34,34,832,1122)
  const text=(value:string,y:number,size:number,color='#46291c')=>{
    ctx.textAlign='center';ctx.fillStyle=color
    ctx.font='bold '+size+'px "Songti SC",serif'
    ctx.fillText(value,450,y,762)
  }
  text('死 了 么   /   万 物 戏 台     ·     虚 构 娱 乐',106,32,'#892a1a')
  const w=art.naturalWidth,h=art.naturalHeight,scale=Math.max(776/w,413/h)
  ctx.drawImage(art,(w-776/scale)/2,(h-413/scale)/2,776/scale,413/scale,62,148,776,413)
  if(court){
    const layer=new Image()
    layer.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(court))
    await layer.decode()
    ctx.drawImage(layer,69,148,762,413)
  }
  text('「'+(card.program??p.title)+'」',645,40)
  text(card.title,766,78,'#94291d')
  text(card.line??'本场宣判，盖章存档。',841,34)
  ctx.setLineDash([11,9]);ctx.beginPath();ctx.moveTo(90,895);ctx.lineTo(810,895);ctx.stroke()
  text(card.joined?'朋友合写 · 加戏一则':'司仪批注',965,30,'#995039')
  text(card.joined??'此判词仅供一笑，明天照常开门。',1021,34)
  text('娱乐纪念票   ·   无实际效力',1112,28)
  return canvas.toDataURL('image/png')
}
function Preview({card,close}:{card:Result;close:()=>void}){
  const miniature=useRef<HTMLDivElement>(null)
  const dialog=useRef<HTMLDialogElement>(null)
  const [src,show]=useState('')
  const [error,fail]=useState(false)
  useEffect(()=>{
    const d=dialog.current!
    if(!d.open)d.showModal()
    let live=true
    void printPoster(card,miniature.current?.querySelector('svg')).then(s=>live&&show(s)).catch(()=>live&&fail(true))
    return ()=>{live=false;d.close()}
  },[card])
  return <dialog className="play-poster" ref={dialog} aria-label="匿名判词海报" onCancel={close}>
    {card.id==='trial'&&<div hidden ref={miniature}><Court counts={card.marks??[0,0,0,0]} title={card.title} ending={card.outcome??-1}/></div>}
    <div className="between"><b>匿名判词海报</b><button onClick={close}>关闭预览</button></div>
    {error?<p role="alert">海报制作失败，请重新打开或检查插图。</p>:src?<>
      <img src={src} alt={'虚构娱乐 · '+card.title}/>
      <small>只含剧本和预设接梗。可长按图片保存。</small>
      <a className="solid" download={'死了么-判词-'+card.id+'.png'} href={src}><Download size={18}/>下载判词海报</a>
    </>:<p role="status">正在装裱…</p>}
  </dialog>
}
export default function Poster({round,changed}:{round:string;changed?:()=>void}){
  const [isStar,update]=useState(()=>!!row(round)?.starred)
  const [card,show]=useState<Result>()
  const [error,fail]=useState('')
  useEffect(()=>{
    const sync=()=>update(!!row(round)?.starred)
    window.addEventListener('storage',sync)
    return ()=>window.removeEventListener('storage',sync)
  },[round])
  return <>
    <div className="pair souvenirs">
      <button aria-pressed={isStar} onClick={()=>{
        const message=star(round,!isStar)
        fail(message)
        if(!message){update(!isStar);changed?.()}
      }}><Star size={17} fill={isStar?'currentColor':'none'}/>{isStar?'已收藏判词':'收藏判词'}</button>
      <button onClick={()=>{
        const saved=row(round)
        if(saved){fail('');show(saved)}
        else fail('未能读取本机判词，请检查浏览器存储')
      }}>生成匿名海报</button>
    </div>
    {error&&<p role="alert">{error}</p>}
    {card&&<Preview card={card} close={()=>show(undefined)}/>}
  </>
}

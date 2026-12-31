import { useState, useLayoutEffect, useRef } from 'react'
import { Download } from 'lucide-react'
import { CopyText } from '@/components/World'
import { program, type Show } from '@/lib/rehearsal'

// The renderer only receives the same approved text as the clipboard.
function printTicket(canvas:HTMLCanvasElement,text:string){
  const ink='#203544', red='#982f21', muted='#674e35'
  const ctx=canvas.getContext('2d')
  if(!ctx)return
  const [mark,title,ending,...lines]=text.split('\n')
  const serif='"Songti SC","STSong",serif'
  const sans='system-ui,sans-serif'
  const rows:{text:string;y:number;color:string;font:string}[]=[]
  let y=96
  function paragraph(s:string,font:string,color:string,step:number,width=756){
    if(!ctx)return
    ctx.font=font
    const finalWidth=ctx.measureText(s).width
    const target=finalWidth>width && finalWidth<width*1.7?finalWidth*.56:width
    let line=''
    for(const char of s){
      if(line && ctx.measureText(line+char).width>target && !'，。！？、：）'.includes(char)){
        rows.push({text:line,y,color,font})
        y+=step;line=''
      }
      line+=char
    }
    rows.push({text:line,y,color,font});y+=step
  }
  paragraph(mark,'bold 36px '+sans, red,88)
  paragraph(title,'bold 53px '+serif,ink,68)
  y+=16
  const headline='bold 38px '+serif
  ctx.font=headline
  const width=ctx.measureText(ending).width
  const breaks=Array.from(ending.matchAll(/[，。！？]/g),m=>m.index!+1).filter(i=>i<ending.length)
  const cost=(i:number)=>Math.abs(width/2-ctx.measureText(ending.slice(0,i)).width)
  const split=breaks.sort((a,b)=>cost(a)-cost(b))[0]
  if(width>756 && split && width/2+cost(split)<=756){
    paragraph(ending.slice(0,split),headline,red,54)
    paragraph(ending.slice(split),headline,red,54)
  }else paragraph(ending,headline,red,54)
  const rule=y-6
  y+=64
  for(const [i,line] of lines.entries()){
    if(i===4)y+=26
    paragraph(line,(i===4?'bold 34px ':'33px ')+sans,i===4?red:i>4?muted:ink,48)
    y+=i===4?24:18
  }
  canvas.width=900
  canvas.height=y+126
  ctx.fillStyle='#fff1d4'
  ctx.fillRect(0,0,900,canvas.height)
  ctx.strokeStyle='#bf8c50'
  ctx.lineWidth=2
  ctx.strokeRect(22,22,856,canvas.height-44)
  ctx.strokeRect(30,30,840,canvas.height-60)
  ctx.setLineDash([11,9])
  for(const h of [rule,y-8]){
    ctx.beginPath();ctx.moveTo(70,h);ctx.lineTo(830,h);ctx.stroke()
  }
  ctx.setLineDash([])
  rows.forEach(row=>{
    ctx.fillStyle=row.color;ctx.font=row.font;ctx.fillText(row.text,72,row.y,756)
  })
  ctx.save()
  ctx.translate(734,84);ctx.rotate(-.06)
  ctx.strokeStyle=red;ctx.lineWidth=4;ctx.strokeRect(-94,-32,188,62)
  ctx.fillStyle=red;ctx.font='bold 32px '+serif
  ctx.fillText('纯属娱乐',-64,9)
  ctx.restore()
  ctx.font='bold 30px '+sans;ctx.fillStyle=muted
  ctx.fillText('死了么  /  好友局',72,y+56)
  ctx.textAlign='right';ctx.fillText('生前彩排 · 虚构',828,y+56)
}
export default function ShareTicket({s}:{s:Show}){
  const [names,name]=useState(false)
  const [comments,comment]=useState(false)
  const [error,fail]=useState('')
  const ref=useRef<HTMLCanvasElement>(null)
  const text=program(s,names,comments)
  useLayoutEffect(()=>{
    if(ref.current)printTicket(ref.current,text)
  },[text])
  function download(){
    ref.current?.toBlob(blob=>{
      if(!blob){fail('图片未生成，可以复制下方文字。');return}
      const url=URL.createObjectURL(blob)
      const link=document.createElement('a')
      link.download='生前彩排-虚构票根.png'
      link.href=url
      link.click()
      setTimeout(()=>URL.revokeObjectURL(url),30000)
    })
  }
  return <section className="sheet">
    <label><input type="checkbox" checked={names} onChange={e=>name(e.target.checked)}/>带上昵称和好友名</label>
    <label><input type="checkbox" checked={comments} onChange={e=>comment(e.target.checked)}/>带上好友评语</label>
    <small>勾选后请逐字检查，评语可能含隐私。仅本机生成，已保存的内容无法收回。</small>
    <canvas ref={ref} className="w-full mt-3" role="img" aria-label={text}/>
    <button className="solid" onClick={download}><Download size={18}/>保存图片票根</button>
    {error && <p role="alert">{error}</p>}
    <details><summary>查看和复制文字版</summary><CopyText key={text} text={text}/></details>
  </section>
}

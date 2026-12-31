import { type Option } from '@/mock/farewell'
import { asset } from '@/pages/farewell/assets'

export const title='本人身后事超前消费方案'
export const warning='虚构娱乐 · 无真实服务'
export async function poster(acts:Option[]){
  const pics=await Promise.all(acts.map(async a=>{
    const pic=new Image()
    pic.src=asset(a.art)
    await pic.decode()
    return pic
  }))
  const paper=document.createElement('canvas')
  const ctx=paper.getContext('2d')!
  const lines=acts.map(a=>{
    const chars=Array.from(a.line),rows:string[]=[]
    while(chars.length){
      let width=19
      while(width>15&&(/[，。！？、”]/u.test(chars[width]??'')||chars[width-1]==='“'))width--
      rows.push(chars.splice(0,width).join(''))
    }
    return rows
  })
  const heights=lines.map(l=>Math.max(166,96+l.length*42))
  paper.width=840;paper.height=342+heights.reduce((n,h)=>n+h,0)
  ctx.fillStyle='#f7f2df'
  ctx.fillRect(0,0,paper.width,paper.height)
  ctx.strokeStyle='#2e5143';ctx.lineWidth=3
  ctx.strokeRect(18,18,804,paper.height-36)
  ctx.strokeRect(26,26,788,paper.height-52)
  ctx.fillStyle='#923b2b'
  ctx.font='bold 30px serif'
  ctx.fillText('死了么　／　纸替身专场',66,89)
  ctx.textAlign='right'
  ctx.fillText(warning,776,89)
  ctx.textAlign='left'
  ctx.fillStyle='#203c32'
  ctx.font='bold 54px serif';ctx.fillText(title,60,172)
  let y=208
  acts.forEach((a,i)=>{
    ctx.beginPath();ctx.moveTo(60,y);ctx.lineTo(776,y);ctx.lineWidth=1;ctx.stroke()
    ctx.drawImage(pics[i],50,y+heights[i]/2-66,180,132)
    ctx.fillStyle='#923b2b';ctx.font='bold 34px serif'
    ctx.fillText('0'+(i+1)+'　'+a.name,251,y+(lines[i].length?55:94))
    ctx.font='bold 24px serif'
    ctx.fillText('虚构节目',668,y+(lines[i].length?55:94))
    ctx.fillStyle='#203c32';ctx.font='27px sans-serif'
    lines[i].forEach((line,n)=>ctx.fillText(line,251,y+104+n*42))
    y+=heights[i]
  })
  ctx.fillStyle='#203c32'
  ctx.fillRect(52,y+15,736,68)
  ctx.fillStyle='#fffbec';ctx.font='bold 29px serif';ctx.textAlign='center'
  ctx.fillText(warning+'　／　仅为本人彩排',420,y+59)
  return paper.toDataURL('image/png')
}

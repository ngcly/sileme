export const emptyNotice={warm:false,obituary:false,name:'',when:'',where:'',contact:'',include:false}
export type Notice=typeof emptyNotice

// Copy and image use only this public projection. See 2026-12-31-m12-family-desk.md.
export function publicNotice(n:Notice){
  const name=n.name.trim()
  const title=n.obituary?'讣告':'追思通知'
  const lead=n.obituary?
    n.warm?'我们亲爱的'+name+'离开了我们。愿那些一起笑过的日子，常留在大家心里。':'我们怀着不舍的心情，告知亲友，'+name+'已离世。感谢大家一直以来的关心。':
    n.warm?'想邀大家聚一聚，聊聊'+name+'的故事。愿意的话，请带来一张照片，或一段开心的回忆。':'诚邀亲友一同追思'+name+'，寄托思念。感谢大家的关心与陪伴。'
  const lines=[lead,n.when.trim()?'时间　'+n.when.trim():'时间另行通知',
    n.where.trim()?'地点　'+n.where.trim():'',
    n.include&&n.contact.trim()?'联系人　'+n.contact.trim():''].filter(Boolean)
  const label='模拟示例 · 请勿据此赴约'
  const text=['【'+label+'】',title,...lines].join('\n')
  const error=!name?'请填写模拟称呼。':n.include&&!n.contact.trim()?'请填写模拟联系人或取消公开。':
    /https?:|www\.|[?#]|邀请码|邀请链接|[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}|[a-f0-9]{24,}/i.test(text.normalize('NFKC'))?'请移除链接或邀请码，直播邀请需要单独发送。':''
  return {title,lines,text,label,error,warm:n.warm}
}

type Context=CanvasRenderingContext2D
function bough(c:Context,warm:boolean){
  c.save()
  c.translate(730,26)
  c.fillStyle=warm?'#e7b576':'#c6d5c8'
  c.beginPath();c.arc(85,133,88,0,Math.PI*2);c.fill()
  c.strokeStyle=warm?'#8d643f':'#456257'
  c.lineWidth=4
  for(const path of ['M300 6 Q190 163 7 233','M202 112 Q185 184 100 242','M126 168 L105 126','M69 204 L51 177']){
    c.stroke(new Path2D(path))
  }
  const leaf=new Path2D('M0 0 Q-34 -30 -74 0 Q-32 30 0 0')
  for(const [x,y,angle] of [[227,87,.9],[188,132,.28],[142,204,0],[91,192,-.08],[37,220,-.55],[154,202,-1],[244,68,-1.1]]){
    c.save();c.translate(x,y);c.rotate(angle);c.fillStyle=warm?'#778557':'#638377';c.fill(leaf);c.restore()
  }
  for(const [x,y] of [[104,122],[50,177],[196,119],[97,244]]){
    c.save();c.translate(x,y)
    for(let i=0;i<5;i++){
      c.rotate(Math.PI*.4);c.beginPath();c.ellipse(0,14,11,16,0,0,2*Math.PI)
      c.fillStyle=warm?'#f6d4c2':'#fffef6';c.fill();c.lineWidth=1;c.stroke()
    }
    c.fillStyle=warm?'#b35e42':'#ca9b4d';c.beginPath();c.arc(0,0,7,0,2*Math.PI);c.fill();c.restore()
  }
  c.restore()
}
export function renderNotice(model:ReturnType<typeof publicNotice>){
  const canvas=document.createElement('canvas')
  const c=canvas.getContext('2d')
  if(!c||model.error)throw Error('无法生成图片')
  const font='46px "Songti SC", STSong, serif'
  c.font=font
  const rows=model.lines.map(value=>{
    const list:string[]=[]
    let row=''
    for(const char of value){
      if(c.measureText(row+char).width>826){list.push(row);row=''}
      row+=char
    }
    return [...list,row]
  })
  canvas.width=1080
  canvas.height=Math.max(1050,506+rows.reduce((n,r)=>n+r.length*78+33,0))
  const h=canvas.height
  const ink=model.warm?'#624630':'#29473c'
  c.fillStyle=model.warm?'#faf2df':'#f6f6ec'
  c.fillRect(0,0,1080,h)
  c.strokeStyle=ink;c.lineWidth=3;c.strokeRect(31,31,1018,h-62)
  c.lineWidth=1;c.strokeRect(41,41,998,h-82)
  bough(c,model.warm)
  c.fillStyle=ink;c.font='bold 86px "Songti SC", STSong, serif'
  c.fillText(model.title,113,217)
  c.fillRect(120,286,840,2)
  c.font=font
  let y=385
  for(const block of rows){
    for(const line of block){c.fillText(line,120,y);y+=78}
    y+=33
  }
  c.fillRect(120,h-170,840,1)
  c.font='bold 35px sans-serif';c.fillText(model.label,120,h-99)
  return canvas.toDataURL('image/png')
}

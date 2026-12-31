import { AlarmClock, BellRing, FileText, ArrowDown, Ticket, Heart, Soup, CalendarDays } from 'lucide-react'

export function BroadcastArt({id,art,done,second}:{id:string;art:string;done:boolean;second:boolean}){
  const print=<img className="desk-art" src={'/prints/'+art+'.webp'} alt=""/>
  const desk={
    bell:{icon:BellRing,art:'pair',label:'门铃工伤',pending:'六点半',a:'只剩下叮',b:''},
    map:{icon:ArrowDown,art:'pair',label:'无常导航',pending:'已到达',a:'地下三米',b:'负一层'},
    hotline:{icon:Heart,art:'bow',label:'红线售后',pending:'等待接通',a:'喜结连理',b:'查户口'},
    holiday:{icon:Soup,art:'granny',label:'带薪年假',pending:'八百年',a:'全团下车',b:'代班六百年'},
    rescue:{icon:CalendarDays,art:'plug',label:'抢救周末',pending:'倒计时',a:'续命半天',b:'断网复活'},
  }
  const moment=desk[id as keyof typeof desk]
  if(moment){
    const Icon=moment.icon
    return <div className={'air-scene prop-'+id+(done?' signed':'')}>
      <div className="air-print"><img src={'/prints/'+moment.art+'.webp'} alt=""/></div>
      <div className="air-slip">
        <strong><Ticket size={15}/>{moment.label}</strong>
        <Icon size={33} strokeWidth={1.8}/>
        <b>{done?second?moment.b:moment.a:moment.pending}</b>
      </div>
    </div>
  }
  if(id==='alarm'&&second)return <div className="desk-art tablets ringing">
    <div><AlarmClock size={22}/><b>批准调休</b></div>
    <div><BellRing size={22}/><b>门铃代班</b></div>
  </div>
  if(id==='alarm')return <div className={'desk-art tablets'+(done?' ringing':'')}>
    <div><AlarmClock size={22}/><b>{done?'永远安静':'闹钟'}</b></div>
    <div>{done?<BellRing size={22}/>:<AlarmClock size={22}/>}<b>{done?'再响五分':'贪睡五分'}</b></div>
  </div>
  if(id==='weekend')return <div className="duty desk-art">
    {print}
    <dl>{['黑无常','白无常','阎王'].map((name,i)=><div key={name}>
      <dt>{name}</dt><dd className={done?'granted':''}>{(done?['双休','双休','顶班']:['周一三五','周二四六','周日巡视'])[i]}</dd>
    </div>)}</dl>
  </div>
  if(id==='oven')return <div className={'desk-art furnace'+(done?' fired':'')}>
    {print}
    <span><FileText size={17}/>{done?'请重写':'周报 × 4'}</span>
  </div>
  return print
}

import { useState } from 'react'
import { Play } from '@/components/Play'
export default function LifeCountdownPage(){
  const [years,set]=useState(1)
  const [minutes,pick]=useState(20)
  return <Play title="趣味人生结算">
    <article className="paper">
      <img alt="" src="/prints/seal.webp" className="w-24 mx-auto"/>
      <small>地府摸鱼统计科 / 虚构估算</small>
      <h2>未来 {years} 年，还有 {years*52} 个周末</h2>
      <p>按每年 52 周、每天纠结吃什么 {minutes} 分钟计，你将花约 {Math.round(years*365*minutes/60)} 小时思考人生。最终答案仍然是「随便」。</p>
      <span className="verdict">建议先吃饭</span>
    </article>
    <div className="opt">{[1,3,5,10].map(n=><button key={n} aria-pressed={years===n} onClick={()=>set(n)}>未来 {n} 年</button>)}</div>
    <small>只算自己选的时间，不预测寿命。</small>
    <h2>每天花多久决定吃什么？</h2>
    <div className="opt">{[5,10,20,30].map(n=><button key={n} aria-pressed={minutes===n} onClick={()=>pick(n)}>{n} 分钟</button>)}</div>
  </Play>
}

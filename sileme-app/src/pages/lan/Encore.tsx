import type { View } from '@/lib/pilot'
import type { Send } from '@/services/pilot'
import { chorus,fragments,curtainCalls,type ShowId } from '@/lib/comedy'

export function Encore({v,id,at,send,canAct}:{v:View;id:ShowId;at:number;send:Send;canAct:boolean}){
  const card=v.encore
  if(!card||v.state==='waiting')return null
  const n=card.parts.length
  const myTurn=!card.mine.includes(n-1)
  return <>
    {(at<2||n===3)&&<section className="relay">
      <strong>好友接梗 · {n}/3</strong>
      <p aria-live="polite">{n?chorus(id,card.parts):'谁在现场？先叫位证人。'}{n>0&&n<3?'……':''}</p>
      {n===3?<small>合写成功 · 已加进本场判词。接梗不加票。</small>:<>
        <small>{myTurn?'选一句，下一句交给朋友。投票前一起写完。':'轮到另一位朋友了。也可以先玩道具。'}</small>
        {myTurn&&fragments(id)[n].map((word,pick)=><button className="relay-word" key={word} disabled={!canAct}
          onClick={()=>void send({op:'completeLine',seat:n,pick})}>{word}</button>)}
      </>}
    </section>}
    {at>=3&&<section className="relay"><strong>谢幕反应 · {at===3?'每人一枚，可换':'已收场'}</strong>
      <div className="pair">{curtainCalls.map((label,pick)=><button key={label} disabled={!canAct||at!==3}
        aria-pressed={card.choice===pick} onClick={()=>void send({op:'react',pick})}>{label} · {card.counts[pick]}</button>)}</div>
      <small>只为这场戏捧场，不会改判。</small></section>}
  </>
}

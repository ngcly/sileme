import { useState } from 'react'
import type { Family } from '@/lib/care'
import { ChevronLeft, ChevronDown, BookHeart, Mail, PenLine, Share2 } from 'lucide-react'
import type { Panel } from '@/pages/theater/data'
import type { Memorial } from '@/types'
import '@/pages/theater/summer.css'

export default function SummerRoom({person,back,open,formal,shared,hasStory}:{hasStory:boolean;shared?:Family;person:Memorial;back:()=>void;open:(panel:Panel)=>void;formal:()=>void}){
  const [rest,sit]=useState(false)
  const story=shared?.stories[0]
  const teacher=person.id==='1'
  return <section className={rest?'summer resting':'summer'} aria-label="回忆小屋">
    <div className="sunroom">
      {rest&&<img className="summer-nap" src="/world/summer-rest.jpg" alt="" onError={e=>{e.currentTarget.hidden=true}}/>}
      <div className="leaf-light" aria-hidden="true"/>
      <header><button onClick={back} aria-label="返回"><ChevronLeft/></button>
        <button onClick={()=>open('people')}>{person.name}的回忆小屋 <ChevronDown size={16}/></button>
        <button aria-label="分享小屋" onClick={()=>open('share')}><Share2 size={18}/></button></header>
      {rest?<button className="return-to-book" onClick={()=>sit(false)}>继续翻看</button>:<>
      <button className="object album" onClick={()=>open('album')}>翻相册</button>
      <button className={'object '+(teacher?'tea':'rose')} onClick={()=>open('keepsake')}>{story||hasStory?'读旧物故事':shared?'家庭故事':teacher?'聊聊喝茶':'看看月季'}</button>
      </>}
    </div>
    {!rest&&<div className="notebook">
      <small>{shared?"家庭共建 · 局域网 · "+shared.members[0].name+"家 · "+shared.id.slice(0,5):"独立本机示例 · 不同步"} / 模拟资料</small>
      <h1>{story?story.title:shared?'今天，想起什么了？':teacher?'那天，一条鱼也没钓着。':'她的菜谱留了好多空白。'}</h1>
      <p>{story?story.parts[0].text.slice(0,68):shared?'从一件旧物开始，或者安静坐一会儿。':teacher?'回来的路上，爷孙俩又比划了一遍跑掉的鱼。每讲一回，鱼就大一圈。':'她说，等我们学会了，就把自己的做法写在旁边。今天想试试哪道菜？'}</p>
      <div><button onClick={()=>open('life')}><BookHeart/>生平册</button><button onClick={()=>open('letters')}><Mail/>留言簿</button>
        <button onClick={()=>open('story')}><PenLine/>记一件开心事</button></div>
      <button onClick={event=>{event.currentTarget.closest('.summer')?.scrollTo(0,0);sit(true)}}>今天只想坐坐</button>
      <button onClick={formal}>进入云上灵堂 · 庄重祭拜</button>
    </div>}
  </section>
}

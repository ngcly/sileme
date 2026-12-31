import { useState } from 'react'
import { BookOpen, Heart } from 'lucide-react'
import { Header,LinkRow,CopyText } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { Reference } from '@/components/Reference'
const choices=[
  ['想聊聊','你今天有空听我讲一会儿吗？陪我聊几句就好。'],
  ['想有人陪','今天想找个人一起吃饭，晚一点有时间吗？'],
  ['想静一静','谢谢你挂念。我想自己待一会儿，晚些时候再联系你。'],
] as const
export default function LifeStationPage(){
  const [choice,pick]=useState(0)
  return <main className="world"><Header title="亲友陪伴"/>
    <Mark kind="practical" note="生命驿站 · 陪伴与求助准备"/>
    <LinkRow page="care" title="亲友守护" desc="查看平安计划与站内提醒" icon={Heart}/>
    <h2>此刻，希望朋友怎么陪你？</h2>
    <div className="filters">{choices.map(([label],i)=><button key={label} aria-pressed={i===choice} onClick={()=>pick(i)}>{label}</button>)}</div>
    <CopyText key={choice} text={choices[choice][1]}/>
    <small>复制后可以自己修改或发给朋友。这里不会自动联系任何人。</small>
    <section className="sheet"><strong>查找专业支持</strong>
      <p>请向所在地卫生健康部门核对服务机构、接待时间和联系方式。本页不接入实时咨询或紧急救助。</p>
      <Reference id="health"/>
    </section>
    <div className="rows"><LinkRow page="life-edu" title="生命教育 · 家庭共读" icon={BookOpen} kind="practical"/>
      <LinkRow page="counsel" title="预览咨询流程" desc="虚构资料 · 不提供真人咨询" icon={Heart} kind="demo"/></div>
  </main>
}

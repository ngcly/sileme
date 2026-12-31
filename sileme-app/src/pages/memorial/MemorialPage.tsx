import { pilot, sectionUrl } from '@/services/care'
import Family from '@/pages/care/Family'
import { CareLink } from '@/components/CareLink'
import { LanLink } from '@/components/LanLink'
import { useState, useRef, useEffect } from 'react'
import { useNavigation, useSoul } from '@/contexts'
import { Header } from '@/components/World'
import { Illustration, Entry,Section } from '@/components/Print'
import { useSession } from '@/services/session'
import type { Memorial } from '@/types'
import { Bell, Bot, Clock, Edit3, X } from 'lucide-react'

// ── Reminder helpers ──────────────────────────────────────────────────────────

const NOTIFY_OPTIONS = [
  { label: '当天', value: 0 },
  { label: '提前1天', value: 1 },
  { label: '提前3天', value: 3 },
  { label: '提前7天', value: 7 },
]

const SUGGESTIONS = {
  death: ['前往墓地扫墓', '为 TA 制作生命故事短片', '发起家族线上悼念', '点一盏思念烛灯'],
  birth: ['在纪念馆留下生日祝福', '为 TA 制作生命故事短片', '召集家人共同追忆', '种一棵纪念树'],
}

function daysUntil(dateStr: string): number {
  const today = new Date()
  const [, m, d] = dateStr.split('-').map(Number)
  const thisYear = new Date(today.getFullYear(), m - 1, d)
  const diff = Math.ceil((thisYear.getTime() - today.getTime()) / 86400000)
  if (diff < 0) {
    const nextYear = new Date(today.getFullYear() + 1, m - 1, d)
    return Math.ceil((nextYear.getTime() - today.getTime()) / 86400000)
  }
  return diff
}

function formatMMDD(dateStr: string): string {
  const [, m, d] = dateStr.split('-')
  return `每年 ${Number(m)} 月 ${Number(d)} 日`
}

// ── Timeline helpers ──────────────────────────────────────────────────────────

interface TimelineEntry { id: string; year: string; event: string }

function buildDefaultTimeline(birthDate: string, deathDate: string): TimelineEntry[] {
  return [
    { id: 'birth', year: birthDate.slice(0, 4), event: '出生' },
    { id: 'death', year: deathDate.slice(0, 4), event: '辞世' },
  ]
}

// ── Avatar helpers ────────────────────────────────────────────────────────────

const AVATAR_STAGES = [
  '正在识别人脸特征…',
  '正在重建三维面部模型…',
  '正在融合声音与表情数据…',
  '虚拟形象即将就绪…',
]

interface ReminderState { deathOn: boolean; deathDays: number; birthOn: boolean; birthDays: number }

export default function MemorialPage() {
  return pilot?<Family/>:<Example/>
}

function Example(){
  const {leaf,showLeaf,openItem,setCurrentPage}=useNavigation()
  const {memorials,selectedMemorialId,setSelectedMemorialId,storageError}=useSoul()
  const [id,section]=leaf.split('/')
  const m=memorials.find(p=>p.id===id)
  const [avatars,setAvatars]=useSession<Record<string,number>>('avatars',{})
  const [reminders,setReminders,failed]=useSession<Record<string,ReminderState>>('reminders',{})
  const labels:Record<string,string>={edit:'编辑纪念资料',life:'生命时间线',reminder:'纪念日提醒',avatar:'AI 数字分身',chat:'数字分身对话'}
  function visit(person:Memorial,altar:boolean){
    setSelectedMemorialId(person.id)
    if(altar)openItem('theater','altar')
    else setCurrentPage('theater')
  }
  return <main className="world care">
    <Header title={m?labels[section]??m.name:'纪念馆管理'}/>
    <small>本机示例 · 资料仅留在此标签页，不同步到家庭馆</small>
    {(storageError||failed)&&<p role="alert">无法写入，刷新后会丢失更改。</p>}
    {!m?<><Section title="我的纪念馆"/>
      {memorials.map(p=><Entry key={p.id} art="shrine" title={p.name} desc={p.birthDate+' — '+p.deathDate}
        tag={p.id===selectedMemorialId?'当前':''} onOpen={()=>showLeaf(p.id)}/>)}
      <Section title="家庭共建"/>
      <CareLink page="memorial" title="家庭协作 · 局域网"/>
      <a className="entry" href={sectionUrl('memorial')}>创建家庭纪念馆 · 局域网</a>
    </>:<>
      <section className="folio"><Illustration name="pic1"/><div><strong>{m.name}</strong><small>{m.birthDate} — {m.deathDate}</small></div></section>
      {section==='edit'?<Edit key={id} m={m}/>:section==='life'?<Timeline m={m}/>:section==='reminder'?<Reminders m={m}
        r={reminders[id]??{deathOn:true,deathDays:3,birthOn:false,birthDays:1}} save={r=>setReminders({...reminders,[id]:r})}/>:
        section==='avatar'?<Avatar created={avatars[id]} start={()=>setAvatars({...avatars,[id]:Date.now()})} chat={()=>showLeaf(id+'/chat')}/>:section==='chat'&&avatars[id]?<Chat/>:<>
        <p>{m.biography}</p><small>访问量 {m.visits??0}</small>
        <button className="solid" onClick={()=>visit(m,true)}>去云上灵堂</button>
        <button className="light" onClick={()=>visit(m,false)}>去回忆小屋</button>
        <Entry art={Edit3} title="编辑" desc="姓名、日期和生平简介" onOpen={()=>showLeaf(id+'/edit')}/>
        <Entry art={Clock} title="生命时间线" onOpen={()=>showLeaf(id+'/life')}/>
        <Entry art={Bell} title="纪念日提醒" onOpen={()=>showLeaf(id+'/reminder')}/>
        <Entry art={Bot} title="AI 数字分身" desc="本机模拟 · 预设回复" onOpen={()=>showLeaf(id+'/avatar')}/>
        <LanLink kind="family" title="为这位家人开追思直播" family={id}/>
      </>}
    </>}
  </main>
}
function Edit({m}:{m:Memorial}){
  const [form,set]=useState(m)
  const {savePerson}=useSoul()
  const {goBack}=useNavigation()
  const error=form.deathDate<form.birthDate
  return <form onSubmit={e=>{e.preventDefault();if(!error&&form.name.trim()){savePerson({...form,name:form.name.trim()});goBack()}}}>
    <label>姓名<input required maxLength={30} value={form.name} onChange={e=>set({...form,name:e.target.value})}/></label>
    <label>出生日期<input required type="date" value={form.birthDate} onChange={e=>set({...form,birthDate:e.target.value})}/></label>
    <label>辞世日期<input required type="date" value={form.deathDate} onChange={e=>set({...form,deathDate:e.target.value})}/></label>
    {error&&<p role="alert">辞世日期不能早于出生日期</p>}
    <label>生平简介<textarea rows={5} maxLength={1200} value={form.biography??''} onChange={e=>set({...form,biography:e.target.value})}/></label>
    <button className="solid" disabled={error||!form.name.trim()}>完成</button>
  </form>
}
function Timeline({m}:{m:Memorial}){
  const {milestones,updateMilestones}=useSoul()
  const events=milestones[m.id]??[]
  const save=(list:TimelineEntry[])=>updateMilestones({...milestones,[m.id]:list})
  const [adding,toggle]=useState(false)
  const [year,setYear]=useState('')
  const [event,setEvent]=useState('')
  return <>
    <small>新增里程碑也会出现在这位亲人的生平册中。</small>
    {[...buildDefaultTimeline(m.birthDate,m.deathDate),...events].sort((a,b)=>+a.year-+b.year).map(t=>
      <div className="line between" key={t.id}><span><strong>{t.year} 年</strong><p>{t.event}</p></span>
        {events.includes(t)&&<button aria-label="删除时间线节点" onClick={()=>save(events.filter(x=>x.id!==t.id))}><X size={19}/></button>}</div>)}
    {adding?<form onSubmit={e=>{e.preventDefault();save([...events,{id:String(Date.now()),year,event:event.trim()}]);setYear('');setEvent('');toggle(false)}}>
      <label>年份<input required type="number" min={1} max={9999} value={year} placeholder="年份" onChange={e=>setYear(e.target.value)}/></label>
      <label>事件<input required value={event} maxLength={250} placeholder="事件描述" onChange={e=>setEvent(e.target.value)}/></label>
      <button className="solid" disabled={!event.trim()}>确定</button>
      <button className="light" type="button" onClick={()=>toggle(false)}>取消</button>
    </form>:<button className="light" onClick={()=>toggle(true)}>添加里程碑</button>}
  </>
}
function Reminders({m,r,save}:{m:Memorial;r:ReminderState;save:(r:ReminderState)=>void}){
  return <><small>仅记录偏好，不发送通知。</small>{(['death','birth'] as const).map(k=>{
    const date=k==='death'?m.deathDate:m.birthDate
    const on=k==='death'?'deathOn':'birthOn'
    const days=k==='death'?'deathDays':'birthDays'
    const label=k==='death'?'忌日提醒':'生日提醒'
    return <section className="sheet" key={k}>
      <div className="between"><strong>{label}</strong>
        <button role="switch" aria-label={label} aria-checked={r[on]} onClick={()=>save({...r,[on]:!r[on]})}>{r[on]?'已开启':'已关闭'}</button></div>
      <p>{formatMMDD(date)} · {daysUntil(date)?daysUntil(date)+' 天后':'今天'}</p>
      {r[on]&&<><div className="filters">{NOTIFY_OPTIONS.map(o=><button key={o.value} aria-pressed={r[days]===o.value} onClick={()=>save({...r,[days]:o.value})}>{o.label}</button>)}</div>
      {daysUntil(date)<=30&&<p>{SUGGESTIONS[k].join(' · ')}</p>}</>}
    </section>
  })}</>
}
function Avatar({created,start,chat}:{created:number;start:()=>void;chat:()=>void}){
  const file=useRef<HTMLInputElement>(null)
  const [now,setNow]=useState(Date.now)
  const stage=Math.floor((now-created)/1200)
  useEffect(()=>{
    if(!created||stage>=4)return
    const timer=setTimeout(()=>setNow(Date.now()),500)
    return ()=>clearTimeout(timer)
  },[created,stage,now])
  return <><p>模拟形象预览，不生成真人分身。照片仅用于触发演示，不读取或上传。</p>
    {!created?<><input ref={file} hidden type="file" accept="image/*" multiple onChange={e=>{if(e.target.files?.length){setNow(Date.now());start()}}}/>
    <button className="solid" onClick={()=>file.current?.click()}>上传照片创建</button></>:stage<4?
    <p role="status">模拟 · {AVATAR_STAGES[Math.max(0,stage)]}<progress value={stage+1} max={4}/></p>:
    <><p>虚拟形象已就绪</p><button className="solid" onClick={chat}>与 TA 对话</button></>}
  </>
}
function Chat(){
  const [draft,setDraft]=useState('')
  const [lines,setLines]=useState<string[]>([])
  return <><small>模拟对话，使用预设回复。离开对话即清空。</small>
    <p>孩子，你来看我了……最近还好吗？</p>
    <div aria-live="polite">{lines.map((line,i)=><section key={i}>
      <p>{line}</p><p>{['谢谢你来。有什么想说的，慢慢说。','愿你吃得好，睡得香。','有空再来坐坐。'][i%3]}</p>
    </section>)}</div>
    <form className="chat" onSubmit={e=>{e.preventDefault();if(draft.trim()){setLines([...lines,draft.trim()]);setDraft('')}}}>
      <input aria-label="对话消息" value={draft} onChange={e=>setDraft(e.target.value)} placeholder="说点什么…"/>
      <button disabled={!draft.trim()}>发送</button>
    </form></>
}

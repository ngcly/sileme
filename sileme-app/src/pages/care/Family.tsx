import { Illustration } from '@/components/Print'
import { useState } from 'react'
import { ArrowRight, Home, BookOpen, UsersRound, ListChecks } from 'lucide-react'
import { Header } from '@/components/World'
import { LanLink } from '@/components/LanLink'
import { Mark } from '@/components/ContentMark'
import { useSoul } from '@/contexts'
import { Feedback, Passes, Waiting } from '@/pages/care/Access'
import { sectionUrl, thumbnail, useCare, type Connected } from '@/services/care'
import { roles, stamp, type Family, type Story } from '@/lib/care'
import { hallRepository } from '@/services/hallRepository'

interface Props {f:Family;c:Connected}
const titleOf=(id:string)=>id==='1'?'张建国':'李秀英'
function Start({c}:{c:Connected}){
  const {memorials}=useSoul()
  const options=memorials.filter(m=>!c.v.families.some(f=>f.owner===c.v.me && f.memorial===m.id))
  const [selected,choose]=useState(options[0]?.id)
  const [name,set]=useState('')
  if(!options.length)return null
  return <section className="sheet">
    <h2>选一位家人，建一个小屋</h2>
    <small>创建独立家庭空间。原有本机小屋、照片、私人信件不会上传。</small>
    <div className="pick my-3">{options.map(m=><button key={m.id} aria-pressed={m.id===selected} onClick={()=>choose(m.id)}>{m.name} · 示例</button>)}</div>
    <label>我的家庭称呼<input maxLength={24} value={name} placeholder="例如，表姐小满" onChange={e=>set(e.target.value)}/></label>
    <button className="solid" disabled={!name.trim()||c.busy} onClick={async()=>{
      const r=await c.run({type:'family',name,memorial:selected})
      if(r)location.assign(sectionUrl('memorial')+'&circle='+r.id)
    }}>创建家庭纪念馆</button>
  </section>
}
function Members({f,c}:Props){
  const owner=f.owner===c.v.me
  return <>
    <h2>一起记得的人</h2>
    <section className="sheet">
      {f.members.map(m=><div className="line" key={m.id}>
        <div className="between"><strong>{m.name}{m.id===c.v.me?'（我）':''}</strong><small>{roles[m.level]} · {m.id.slice(0,5)}</small></div>
        {owner && m.level!=='owner' && <div className="between">
          <button onClick={()=>void c.run({type:'member',id:f.id,target:m.id,level:m.level==='reader'?'writer':'reader'})}>{m.level==='reader'?'允许共建':'改为只读'}</button>
          <button onClick={()=>void c.run({type:'photos',id:f.id,target:m.id,allow:!m.photos})}>{m.photos?'收回照片权限':'允许看照片'}</button>
          <button className="danger" onClick={()=>window.confirm('移除该成员并撤回相关的档案授权？其共建内容将保留，私人信件会删除。') && void c.run({type:'member',id:f.id,target:m.id})}>移除成员</button>
        </div>}
      </div>)}
      {owner?<><p>只读可查看故事和共用留言，写自己的私信。共建还可补写故事、留家庭信、献花和认领任务。照片需单独授权。</p>
        <Passes c={c} scope={f.id}/></>:<button className="light" onClick={()=>window.confirm('退出后失去本馆权限，私人信件会删除，共建内容保留。') && void c.run({type:'member',id:f.id,target:c.v.me})}>退出家庭</button>}
    </section>
  </>
}

function WriteStory({f,c}:Props){
  const [title,set]=useState(''),[body,edit]=useState('')
  const [image,picture]=useState<string>()
  const [error,fail]=useState('')
  const [processing,wait]=useState(false)
  const old=hallRepository.memories(f.memorial).keepsake
  const [letters,show]=useState<string[]>([])
  function review(){
    const stop=hallRepository.subscribe(f.memorial,record=>{
      show(record.events.flatMap(e=>e.visitorId==='local' && e.kind==='letter' && e.visibility==='family'?[e.message]:[]))
    })
    stop()
  }
  return <section className="sheet">
    <div className="between"><strong>添一件旧物</strong>
      <button onClick={()=>{set(old[1]);edit(old[2])}}>填入示例</button></div>
    <details onToggle={e=>{if(e.currentTarget.open)review()}}>
      <summary>选用本机家庭留言</summary>
      <small>仅列出你在{titleOf(f.memorial)}的本机小屋写下、范围选为家人的留言。核对姓名和文字后再收录。私信不会列出。</small>
      {letters.length?letters.map((line,i)=><button key={i} className="light" onClick={()=>edit(line.slice(0,600))}>选用 · {line.slice(0,60)}</button>):<small>没有符合条件的留言。</small>}
    </details>
    <label>物件名称<input maxLength={30} placeholder="比如，那只装糖的铁盒" value={title} onChange={e=>set(e.target.value)}/></label>
    <label>第一段故事<textarea rows={3} maxLength={600} value={body} onChange={e=>edit(e.target.value)}/></label>
    <small>文字对本馆成员可见。照片仅上传者、管理员和获授权成员可见，请使用测试素材。</small>
    <label>旧物照片（可选）<input type="file" accept="image/jpeg,image/png,image/webp" disabled={processing} onChange={async e=>{
      const file=e.target.files?.[0]
      e.target.value=''
      if(!file)return
      picture(undefined);fail('');wait(true)
      try{picture(await thumbnail(file))}catch{fail('图片未能读取，请选用较小的 JPG、PNG 或 WebP 图片。')}finally{wait(false)}
    }}/></label>
    {error && <p role="alert">{error}</p>}
    {image && <><img className="picture" src={image} alt="照片预览"/><button onClick={()=>picture(undefined)}>撤下照片</button></>}
    <button className="solid" disabled={!title.trim()||!body.trim()||processing||c.busy} onClick={async()=>{
      if(await c.run({type:'story',id:f.id,title,text:body,image})){picture(undefined);set('');edit('');fail('')}
    }}>收进家庭故事</button>
  </section>
}
function ObjectStory({s,c,f,writer}:{s:Story;writer:boolean}&Props){
  const [text,set]=useState('')
  return <article className="sheet memory">
    <small>家庭共笔 · 第 {s.parts.length} 稿</small>
    <h2>{s.title}</h2>
    {s.image && <img alt={s.title} className="picture" src={s.image}/>}
    {s.parts.map((x,i)=><blockquote key={i}>{x.text}<small>{x.name} · {stamp(x.at)}</small></blockquote>)}
    {writer && <form onSubmit={async e=>{
      e.preventDefault()
      if(await c.run({type:'append',id:f.id,story:s.id,text}))set('')
    }}><label>我也记得<textarea rows={2} maxLength={600} value={text} onChange={e=>set(e.target.value)}/></label>
      <button disabled={!text.trim()||c.busy} className="light">补一段故事</button></form>}
  </article>
}
function Tasks({f,c,writer}:Props & {writer:boolean}){
  const [text,set]=useState('')
  return <>
    <h2>家庭办事清单</h2><a className="entry" href={sectionUrl("orders")+"&groupId="+f.id+"&panel=tasks"}>查看共用清单与记录</a>
    <small>仅本馆成员可见。认领不会联系商家或下单。</small>
    {writer && <form className="sheet" onSubmit={async e=>{
      e.preventDefault()
      if(await c.run({type:'task',id:f.id,text}))set('')
    }}>
      <label>家庭事项<input maxLength={80} value={text} placeholder="把旧照片按年份整理好" onChange={e=>set(e.target.value)}/></label>
      <button className="light" disabled={!text.trim()||c.busy}>添加家庭事项</button>
    </form>}
    {f.tasks.map(t=><section className="sheet" key={t.id}><strong>{t.text}</strong>
      <small>{t.done?'已完成':t.assignee?'进行中':'待认领'} · {f.members.find(m=>m.id===t.assignee)?.name}</small>
      {writer && (!t.assignee?<button onClick={()=>void c.run({type:'claim',id:f.id,task:t.id})}>我来认领</button>:
        (t.assignee===c.v.me||f.owner===c.v.me) && <div className="between">
          <button onClick={()=>void c.run({type:'toggle',id:f.id,task:t.id})}>{t.done?'重新打开':'标为完成'}</button>
          <button onClick={()=>void c.run({type:'release',id:f.id,task:t.id})}>释放任务</button></div>)}
    </section>)}
    {!f.tasks.length && <p>还没有安排，慢慢来。</p>}
  </>
}
function About({f,c}:Props){
  const [about,set]=useState(f.version===1?'':f.about)
  return <details className="sheet"><summary>管理生平 · 第 {f.version} 版</summary>
    <label>纪念对象 · {titleOf(f.memorial)}<textarea rows={3} maxLength={240} value={about} onChange={e=>set(e.target.value)}/></label>
    <button className="light" disabled={!about.trim()||about===f.about} onClick={()=>void c.run({type:'about',id:f.id,version:f.version,text:about})}>同步到生平册</button>
    <button className="danger" onClick={()=>window.confirm('永久删除本馆、关联询价订单和所有故事、照片、任务、信件、供品？所有成员将无法访问。') && void c.run({type:'eraseFamily',id:f.id})}>删除整个纪念馆</button>
  </details>
}
export default function Family({tree=false}:{tree?:boolean}){
  const client=useCare('family')
  const [panel,open]=useState(tree?1:new URLSearchParams(location.search).get('panel')==='tasks'?2:new URLSearchParams(location.search).get('panel')==='members'?1:0)
  if(!client.v)return <Waiting title="家庭纪念馆" c={client}/>
  const c={...client,v:client.v}
  const list=c.v.families
  const id=new URLSearchParams(location.search).get('circle')
  const f=id?list.find(x=>x.id===id):list.length===1?list[0]:undefined
  const writer=f?.members.find(m=>m.id===c.v.me)?.level!=='reader'
  const url=sectionUrl('memorial')
  return <main className="world care">
    <Header title={tree?'家庭成员':'家庭纪念馆'}/>
    <Mark kind="demo" note="局域网 · 仅受邀成员"/><Feedback client={c}/>
    {c.v.familyHold && <p role="alert">家庭协作暂停，暂时不能读取或编辑资料。</p>}
    {!c.v.familyHold && id && !f && <p role="alert">已退出、授权已收回或小屋不存在。<a className="entry" href={url}>查看我的家庭</a></p>}
    {list.length>1 && <label>选择家庭<select value={f?.id} onChange={e=>location.assign(url+'&circle='+e.target.value)}>
      {!f&&<option value="">请先选择本次访问的家庭</option>}
      {list.map(h=><option key={h.id} value={h.id}>{titleOf(h.memorial)} · {h.members[0].name}家 · {h.id.slice(0,4)}</option>)}</select></label>}
    {f && <section key={f.id}>
      <a className="solid" href={'/?hall='+f.memorial+'&circle='+f.id+'&mode=serious&item=altar'}>进入{titleOf(f.memorial)}的云上灵堂</a>
      <a className="feature flex items-center my-3" href={'/?hall='+f.memorial+'&circle='+f.id+'&mode=serious'}>
        <Illustration name="pic1"/><span><small>{f.members[0].name}家 · {f.id.slice(0,5)} · {f.members.length} 位家人 · {f.stories.length} 件旧物</small>
          <strong>{titleOf(f.memorial)}的回忆小屋</strong><small>读故事、写信、去云上灵堂</small></span><ArrowRight size={18}/></a>
      <div className="pick">{[BookOpen,UsersRound,ListChecks].map((Icon,i)=><button key={i} aria-pressed={panel===i} onClick={()=>open(i)}>
        <Icon size={16}/>{['故事','家人','办事'][i]}</button>)}</div>
      {panel===0?<><p>{f.version===1?'生平待家人补充':f.about}</p>
        {f.stories.map(s=><ObjectStory key={s.id} {...{s,c,f,writer}}/>)}
        {writer?<WriteStory {...{c,f}}/>:<small>只读成员 · 可以在小屋写仅自己可见的信。</small>}
        {writer&&<LanLink kind="family" circle={f.id} family={f.memorial} title="开家庭追思会 · 单独邀请"/>}
        <small>直播主持须另行授权。参会者不会获得家庭纪念馆权限。</small>
      </>:panel===1?<><Members {...{c,f}}/>{f.owner===c.v.me && <About key={f.version} {...{c,f}}/>}</>:<Tasks {...{c,f,writer}}/>}
    </section>}
    {!c.v.familyHold && !id && !list.length && <><div className="folio"><Illustration name="shrine"/>选择纪念对象后可进入灵堂</div><Start c={c}/></>}
    {!!list.length && list.filter(x=>x.owner===c.v.me).length<2 && <details className="sheet"><summary>再建一个家庭纪念馆</summary><Start key={list.length} c={c}/></details>}
    <a className="entry" href="/?page=theater&sample=1"><Home size={16} className="inline"/> 查看独立的本机示例</a>
  </main>
}

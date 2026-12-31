import Recovery from '@/pages/care/Recovery'
import { useState } from 'react'
import { BookHeart, ClipboardList, ShieldCheck, ChevronRight } from 'lucide-react'
import { useNavigation, useProfile } from '@/contexts'
import { Header, LinkRow } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { choices, clues, progress, questions, sections, stamp, titles, type Revision, type Section } from '@/lib/care'
import { usePageField, useCare, type Connected } from '@/services/care'
import { drafts } from '@/services/rehearsals'
import { Feedback, Waiting } from '@/pages/care/Access'

const examples={
  life:'我出门几天的话，请让小桔帮忙照顾猫。猫粮在窗边的蓝罐子里。',
  will:'关于那架老相机，我想先和家人一起商量怎么保管。',
  medical:'希望和家人一起听医生解释各种选择。',
  funeral:'想在院子里围坐，大家带一道拿手菜，讲个好笑的故事。',
  legacy:clues[0]
}
const hints={
  life:'谁照顾猫、谁给花浇水？先留一句日常嘱托。',
  will:'仅整理想法，不提供签署或存证。正式安排请向专业人员核实。',
  medical:'仅供讨论，不作为医疗指令。留白表示未回答，请和专业人员复核。',
  funeral:'单独记录你的选择。彩排摘录只有在你主动选用、保存并确认后才计入进度。',
  legacy:'只选虚构的保管线索，不收集账号、密钥或密码。'
}
function Read({r,section}:{r:Revision;section:Section}){
  return <div className="peek"><small>第 {r.n} 版 · {stamp(r.at)} · {r.confirmed?'已确认':'草稿'}</small>
    {r.answers.map((s,i)=><p className="paragraph" key={i}>{section==='medical'?(questions[i]||'补充说明')+' · ':''}{s||'未回答'}</p>)}</div>
}
function download(c:Connected,section?:Section){
  if(!window.confirm('导出未加密的模拟档案和历史版本到本设备？已下载的副本无法远程撤销。'))return
  const records=c.v.files.filter(f=>!section||f.section===section).map(f=>({section:f.section,versions:f.versions}))
  const url=URL.createObjectURL(new Blob([JSON.stringify({demo:true,records},null,2)],{type:'application/json'}))
  const a=document.createElement('a')
  a.href=url;a.download='人生说明书-模拟资料.json';a.click()
  setTimeout(()=>URL.revokeObjectURL(url),10000)
}
function Edit({c,section}: {c:Connected;section:Section}){
  const {seriousMode}=useProfile()
  const {setCurrentPage}=useNavigation()
  const f=c.v.files.find(d=>d.section===section)
  const current=f?.versions[0]
  const blank=()=>Array<string>(section==='medical'?7:1).fill('')
  const [draft,update]=usePageField(c,'file/'+section,{base:current as Revision|undefined,answers:current?.answers??blank()},
    view=>view.files.some(x=>x.section===section)||!current)
  const initial=draft.base
  const values=draft.answers
  const set=(answers:string[])=>update({...draft,answers})
  const base=initial?.id??''
  const dirty=values.some((s,i)=>s!==(initial?.answers[i]??''))
  const stale=base!==(current?.id??'')
  async function save(answers:string[]){
    const result=await c.run({type:'save',section,base,answers})
    const saved=result?.view?.files.find(file=>file.section===section)?.versions[0]
    if(saved)update({base:saved,answers:saved.answers})
  }
  const canChange=!stale && !dirty && !c.busy
  const replace=(i:number,s:string)=>set(values.map((v,j)=>j===i?s:v))
  const label=section==='medical'?'补充说明':titles[section]
  return <>
    <h2>{titles[section]} · {initial?'第 '+initial.n+' 版':'未填写'}</h2>
    <small>{hints[section]}</small>
    {section==='funeral'&&<button className="light" disabled={!canChange} onClick={()=>setCurrentPage('farewell-plan')}>安排告别流程与预算</button>}
    <section className="sheet">
      {section==='medical' && questions.map((q,i)=><div key={q} className="line">
        <div className="between"><strong>{q}</strong>{values[i]?<button onClick={()=>replace(i,'')}>清空选择</button>:<small>未回答</small>}</div>
        <div className="pick">{choices(i).map(s=><button key={s} aria-pressed={s===values[i]} onClick={()=>replace(i,s)}>{s}</button>)}</div>
      </div>)}
      {section==='legacy'?<label>保存位置<select value={values[0]} onChange={e=>replace(0,e.target.value)}>
        <option value="">请选择线索</option>{clues.map(s=><option key={s}>{s}</option>)}</select></label>:
        <label>{label}<textarea rows={5} maxLength={1500} placeholder="只填写虚构资料" value={values.at(-1)} onChange={e=>replace(values.length-1,e.target.value)}/></label>}
      <details><summary>单独看一份示例</summary><p>{examples[section]}</p>
        <button className="light" onClick={()=>replace(values.length-1,examples[section])}>填入示例</button></details>
      {section==='funeral' && !seriousMode && drafts().map(d=><details key={d.id}><summary>查看彩排摘录</summary>
        <Mark kind="fiction"/>{d.items.map((item,i)=><button className="light" key={i} onClick={()=>set([item])}>选用这条 · {item}</button>)}</details>)}
      {dirty&&!stale&&<small>未保存 · 临时断线后可继续，离开或刷新本页清除。</small>}
      {stale && <div className="line"><p role="alert">版本已变化。请与下方最新记录核对，不会自动覆盖。</p>
        <button className="light" onClick={()=>update({base:current,answers:current?.answers??blank()})}>使用最新内容</button>
        <button className="light" onClick={()=>update({base:current,answers:values})}>保留输入，按最新版本继续编辑</button></div>}
      <button className="solid" disabled={!dirty||stale||c.busy||!values.some(s=>s.trim())}
        onClick={()=>void save(values)}>保存为私密草稿</button>
      <small>在联调电脑保存。新版本自动撤回旧版授权，需重新确认和指定可见人。</small>
    </section>
    {current && f && <>
      <h2>核对本版</h2>
      <Read r={current} section={section}/>
      {current.confirmed?<div className="between"><small>最近确认 {stamp(current.confirmed)}</small>
        <button disabled={!canChange} onClick={()=>void c.run({type:'withdraw',base,section})}>撤回确认与授权</button></div>:
        <button className="light" disabled={!canChange} onClick={()=>void c.run({type:'confirm',section,base})}>已复核，确认本版</button>}
      <h2>谁可以看这一版</h2>
      <small>{!current.confirmed?'私密草稿，确认后才可授权。':!c.v.people.length?'仅你自己。可先邀请守护亲友或家庭成员。':'默认仅你自己。授权后对方可以在说明书里查看本版。'}</small>
      {current.confirmed && c.v.people.map(m=>{
        const shared=f.grants.some(x=>x.id===m.id)
        return <div className="between line" key={m.id}>
          <span>{m.name} · {m.id.slice(0,5)}</span>
          <button disabled={!canChange && !shared} onClick={()=>{
            if(shared||window.confirm('让 '+m.name+' 立即查看第 '+current.n+' 版'+titles[section]+'？'))
              void c.run({type:shared?'revoke':'grant',section,base,target:m.id})
          }}>{shared?'撤销授权':'授权本版'}</button></div>
      })}
      <details className="sheet"><summary>历史版本 · {f.versions.length-1}</summary>
        {f.versions.slice(1).map(r=><div key={r.id}><Read section={section} r={r}/>
          <button disabled={c.busy||stale} className="light" onClick={()=>void save(r.answers)}>恢复第 {r.n} 版为新草稿</button></div>)}</details>
      <div className="between"><button onClick={()=>download(c,section)}>导出这份档案</button>
        <button className="danger" onClick={async()=>{
          if(window.confirm('删除这份档案的全部版本与授权？无法恢复。') && await c.run({type:'delete',base,section})){
            update({base:undefined,answers:blank()})
          }
        }}>永久删除</button></div>
    </>}
  </>
}
export default function Book({section}:{section?:Section}){
  const client=useCare('book')
  const {setCurrentPage}=useNavigation()
  const [life,edit]=useState(false)
  const active=section??(life?'life':undefined)
  if(!client.v)return <Waiting c={client} title="人生说明书"/>
  const c={...client,v:client.v}
  const {files,shared}=c.v
  const {count,latest}=progress(files)
  return <main className="world care"><Header title="人生说明书"/>
    <Mark kind="demo" note="局域网 · 仅填虚构资料"/>
    <p>联调电脑明文保存，设备身份到期清除。漏签不会触发转交或执行。</p>
    <Feedback client={c}/>
    {active?<><button className="entry" onClick={()=>section?setCurrentPage('planning'):edit(false)}>全部档案</button>
      <Edit key={c.v.me+active} c={c} section={active}/></>:<>
      <section className="intro"><div className="between"><strong>我确认过的安排</strong><b className="tally">{count} / {sections.length}</b></div>
        <progress max={sections.length} value={count}/><small>{latest?'最近确认 '+stamp(latest):'第一件事，想想出门时谁能照顾你的猫。'}</small>
      </section>
      <div className="rows">{sections.map(k=>{
        const f=files.find(x=>x.section===k),r=f?.versions[0]
        return <button key={k} onClick={()=>k==='life'?edit(true):setCurrentPage(k)}><BookHeart size={21}/>
          <span><strong>{titles[k]}</strong><small>{r?'第 '+r.n+' 版 · '+(r.confirmed?'已确认':'待复核')+(f?.grants.length?' · '+f.grants.length+' 人可看':' · 仅自己'):'未填写'}</small></span><ChevronRight size={17}/></button>
      })}</div>
      {files.length>0 && <button className="light" onClick={()=>download(c)}>导出我的全部档案</button>}
      <Recovery c={c}/>
      <h2>亲友授权给我 · {shared.length}</h2>
      {shared.map(({from,section:k,version})=><details className="sheet" key={version.id}><summary>{from.name} · {titles[k]}</summary><Read r={version} section={k}/></details>)}
      <div className="rows mt-4"><LinkRow page="care" title="亲友守护" icon={ShieldCheck}/>
        <LinkRow page="life-edu" title="生命教育 · 家庭共读" icon={BookHeart}/>
        <LinkRow page="checklist" title="个人心愿" icon={ClipboardList}/>
        <LinkRow page="memorial" title="家庭纪念与办事清单" icon={BookHeart}/></div>
    </>}
  </main>
}

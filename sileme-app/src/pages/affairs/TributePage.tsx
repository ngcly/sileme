import { useEffect, useMemo, useState } from 'react'
import { Download, PenLine } from 'lucide-react'
import { useNavigation } from '@/contexts'
import { Header, CopyText } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { emptyNotice, publicNotice, renderNotice, type Notice } from '@/pages/affairs/notice'
import '@/pages/affairs/desk.css'

function Preview({notice}:{notice:ReturnType<typeof publicNotice>}){
  const [url,show]=useState('')
  const [failed,fail]=useState(false)
  const {goBack}=useNavigation()
  useEffect(()=>{
    try{show(renderNotice(notice))}catch{fail(true)}
  },[notice])
  return <>
    {url&&<img className="notice-paper" src={url} alt="待保存的通知图片，完整文字见下方"/>}
    {failed&&<p role="alert">图片生成失败，仍可复制下方文字。</p>}
    <div className="pair">
      <button className="light" onClick={goBack}><PenLine size={17}/>返回修改</button>
      {url&&<a className="solid" download={notice.title+'-模拟示例.png'} href={url}><Download size={17}/>保存图片</a>}
    </div>
    <small>也可长按图片保存。请核对以下公开文字，直播邀请另发。</small>
    <CopyText text={notice.text}/>
  </>
}
export default function TributePage(){
  const {leaf,showLeaf,guardExit}=useNavigation()
  const [n,set]=useState(emptyNotice)
  const update=(v:Partial<Notice>)=>set(prev=>({...prev,...v}))
  const model=useMemo(()=>publicNotice(n),[n])
  const dirty=!!(n.name||n.when||n.where||n.contact)
  useEffect(()=>{
    if(dirty)return guardExit(target=>target==='tribute'||window.confirm('离开将清除本页通知，确定离开？'))
    return undefined
  },[dirty,guardExit])
  const preview=leaf==='preview'&&!model.error
  return <main className="world notice-editor"><Header title={preview?'核对公开内容':'写一份通知'}/>
    <Mark kind="demo" note="仅本页 · 不会自动发送"/>
    {preview?<Preview notice={model}/>:<>
      <p>只填模拟信息。没有确定时间也可以先写，离开本页清除。</p>
      <div className="pair" role="group" aria-label="通知类型">
        {['追思通知','讣告'].map((s,i)=><button key={s} className="light" aria-pressed={n.obituary===!!i} onClick={()=>update({obituary:!!i})}>{s}</button>)}
      </div>
      <div className="pair" role="group" aria-label="选择模板">
        {['素雅','生活化'].map((s,i)=><button key={s} className={'template '+(i?'sun':'pine')} aria-pressed={n.warm===!!i} onClick={()=>update({warm:!!i})}>
          <strong>{s}</strong><small>{i?'一起聊聊往事':'向亲友致意'}</small></button>)}
      </div>
      <form autoComplete="off" onSubmit={e=>{e.preventDefault();if(!model.error)showLeaf('preview')}}>
        <label>称呼<input required maxLength={24} placeholder="例如 林叔叔" value={n.name} onChange={e=>update({name:e.target.value})}/></label>
        <label>时间（选填）<input maxLength={42} placeholder="留空显示「时间另行通知」" value={n.when} onChange={e=>update({when:e.target.value})}/></label>
        <label>地点（选填）<input maxLength={64} placeholder="例如 晴川小院一楼" value={n.where} onChange={e=>update({where:e.target.value})}/></label>
        <label>联系人（选填）<input maxLength={36} placeholder="默认不出现在文字和图片里" value={n.contact} onChange={e=>update({contact:e.target.value,include:false})}/></label>
        <label><input type="checkbox" checked={n.include} disabled={!n.contact.trim()} onChange={e=>update({include:e.target.checked})}/>在通知中公开这位联系人</label>
        <small>只公开预览中的内容。请勿填写真实资料、链接或邀请码。</small>
        {model.error&&dirty&&<p role="alert">{model.error}</p>}
        <button type="submit" className="solid" disabled={!!model.error}>预览{model.title}</button>
      </form>
      {dirty&&<button className="light" onClick={()=>{if(window.confirm('清空本页内容？'))set(emptyNotice)}}>清空本页</button>}
    </>}
  </main>
}

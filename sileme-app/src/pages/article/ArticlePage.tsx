import {useEffect} from 'react'
import {saveLocal} from '@/services/local'
import {Entry} from '@/components/Print'
import { articles } from '@/mock/articles'
import { useNavigation,useProfile } from '@/contexts'
import { Header,CopyText } from '@/components/World'
import { Mark,visible } from '@/components/ContentMark'
import { Reference } from '@/components/Reference'
import { sourceText,lanternFact,stale } from '@/services/guide'

export default function ArticlePage(){
  const {article}=useNavigation()
  const a=articles.find(item=>item.id===article)
  const {seriousMode}=useProfile()
  useEffect(()=>{if(a&&['album','visit','spring'].includes(a.id)&&visible(a.kind,seriousMode))saveLocal('reading',a.id,true)},[a,seriousMode])
  if(!a || !visible(a.kind,seriousMode)) return <main className="world"><Header title="此文章不可用"/></main>
  const mixed=a.kind==='parody'&&a.ref==='lantern'
  const label=({practical:'实用工具',fiction:'虚构娱乐',demo:'模拟示例',parody:'真假混编 · 仅供娱乐'})[a.kind]
  return <main className="world"><Header title={a.tag}/><Mark kind={a.kind}/><h2>{a.title}</h2>
    {mixed&&<h2>民俗资料</h2>}
    {!stale(a.ref) && <p>{mixed?lanternFact:a.content}</p>}
    {a.ref?<Reference id={a.ref}/>:<small>本站原创 · {label}</small>}
    {mixed&&<><h2>故事演绎</h2><p>{a.content}</p></>}
    {!stale(a.ref) && <details className="sheet"><summary>分享预览</summary>
      <CopyText text={'【'+label+'】'+a.title+'\n'+(mixed?'民俗资料 · '+lanternFact+'\n'+sourceText('lantern')+'\n故事演绎 · '+a.content:a.content+(a.ref?'\n'+sourceText(a.ref):' · 本站原创'))}/></details>}
    {a.kind==='practical'&&<Entry art="folder" title="整理要问的问题" page="expert"/>}
  </main>
}

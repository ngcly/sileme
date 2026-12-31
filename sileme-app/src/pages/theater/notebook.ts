import { useEffect,useState } from 'react'
import {useNavigation} from '@/contexts/navigation'
import type { Family } from '@/lib/care'
import type { Visibility } from '@/lib/hall'
import type { Connected } from '@/services/care'
import {readLocal,saveLocal} from '@/services/local'

type Draft={letter:string;scope:Visibility;title:string;story:string}
const empty:Draft={letter:'',scope:'private',title:'',story:''}
type Note={title:string;text:string}
type Shared={f:Family;c:Connected}
const ask='还有未发出的内容。离开小屋并舍弃草稿吗？'

// Drafts stay in the visit, not in browser history or demo storage. See 2026-12-31-print-radio.md.
export function useNotebook(id:string,shared?:Shared){
  const {guardExit}=useNavigation()
  const actor=shared?.c.v.me
  const role=shared?.f.members.find(m=>m.id===actor)?.level
  const room=shared?.f.id
  const key='notebook/'+room+'/'+id+'/'+actor+'/'+role
  const localKey='demo:memories:'+id
  const [draft,set]=useState<Draft>(()=>(shared?.c.drafts.get(key)?.value as Draft|undefined)??empty)
  const [stories,update]=useState<Note[]>(()=>shared?[]:readLocal(localKey,[],true))
  const [error,fail]=useState('')
  const dirty=!!(draft.story||draft.letter||draft.title)
  const canLeave=()=>!dirty||window.confirm(ask)
  useEffect(()=>{
    if(!dirty)return
    const exit=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=true}
    const release=guardExit(page=>page==='theater'||window.confirm(ask))
    window.addEventListener('beforeunload',exit)
    return ()=>{window.removeEventListener('beforeunload',exit);release()}
  },[dirty,guardExit])
  function change(patch:Partial<Draft>){
    const value={...draft,...patch}
    fail('')
    set(value)
    if(shared)shared.c.drafts.set(key,{value,allowed:v=>v.me===actor&&v.families.some(f=>f.id===room&&f.memorial===id&&f.members.some(m=>m.id===actor&&m.level===role))})
  }
  async function record(){
    const text=draft.story.trim(),title=draft.title.trim()||'一件开心事'
    if(!text)return false
    if(shared){
      const r=await shared.c.run({type:'story',id:shared.f.id,title,text})
      if(!r?.view?.families.some(f=>f.id===room))return false
    }else{
      const next=[{title,text},...stories]
      if(!saveLocal(localKey,next,true)){fail('保存失败，草稿仍在本次访问中。');return false}
      update(next)
    }
    change({story:'',title:''})
    return true
  }
  return {draft,change,record,stories,error,canLeave}
}
export type Notebook=ReturnType<typeof useNotebook>

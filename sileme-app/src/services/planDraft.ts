import { useState } from 'react'
import { readLocal, saveLocal } from '@/services/local'

interface Saved<T> {value:T; at:string; version:number}
// Only explicitly saved simulation data survives a reload in this tab.
export function usePlanDraft<T extends Record<keyof T,string>>(category:string, empty:T) {
  const key = 'demo-plan:v1:' + category
  function load(){
    const data = readLocal<Saved<T> | null>(key,null,true)
    if (!data?.at || !data.value || !Object.keys(empty).every(k => typeof data.value[k as keyof T] === 'string')) return null
    return data
  }
  const [saved,commit]=useState(load)
  const [value,setValue] = useState<T>(saved?.value ?? empty)
  const [error,setError] = useState('')
  const dirty = JSON.stringify(value) !== JSON.stringify(saved?.value ?? empty)
  function write(next:Saved<T>|null){
    if (load()?.version!==saved?.version) {
      setError('保存版本有变动，草稿已保留。请刷新后核对。')
      return
    }
    if(!saveLocal(key,next,true)) {setError('未能保存，已保留草稿，请重试');return}
    commit(next)
    setValue(next?.value??empty)
    setError('')
  }
  function save() {
    if (!Object.values<string>(value).some(v=>v.trim())) { setError('请先填写一项演示偏好'); return }
    write({value,at:new Date().toLocaleString('zh-CN'),version:(saved?.version??0)+1})
  }
  return {value,setValue,save,version:saved?.version??0,clear:()=>write(null),done:!!saved,clean:!!saved && !dirty && !error,
    status:error || (dirty ? '草稿有改动，尚未保存' : '') + (saved ? ' 上次保存 ' + saved.at : dirty ? '' : '未填写')}
}

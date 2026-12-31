import {useState} from 'react'
import {CopyText} from '@/components/World'
import {keepStub} from '@/services/stubs'
import {useNavigation} from '@/contexts'

export function PlayPrint({name,result}:{name:string;result:string}){
  const {setCurrentPage:go,openItem}=useNavigation()
  const [error,fail]=useState(false)
  function keep(){
    if(!keepStub(name,result))return fail(true)
    if(name.startsWith('地府广播 · '))openItem('stubs','radio')
    else go('stubs')
  }
  return <>
    <button className="radio-off" onClick={keep}>收藏这张虚拟存根</button>
    {error&&<p role="alert">存根未能保存，请检查本机存储。</p>}
    <details><summary>预览分享文字</summary><CopyText text={'【虚构娱乐 · 无实物、无真实优惠】'+name+'\n'+result}/></details>
  </>
}

import { note } from '@/services/walk'
import { useEffect, useState } from 'react'
import { useNavigation, useProfile } from '@/contexts'
import { isKind,labelsByKind, type Kind } from '@/lib/pilot'
import { Header } from '@/components/World'
import { StageArt } from '@/pages/lan/StageArt'
import { isProgram } from '@/mock/programs'
import Lobby from '@/pages/lan/Lobby'
import Session from '@/pages/lan/Session'
import '@/pages/pickup/comedy.css'
import '@/pages/lan/lan.css'

export default function LanPage(){
  const {seriousMode}=useProfile()
  const {setCurrentPage}=useNavigation()
  const query=new URLSearchParams(location.search)
  const value=query.get('kind')??(seriousMode?'family':'rehearsal')
  const id=query.get('session')
  const [{token,attempt},update]=useState(()=>({token:location.hash.slice(1),attempt:0}))
  useEffect(()=>{
    const sync=()=>{if(location.hash)update(prev=>({token:location.hash.slice(1),attempt:prev.attempt+1}))}
    window.addEventListener('hashchange',sync)
    return ()=>window.removeEventListener('hashchange',sync)
  },[])
  if(!isKind(value)||seriousMode && value!=='family'||id!==null && !/^[a-f0-9-]{36}$/.test(id))
    return <main className="world"><Header title="此内容暂不可用"/><button className="light" onClick={()=>setCurrentPage('home')}>返回首页</button></main>
  return <main className="world comedy lan">
    {id?<Invitation key={id+attempt} kind={value} id={id} token={token} quiet={seriousMode}/>:<Lobby initial={value} quiet={seriousMode}/>}
  </main>
}

function Invitation({kind,id,token,quiet}:{kind:Kind;id:string;token:string;quiet:boolean}){
  const [join,start]=useState(!token)
  useEffect(()=>{if(token)note('invite')},[token])
  if(join)return <Session kind={kind} id={id} token={token} quiet={quiet}/>
  return <><Header title="受邀参加"/>
    <section className="sheet"><h2>{kind==='family'?'家庭追思邀请':'虚构娱乐邀请'}</h2>
      {isProgram(kind)&&<StageArt kind={kind}/>}
      <strong>{labelsByKind[kind]} · 受邀设备</strong>
      <p>本次为局域网联调，业务资料为示例。单次邀请限本人使用，加入后绑定此浏览器。场次最晚保留到开场后 24 小时。</p>
      {kind==='rehearsal'&&<p>纸替身专场可围观、接角色、提议换车或改预设台词。本人拍板，不涉及现实委托。好友排演局可认领岗位、提交提案，谢幕后投票。</p>}
      {kind!=='family'&&kind!=='rehearsal'&&<p>前 90 秒和朋友轮流接三句梗，用道具、投稿，再一起投票。获准的投稿可能由司仪选读。</p>}
      {kind==='family' && <p>可能包含实时画面与声音。观看无需相机、麦克风，默认静音。</p>}
      <button className="solid" onClick={()=>start(true)}>接受邀请并加入</button>
    </section></>
}

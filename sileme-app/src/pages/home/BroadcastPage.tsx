import { useEffect,useState } from 'react'
import { BroadcastArt } from '@/pages/home/BroadcastArt'
import { useNavigation,useProfile } from '@/contexts'
import { useListField } from '@/contexts/navigation'
import { Header } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { useCare, pilot } from '@/services/care'
import { dateKey } from '@/services/local'
import { airdate,airKey,cast,validClip,interruption,remember,replay,chosen,echo,opt,blockClip } from '@/services/radio'
import { lead, outcome, revived, series } from '@/lib/radio'
import { forks } from '@/mock/serials'
import { PlayPrint } from '@/pages/home/PlayPrint'
import '@/pages/home/serials.css'

export default function BroadcastPage(){
  const c=useCare()
  const {item='',replaceItem,openItem,goBack}=useNavigation()
  const {showNews,showRadio,setShowRadio,setShowNews,today,seriousMode}=useProfile()
  const [played,play]=useListField<string>('played','')
  const [opened]=useState(today)
  const [error,fail]=useState('')
  const [,refresh]=useState(0)
  const encore=item.startsWith('encore/')
  const items=airdate(today)
  const clip=encore?replay(item.slice(7)):item?validClip(today,item):opened===today?items[0]:undefined
  const [closed,close]=useState(false)
  const loading=pilot&&!c.v&&!c.lost
  const blocked=interruption(c)||c.v?.storyHold||seriousMode||!showNews||(!encore&&!showRadio)||!clip
  useEffect(()=>{if(blocked&&!loading)close(true)},[blocked,loading])
  useEffect(()=>{
    const update=()=>refresh(n=>n+1)
    window.addEventListener('storage',update)
    return ()=>window.removeEventListener('storage',update)
  },[])
  if(closed||blocked||!clip)return <main className="world">
    <Header title="今日消息"/>
    <p role="status">{loading?'正在核对状态…':'此条消息已过期或暂停，请返回首页。'}</p>
    <button className="light" onClick={goBack}>{encore?'返回':'返回首页'}</button>
  </main>
  const [id,prop,head,body]=clip
  const key=encore?item:airKey(today,id)
  const i=items.findIndex(x=>x[0]===id)
  const {art,name}=cast[prop]
  // History restores only the visible result. Tomorrow only reads the explicit opt-in.
  const second=played===key+'/alternate'
  const done=second||played===key
  const main=!encore&&lead(today)===id
  const fork=forks[id]
  const kept=main&&fork?chosen(today,id):undefined
  const [action,result]=outcome(clip,second)
  const reply=main&&echo(today,id)
  function act(other:boolean){
    if(!encore&&!validClip(dateKey(),key))return goBack()
    fail('')
    play(other?key+'/alternate':key)
  }
  return <main className="world air">
    <Header title="地府广播"><Mark kind="fiction"/></Header>
    <div className="between"><strong>{main?series(today):name}</strong><small>{encore?'点播 · 可反复听':(main&&!revived(today)?'今日主打':'返场')+' '+(i+1)+' / '+items.length}</small></div>
    <article className="paper print-game" key={key+done+second} aria-live="polite">
      <BroadcastArt id={id} done={done} art={art} second={second}/>
      <small className="air-disclaimer">虚构娱乐 · 无实物 · 无真实优惠{id==='oven'?' · 拼团为剧本演示':''}</small>
      <h2>{head}</h2>
      {reply&&<p className="yesterday">昨日回音 · {reply}</p>}
      <p>{body}</p>
      {done&&<div className="receipt"><b>{action}</b><p>{result}</p></div>}
    </article>
    {done?<>
      {fork&&<button className="light" onClick={()=>act(!second)}>换个结局 · {outcome(clip,!second)[0]}</button>}
      {main&&fork&&<div className="keep-line">
        <button aria-pressed={kept===second} onClick={()=>{
          fail(opt(today,id,kept===second?undefined:second)?'':'未能保存，请检查日期和浏览器存储。')
          refresh(n=>n+1)
        }}>{kept===second?'已记住 · 取消明日回音':kept===undefined?'记住这个选择，明天听回音':'改用这个结局接明天'}</button>
        <small>只在本浏览器记到明天结束，分享不会带上前情。</small>
      </div>}
      <PlayPrint name={'地府广播 · '+name} result={head+' '+result}/>
      {id==='oven'&&<button className="light" onClick={()=>openItem('recycle','report')}>再送走一份周报</button>}
    </>:<>
      <button className="solid" onClick={()=>act(false)}>{clip[4]}</button>
      {fork&&<button className="light" onClick={()=>act(true)}>{fork.second[0]}</button>}
    </>}
    {!encore&&items.length>1&&<button className={done?'solid':'light'} onClick={()=>{
      const next=items[(i+1)%items.length][0]
      remember(today,next)
      play('');fail('')
      replaceItem(airKey(today,next))
      window.scrollTo(0,0)
    }}>下一条广播</button>}
    {encore&&<button className="solid" onClick={goBack}>结束点播</button>}
    {!encore&&<button className="radio-off" onClick={()=>openItem('stubs','radio')}>广播收藏与四周点播</button>}
    {error&&<p role="alert">{error}</p>}
    <div className="air-actions">
      <button onClick={()=>{
        if(!confirm('隐藏这条广播？可在模式与隐私里恢复。'))return
        if(blockClip(id))goBack()
        else fail('无法保存屏蔽设置。')
      }}>屏蔽这条</button>
      <button onClick={()=>{setShowNews(false);goBack()}}>关闭娱乐消息</button>
      {showRadio&&<button onClick={()=>{setShowRadio(false);goBack()}}>关闭首页广播</button>}
    </div>
    <small>可在「我的 → 模式与隐私」重新开启。</small>
  </main>
}

import {useCallback,useEffect,useRef,useState} from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { CopyText } from '@/components/World'
import { checks, type PairAction, type PairView } from '@/lib/checkup'
import { uuid } from '@/lib/rehearsal'
import { desk } from '@/services/pilot'
import { checkPair } from '@/services/checkup'
import { useProfile } from '@/contexts'

const statuses=['未测','通过','有问题']
export default function Pair(){
  const {seriousMode}=useProfile()
  const [view,show]=useState<PairView>()
  const [urls,list]=useState<string[]>([])
  const [network,pick]=useState(0)
  const [key,issue]=useState('')
  const [guest,accept]=useState(()=>location.hash.match(/^#pair-([a-f0-9-]{36})$/)?.[1]??'')
  const [error,fail]=useState('')
  const [networkError,lost]=useState(false)
  const [busy,wait]=useState(false)
  const [notice,say]=useState('')
  const version=useRef(0)
  const pending=useRef(false)
  const reading=useRef(false)
  const connected=!!view?.peer
  const load=useCallback(async (data:PairAction={op:'read'})=>{
    const write=data.op!=='read'
    if(pending.current||!write&&reading.current)return
    if(!write)reading.current=true
    if(write){pending.current=true;fail('');wait(true)}
    const id=++version.current
    try{
      const info=!urls.length?await desk(true):undefined
      if(id!==version.current)return
      const {state}=await checkPair(data)
      if(id!==version.current)return
      if(info)list(info.urls)
      lost(false)
      if(data.op==='open'){issue(data.token);say('')}
      if(data.op==='join'){
        history.replaceState(history.state,'',location.pathname+location.search)
        accept('');say('')
      }
      if(!state||state.peer)issue('')
      if(!state&&view?.id)say('配对已结束，共享结果已清除。')
      show(state)
      if(state?.peer&&state.peer.sent>state.mine.seen){
        await checkPair({op:'seen',id:state.id,value:state.peer.sent})
      }
    }catch(e){
      if(id!==version.current)return
      if(write)fail(e instanceof Error?e.message:'操作未确认，请核对后重试')
      else lost(true)
    }finally{
      if(write){pending.current=false;wait(false)}
      else reading.current=false
    }
  },[urls.length,view?.id])
  useEffect(()=>{
    const sync=()=>{if(!document.hidden)void load()}
    reading.current=false
    sync()
    const timer=window.setInterval(sync,view?.id?1250:4500)
    document.addEventListener('visibilitychange',sync)
    window.addEventListener('online',sync)
    return ()=>{version.current++;clearInterval(timer);window.removeEventListener('online',sync);document.removeEventListener('visibilitychange',sync)}
  },[load,view?.id])
  const url=key&&urls[network]?urls[network]+'/?page=checkup#pair-'+key:''
  return <section className="sheet pair-check">
    <h2>两台设备一起测</h2>
    <p>配对后双方能看到信号次数和手动勾选的结果。仅在局域网主机内存保留 30 分钟，不开通家庭或主持权限。</p>
    {networkError&&<p role="alert">连接中断，显示上次记录。恢复后自动核对。</p>}
    {error&&<p role="alert">{error}</p>}
    <p role="status">{notice}</p>
    <fieldset disabled={busy}>
      {!view&&(guest?<button className="solid" onClick={()=>void load({op:'join',token:guest})}>同意配对并共享检查结果</button>:
        <button className="solid" onClick={()=>void load({op:'open',token:uuid()})}>生成一次性配对码</button>)}
      {view&&<>
        <small>{view.owner?'设备 A · 发起方':'设备 B · 加入方'} · {new Date(view.until).toLocaleTimeString('zh-CN')} 自动结束</small>
        {!connected&&<>
          {urls.length>1&&<label>选手机所在网段<select value={network} onChange={e=>pick(+e.target.value)}>{urls.map((u,i)=><option key={u} value={i}>{u}</option>)}</select></label>}
          {url?<><QRCodeSVG className="probe-qr" value={url} size={202}/>
            <small>手机需与电脑同网，打开前核对联调证书指纹。仅交给本次测试伙伴。</small><CopyText text={url}/></>:
            <p>未检测到可用的配对码。请确认网段后结束配对并重新发码。</p>}
        </>}
        {view.peer&&<>
          <div className="signal" role="status"><b>已配对 · 收到对方 {view.peer.sent} 次信号</b>
            <small>已发 {view.mine.sent} 次 · 对方已接收 {view.peer.seen} 次</small></div>
          <button className="solid" disabled={networkError} onClick={()=>void load({op:'pulse',id:view.id,value:view.mine.sent+1})}>发送测试信号</button>
          <p>每项做完再标记。回到本页可继续核对，任一方都能结束配对。</p>
          {checks.map(([name,how],i)=>seriousMode&&i>=7?null:<details key={name}><summary>{name} · 我{statuses[view.mine.marks[i]]}</summary>
            <p>{how}</p><small>对方 · {statuses[view.peer!.marks[i]]}</small>
            <div className="probe-picks">{statuses.map((s,value)=><button key={s} aria-pressed={view.mine.marks[i]===value}
              onClick={()=>void load({op:'mark',id:view.id,index:i,value})}>{s}</button>)}</div></details>)}
          <a className="entry" download="双端走查.json" href={'data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify({
            source:'双端手动标记',items:checks.slice(0,seriousMode?7:checks.length).map(([title],i)=>({
              title,mine:statuses[view.mine.marks[i]],peer:statuses[view.peer!.marks[i]]
            }))
          },null,2))}>下载双方检查表</a>
        </>}
        <button className="light" onClick={()=>void load({op:'end',id:view.id})}>结束配对并清除结果</button>
      </>}
    </fieldset>
  </section>
}

import { useEffect, useState } from 'react'
import { Wifi, Smartphone, Activity, Check, AlertCircle } from 'lucide-react'
import { Header,LinkRow } from '@/components/World'
import { pilot, sectionUrl } from '@/services/care'
import { latency, probeStorage } from '@/services/checkup'
import Pair from '@/pages/checkup/Pair'
import Walk from '@/pages/checkup/Walk'
import '@/pages/checkup/checkup.css'

function viewport(){
  return [Math.round(window.visualViewport?.width??innerWidth),Math.round(window.visualViewport?.height??innerHeight)].join(' × ')
}
function Device(){
  const [size,resize]=useState(viewport)
  const [online,connect]=useState(navigator.onLine)
  const [storage,set]=useState(()=>[probeStorage(true),probeStorage()])
  const [result,record]=useState<{median:number;peak:number}>()
  const [error,fail]=useState('')
  const [busy,wait]=useState(false)
  const [message,write]=useState('')
  useEffect(()=>{
    const change=()=>resize(viewport())
    const on=()=>connect(true)
    const off=()=>{connect(false);record(undefined);fail('已断网，恢复后请重新测量。')}
    window.addEventListener('resize',change)
    window.visualViewport?.addEventListener('resize',change)
    window.addEventListener('offline',off)
    window.addEventListener('online',on)
    return ()=>{
      window.removeEventListener('resize',change)
      window.visualViewport?.removeEventListener('resize',change)
      window.removeEventListener('offline',off)
      window.removeEventListener('online',on)
    }
  },[])
  async function run(){
    set([probeStorage(true),probeStorage()])
    record(undefined);fail('');wait(true)
    try{record(await latency())}
    catch(e){fail(e instanceof Error?e.message:'请核对证书和局域网连接')}
    finally{wait(false)}
  }
  const capabilities=[
    ['保存记录',storage[0]&&storage[1],'允许浏览器保存站点数据'],
    ['房间连接接口','WebSocket' in window,'请改用系统浏览器'],
    ['音视频接口',isSecureContext&&!!navigator.mediaDevices?.getUserMedia&&'AudioWorkletNode' in window,'可参加图文场'],
  ] as const
  return <>
    <section className="probe-panel">
      <div className="between"><b><Activity size={19}/>{pilot?'局域网 · 受邀试点':'本机示例'}</b><span>{online?'网络可用':'设备离线'}</span></div>
      <div className="probe-facts" aria-live="polite"><div><strong>{size}</strong><small>可见区域 · 像素</small></div>
        <div><strong>{result?result.median+' ms':'—'}</strong><small>请求往返中位数</small></div></div>
      {pilot?<button className="solid" disabled={busy} onClick={()=>void run()}><Wifi size={18}/>{busy?'正在测量…':'检查局域网连接'}</button>:
        <a className="entry" href={sectionUrl('checkup')}>从服务电脑打开局域网自检</a>}
      <small role="status">{result?'身份一致，5 次请求最慢 '+result.peak+' ms。仅代表本次网络。':error||'只检测浏览器和连接，不访问相机、麦克风或定位。'}</small>
    </section>
    <section className="sheet probe-local">
      <h2>本机能力</h2>
      {capabilities.map(([name,ok,tip])=><div key={name} className="between">
        <b>{ok?<Check size={18}/>:<AlertCircle size={18}/>}{name}</b><small>{ok?'可用':tip}</small></div>)}
      <small>接口可用不代表已获权限。音视频权限在主持端自检时单独确认。</small>
      <details><summary>键盘、旋转与读屏</summary>
        <p>转为横屏，放大文字，用读屏找到输入框。键盘弹出时检查按钮能否触达。</p>
        <form className="chat" onSubmit={e=>{e.preventDefault();write('本机输入完成，文字已清空。');e.currentTarget.reset()}}>
          <input aria-label="测试输入" required maxLength={12} placeholder="输入任意测试字"/><button>本机确认</button>
        </form><small role="status">{message}</small>
      </details>
    </section>
  </>
}
export default function CheckupPage(){
  const [section,select]=useState(location.hash.startsWith('#pair-')?1:0)
  return <main className="world checkup">
    <Header title="设备与网络自检"><Smartphone size={22}/></Header>
    <div className="rows"><LinkRow icon={Smartphone} title="设备管理" page="device" desc="连接演示与提醒设置"/></div>
    <div className="probe-picks" aria-label="自检项目" role="group">{['本机检查','双端配对','体验走查'].map((label,i)=>
      <button key={label} aria-pressed={i===section} onClick={()=>select(i)}>{label}</button>)}</div>
    <div hidden={section!==0}><Device/></div>
    {section===1&&(pilot?<Pair/>:<section className="sheet"><h2>需要局域网服务</h2><p>在服务电脑打开自检，给另一台设备生成一次性配对码。</p><a className="entry" href={sectionUrl('checkup')}>打开联调站</a></section>)}
    {section===2&&<Walk/>}
  </main>
}

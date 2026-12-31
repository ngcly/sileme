import { useEffect, useRef, useState } from 'react'
import { note } from '@/services/walk'
import { Maximize, Minimize, Video } from 'lucide-react'
import type { Send } from '@/services/pilot'
import { tributes, type View } from '@/lib/pilot'
import { broadcast, preview, watch, type Quality, type Capture } from '@/services/lanMedia'

type Props={v:View;send:Send;connected:boolean}
const streaming=(v:View)=>v.state==='running' && v.media!=='text'
export default function FamilyLive(props:Props){
  const {v,send,connected}=props
  const host=v.me===v.owner
  const mine=v.people.find(p=>p.id===v.me)!
  return <>
    <small>实时音视频仅经局域网传输。请征得参与者同意，服务不录制。</small>
    {host?<Presenter {...props}/>:<Audience v={v}/>}
    <div className="reactions">{tributes.map((a,index)=>
      <button key={a} className="light" disabled={!connected||mine.muted||!v.interactive||v.state!=='running'}
        onClick={()=>void send({op:'gesture',index})}>{a} · {v.counts[index]}</button>)}</div>
  </>
}

function Presenter({v,send,connected}:Props){
  const [cam,set]=useState<Capture>()
  const [rear,flip]=useState(false)
  const [ready,can]=useState(false)
  const [busy,wait]=useState(false)
  const [error,fail]=useState('')
  const [epoch,publish]=useState<number>()
  const [level,meter]=useState(0)
  const video=useRef<HTMLVideoElement>(null)
  const current=useRef<Capture>()
  const generation=useRef(0)
  function release(){
    generation.current++
    current.current?.stop()
    current.current=undefined
    set(undefined);can(false);publish(undefined);meter(0)
  }
  useEffect(()=>{
    const invalidate=()=>{generation.current++;current.current?.stop()}
    const hide=()=>{
      if(current.current)fail('切换到后台已关闭采集，请重新自检并确认开播。')
      release();wait(false)
    }
    const change=()=>{if(document.hidden)hide()}
    window.addEventListener('pagehide',hide)
    document.addEventListener('visibilitychange',change)
    return ()=>{document.removeEventListener('visibilitychange',change);window.removeEventListener('pagehide',hide);invalidate()}
  },[])
  async function prepare(back:boolean){
    release();wait(true);fail('')
    const turn=generation.current
    try{
      const opened=await preview(back)
      if(turn!==generation.current){opened.stop();return}
      current.current=opened;set(opened);flip(back)
      for(const track of opened.stream.getTracks())track.onended=()=>{
        if(current.current===opened){release();fail('采集已中断，请重新检查设备。')}
      }
    }catch(e){if(turn===generation.current)fail((e as Error).message)}
    finally{if(turn===generation.current)wait(false)}
  }
  useEffect(()=>{
    const el=video.current
    if(!el||!cam)return
    el.srcObject=cam.stream
    void el.play().then(()=>{if(current.current===cam)can(true)}).catch(()=>{
      if(current.current===cam)fail('预览未播放，请点画面重试。')
    })
    const analyser=cam.audio.createAnalyser()
    cam.audio.createMediaStreamSource(cam.stream).connect(analyser)
    const data=new Uint8Array(analyser.frequencyBinCount)
    const timer=setInterval(()=>{analyser.getByteFrequencyData(data);meter(Math.max(...data))},250)
    return ()=>{clearInterval(timer);analyser.disconnect();el.srcObject=null}
  },[cam])
  useEffect(()=>{
    if(!cam)return
    for(const t of cam.stream.getTracks())t.enabled=v.state!=='paused' && (t.kind==='video'||v.mic)
  },[cam,v.state,v.mic])
  const live=streaming(v), textOnly=v.media==='text'
  useEffect(()=>{
    if(cam && epoch && textOnly && v.epoch>=epoch){release();return}
    if(!cam||!video.current||!live||epoch!==v.epoch)return
    return broadcast(v.id,epoch,cam,video.current,()=>{publish(undefined);fail('推流已停止，恢复现场前请重新确认。')})
  },[cam,epoch,v.epoch,v.id,live,textOnly])
  const paused=v.state==='paused'
  const sending=live && cam && epoch===v.epoch
  const onAir=sending && v.media==='live'
  const mayStart=connected && v.serverTime>=v.start
  return <>
    <div className="screen">
      <video ref={video} autoPlay muted playsInline onClick={()=>void video.current?.play().catch(()=>fail('请重新自检'))} onPlaying={()=>can(true)}/>
      {(!cam||paused) && <img alt="家中客厅" src="/world/summer.jpg"/>}
      <span className={'flag '+(onAir?'air':'')}>{paused?'已暂停':onAir?'正在直播':sending?'等待画面确认':cam?'仅本机预览':v.media==='text'?'图文进行中':'尚未推流'}</span>
    </div>
    {error && <p role="alert" className="receipt">{error}</p>}
    {!cam && !paused && <button className="solid" disabled={busy} onClick={()=>void prepare(rear)}><Video size={18}/>{busy?'正在检查…':'相机和麦克风自检'}</button>}
    {cam && <>
      <div className="between"><small>相机{ready?'就绪':'准备中'} · {v.mic?'麦克风输入':'麦克风已静音'}</small><meter min="0" max="255" value={level}/></div>
      <div className="mod">
        <button disabled={!connected} onClick={()=>void send({op:'mic'})}>{v.mic?'静音':'开启麦克风'}</button>
        <button disabled={paused} onClick={()=>void prepare(!rear)}>切换镜头</button>
        <button onClick={release}>关闭采集</button>
      </div>
      {!sending && !paused && <button className="solid" disabled={!ready||!mayStart} onClick={async()=>{
        if(await send({op:'publish'}))publish(v.epoch+1)
      }}>确认开播</button>}
    </>}
    {paused && <small>恢复现场后请再次确认开播。</small>}
    {!paused && v.media!=='text' && <button className="light" disabled={!mayStart||busy} onClick={async()=>{
      if(await send({op:'text'})){release();fail('')}
    }}>改开图文场</button>}
  </>
}

function Audience({v}:{v:View}){
  const [quality,select]=useState<Quality>('normal')
  const [sound,set]=useState(false)
  const [seen,show]=useState(false)
  const [full,expand]=useState(false)
  const [visible,foreground]=useState(!document.hidden)
  const [automatic,adapt]=useState(true)
  const [fallback,explain]=useState(false)
  const [generation,reopen]=useState(0)
  const [hide,toggle]=useState(false)
  const [mutedMotion,reduce]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [error,fail]=useState('')
  const audio=useRef<AudioContext>()
  const canvas=useRef<HTMLCanvasElement>(null)
  const last=useRef(0)
  const live=streaming(v)&&visible
  const canSwitch=automatic&&quality==='normal'&&v.media==='live'
  useEffect(()=>{
    const change=()=>{foreground(!document.hidden);if(document.hidden){expand(false);silence()}}
    const escape=(e:KeyboardEvent)=>{if(e.key==='Escape')expand(false)}
    document.addEventListener('visibilitychange',change)
    document.addEventListener('keydown',escape)
    return ()=>{document.removeEventListener('visibilitychange',change);document.removeEventListener('keydown',escape)}
  },[])
  useEffect(()=>{
    if(!canSwitch||!live)return
    const started=Date.now()
    const id=setInterval(()=>{
      if(Date.now()-Math.max(started,last.current)>3800){select('low');explain(true)}
    },400)
    return ()=>clearInterval(id)
  },[canSwitch,live])
  function silence(){
    void audio.current?.close()
    audio.current=undefined;set(false)
  }
  async function listen(){
    if(document.hidden||audio.current)return
    let ctx:AudioContext|undefined
    try{
      ctx=new AudioContext()
      audio.current=ctx
      await ctx.resume()
      if(audio.current===ctx&&!document.hidden)set(true)
    }catch{
      if(audio.current===ctx){silence();fail('声音无法播放，请检查系统设置。')}
    }
  }
  useEffect(()=>{
    if(!live||!canvas.current){show(false);silence();return}
    last.current=0;show(false)
    const stop=watch(v.id,v.epoch,quality,canvas.current,()=>audio.current,
      ()=>{last.current=Date.now();show(true)},()=>show(false))
    const timer=setInterval(()=>{if(Date.now()-last.current>3500)show(false)},500)
    const exit=()=>{stop();silence();show(false)}
    window.addEventListener('pagehide',exit)
    return ()=>{clearInterval(timer);stop();window.removeEventListener('pagehide',exit)}
  },[live,v.id,v.epoch,quality,generation])
  useEffect(()=>()=>{void audio.current?.close()},[])
  const air=live && v.media==='live' && (seen||quality==='audio'&&!v.mic)
  useEffect(()=>{if(air&&seen)note('live')},[air,seen])
  const caption=[...v.messages].reverse().find(m=>!m.pending)
  return <>
    <div className={'screen'+(full?' expand':'')}>
      <canvas ref={canvas} aria-label="家庭追思实时画面"/>
      {(!air||quality==='audio') && <img alt="家中客厅" src="/world/summer.jpg"/>}
      <span className={'flag '+(air?'air':'')}>{air?(v.mic?'正在直播':'正在直播 · 主持静音'):v.state==='paused'?'已暂停':v.media==='text'?'图文场':live?'正在恢复画面':'等待主持人开场'}</span>
      <button aria-label={full?'退出全屏':'全屏'} onClick={()=>expand(!full)}>{full?<Minimize/>:<Maximize/>}</button>
      {v.floating && caption && !hide && !mutedMotion && <span className="caption">{caption.text}</span>}
    </div>
    {live && <>
      {fallback&&<p role="status">画面延迟，已切换省流。可随时切回标准。</p>}
      {!air&&<button className="light" onClick={()=>reopen(n=>n+1)}>重新连接音视频</button>}
      <button className="solid" onClick={()=>sound?silence():void listen()}>{sound?'关闭声音':'打开声音'}</button>
      <div className="opt">{(['normal','low','audio'] as const).map((q,i)=><button key={q} aria-pressed={quality===q} onClick={()=>{
        adapt(false);explain(false);select(q);if(q==='audio'&&!sound)void listen()
      }}>{['标准','省流','只听声音'][i]}</button>)}</div>
    </>}
    {error && <small>{error}</small>}
    {v.floating && <label><input type="checkbox" checked={hide} onChange={()=>toggle(!hide)}/>隐藏画面留言</label>}
    <label><input type="checkbox" checked={mutedMotion} onChange={()=>reduce(!mutedMotion)}/>减少动效，留言只在板上显示</label>
  </>
}

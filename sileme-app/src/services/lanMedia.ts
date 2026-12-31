import { socket } from '@/services/pilot'

export type Quality='normal'|'low'|'audio'
export interface Capture {
  stream:MediaStream
  audio:AudioContext
  node:AudioWorkletNode
  stop:()=>void
}
export async function preview(rear:boolean):Promise<Capture>{
  if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia)throw Error('浏览器未授予安全页面能力。请使用本机控制台或受信任的 HTTPS 地址。')
  const audio=new AudioContext()
  let stream:MediaStream|undefined
  const stop=()=>{
    stream?.getTracks().forEach(track=>track.stop())
    void audio.close().catch(()=>{})
  }
  try{
    await audio.resume()
    stream=await navigator.mediaDevices.getUserMedia({
      video:{width:{ideal:640},height:{ideal:360},facingMode:{ideal:rear?'environment':'user'}},
      audio:{echoCancellation:true,noiseSuppression:true,channelCount:1},
    })
    await audio.audioWorklet.addModule('/lan-audio.js')
    const node=new AudioWorkletNode(audio,'speech-input')
    audio.createMediaStreamSource(stream).connect(node)
    node.connect(audio.destination)
    return {stream,audio,node,stop}
  }catch{
    stop()
    throw Error('相机或麦克风不可用。请检查权限、设备占用与证书，也可改开图文场。')
  }
}

export function broadcast(id:string,epoch:number,capture:Capture,video:HTMLVideoElement,failed:()=>void){
  const canvas=document.createElement('canvas')
  const ctx=canvas.getContext('2d')!
  let active=true,tick=0,busy=false
  const clean=mediaSocket(id,epoch,(ws)=>{
    const ready=()=>active && ws.readyState===WebSocket.OPEN && ws.bufferedAmount<196608
    // Never queue microphone samples from the private preview for a future publisher.
    capture.node.port.postMessage(epoch)
    capture.node.port.onmessage=event=>{
      if(event.data.epoch===epoch && ready() && capture.stream.getAudioTracks()[0]?.enabled)ws.send(event.data.packet)
    }
    const interval=setInterval(()=>{
      if(!ready()||busy||video.readyState<2||!video.videoWidth||!capture.stream.getVideoTracks()[0]?.enabled)return
      const packet=(small:boolean)=>{
        const ratio=Math.min(1,(small?320:640)/Math.max(video.videoWidth,video.videoHeight))
        canvas.width=Math.round(video.videoWidth*ratio);canvas.height=Math.round(video.videoHeight*ratio)
        ctx.drawImage(video,0,0,canvas.width,canvas.height)
        canvas.toBlob(blob=>{
          if(blob && blob.size<100000 && ready())ws.send(new Blob([new Uint8Array([small?3:2]),blob]))
          if(!small)busy=false
        },'image/jpeg',small?0.52:0.68)
      }
      busy=true
      packet(false)
      if(++tick%2===0)packet(true)
    },100)
    return ()=>{clearInterval(interval);capture.node.port.postMessage(0);capture.node.port.onmessage=null;busy=false}
  },failed)
  return ()=>{active=false;clean()}
}

function mediaSocket(id:string,epoch:number,attach:(ws:WebSocket)=>()=>void,failed:()=>void){
  let active=true,ws:WebSocket,timer=0,dispose:(()=>void)|undefined
  function connect(){
    ws=socket('media','family',id,epoch)
    ws.binaryType='arraybuffer'
    ws.onopen=()=>{if(active)dispose=attach(ws)}
    ws.onclose=event=>{
      dispose?.();dispose=undefined
      if(!active)return
      if([4001,4002,4003].includes(event.code)){failed();return}
      timer=window.setTimeout(connect,1000)
    }
  }
  connect()
  return ()=>{active=false;clearTimeout(timer);dispose?.();dispose=undefined;ws.close()}
}
export function watch(id:string,epoch:number,quality:Quality,canvas:HTMLCanvasElement,speaker:()=>AudioContext|undefined,seen:()=>void,fail:()=>void){
  let next=0
  return mediaSocket(id,epoch,ws=>{
    let active=true,decoding=false
    const ctx=canvas.getContext('2d')!
    const image=new Image()
    let url=''
    const release=()=>{URL.revokeObjectURL(url);decoding=false}
    image.onload=()=>{
      if(active){
        canvas.width=image.naturalWidth;canvas.height=image.naturalHeight
        ctx.drawImage(image,0,0);seen()
      }
      release()
    }
    image.onerror=release
    ws.send(quality)
    ws.onmessage=e=>{
      if(!active||!(e.data instanceof ArrayBuffer))return
      const type=new Uint8Array(e.data)[0]
      if(type===1){
        if(quality==='audio')seen()
        const audio=speaker()
        if(!audio||audio.state!=='running')return
        const samples=new Int16Array(e.data.slice(1))
        const buffer=audio.createBuffer(1,samples.length,16000)
        const channel=buffer.getChannelData(0)
        for(let i=0;i<samples.length;i++)channel[i]=samples[i]/32768
        const src=audio.createBufferSource()
        src.buffer=buffer;src.connect(audio.destination)
        if(next<audio.currentTime||next-audio.currentTime>.35)next=audio.currentTime+.07
        src.start(next);next+=buffer.duration
      }else if(!decoding && quality!=='audio'){
        decoding=true;url=URL.createObjectURL(new Blob([e.data.slice(1)],{type:'image/jpeg'}));image.src=url
      }
    }
    return ()=>{active=false;if(url)release();ctx.clearRect(0,0,canvas.width,canvas.height)}
  },fail)
}

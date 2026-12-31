import { WebSocket,WebSocketServer } from 'ws'
import { type Store } from '@/lan/store'
import { inspect,member,touch,type Room,type User } from '@/lan/model'
import type { IncomingMessage, Server } from 'node:http'
import type { Server as SecureServer } from 'node:https'
import type { Socket } from 'node:net'

type Link = {ws:WebSocket;user:string;id:string;epoch:number;media:boolean;last:number;quality:string;start:number;size:number}
type Source = {ws:WebSocket;frame:number;opened:number}
export function relay(store:Store,allowed:(req:IncomingMessage)=>boolean,timeout:number){
  const sockets=new WebSocketServer({noServer:true,maxPayload:102400,perMessageDeflate:false})
  const links=new Set<Link>()
  const sources=new Map<string,Source>()
  const totals={bytes:0,peak:0,minutes:0}
  function online(id:string){
    return new Set([...links].filter(x=>x.id===id && !x.media && x.ws.readyState===WebSocket.OPEN).map(x=>x.user))
  }
  function valid(u:User|undefined,r:Room|undefined,now:number){
    return r && u && u.expires>now && r.ends>now && member(r,u.id) && r.state!=='closed'
  }
  function streaming(r:Room,now:number){
    const src=sources.get(r.id)
    if(r.media!=='connecting'||r.state!=='running')return r.media
    if(src && src.frame && now-src.frame<3500)return 'live'
    return now-(src?.opened??r.began)>4500?'recovering':'connecting'
  }
  const published=new Map<string,string>()
  const waiting=new Map<string,ReturnType<typeof setTimeout>>()
  function changed(id:string){
    if(!waiting.has(id))waiting.set(id,setTimeout(()=>refresh(id),45))
  }
  function refresh(only?:string){
    if(only){clearTimeout(waiting.get(only));waiting.delete(only)}
    const now=Date.now()
    const present=new Map(store.data.rooms.filter(r=>!only||only===r.id).map(r=>[r.id,online(r.id)]))
    for(const l of links){
      if(only&&only!==l.id)continue
      const r=store.data.rooms.find(x=>x.id===l.id), u=store.data.users.find(x=>x.id===l.user)
      if(!r||!u||!valid(u,r,now)){
        l.ws.close(4003,'access ended')
        continue
      }
      if(l.media){
        if(l.epoch!==r.epoch || r.state!=='running'||r.media!=='connecting')l.ws.close(4001,'media expired')
      }else if(l.ws.readyState===WebSocket.OPEN){
        const media=streaming(r,now)
        published.set(r.id,media)
        if(l.ws.bufferedAmount>512000)l.ws.terminate()
        else l.ws.send(JSON.stringify(inspect(r,u,present.get(r.id)!,now,media)))
      }
    }
  }
  // No file sink. Only the current publisher can send JPEG and PCM packets for this epoch.
  function forward(l:Link,raw:Buffer){
    const now=Date.now(),r=store.data.rooms.find(x=>x.id===l.id)
    const src=sources.get(l.id)
    if(!r || src?.ws!==l.ws || r.owner!==l.user || l.epoch!==r.epoch || r.state!=='running' || r.ends<=now || r.media!=='connecting')return
    const type=raw[0]
    if(now-l.start>=1000){l.start=now;l.size=0}
    l.size+=raw.length
    if(l.size>1700000)return
    if(type===1){
      if(!r.mic||raw.length<3||raw.length>6401||raw.length%2!==1)return
    }else if((type===2||type===3) && raw[1]===255 && raw[2]===216){
      if(type===2)src.frame=now
    }else return
    if(streaming(r,now)!==published.get(r.id))refresh(r.id)
    for(const to of links){
      if(!to.media||to.id!==r.id||to.epoch!==r.epoch||to.user===l.user||!member(r,to.user)
        ||to.ws.readyState!==WebSocket.OPEN||to.ws.bufferedAmount>262144)continue
      if(type!==1 && to.quality!==(type===2?'normal':'low'))continue
      to.ws.send(raw,{binary:true})
      totals.bytes+=raw.length
    }
  }
  function connect(ws:WebSocket,u:User,r:Room,media:boolean){
    const now=Date.now()
    const link:Link={ws,user:u.id,id:r.id,epoch:r.epoch,media,last:now,quality:'normal',start:now,size:0}
    if(media && u.id===r.owner){
      const old=sources.get(r.id)
      if(old)old.ws.close(4002,'replaced')
      sources.set(r.id,{ws,opened:now,frame:0})
    }
    links.add(link)
    totals.peak=Math.max(totals.peak,online(r.id).size)
    ws.on('error',()=>ws.terminate())
    ws.on('pong',()=>{link.last=Date.now()})
    ws.on('close',()=>{
      links.delete(link)
      if(sources.get(r.id)?.ws===ws)sources.delete(r.id)
      changed(link.id)
    })
    ws.on('message',(payload,binary)=>{
      if(media && binary && Buffer.isBuffer(payload))forward(link,payload)
      else if(media && !binary && ['normal','low','audio'].includes(String(payload)))link.quality=String(payload)
    })
    changed(link.id)
  }
  function upgrade(req:IncomingMessage,socket:Socket,head:Buffer){
    if(!allowed(req)||!req.url?.startsWith('/')||req.url.startsWith('//')){socket.destroy();return}
    const url=new URL('https://localhost'+req.url)
    const now=Date.now(), u=store.identify('encrypted' in req.socket?req.headers.cookie??'':(req.headers.cookie??'').replace('pilot-local=','__Host-pilot='),now)
    const r=store.data.rooms.find(x=>x.id===url.searchParams.get('id'))
    const media=url.pathname==='/media'
    if(!r||!u||!valid(u,r,now)||links.size>150||url.searchParams.get('kind')!==r.kind
      ||(media?(r.media!=='connecting'||r.state!=='running'||r.epoch!==Number(url.searchParams.get('epoch'))):url.pathname!=='/events')){
      socket.destroy();return
    }
    sockets.handleUpgrade(req,socket,head,ws=>connect(ws,u,r,media))
  }
  let beat=0
  const timer=setInterval(()=>{
    const now=Date.now()
    beat++
    for(const link of links){
      if(now-link.last>8000)link.ws.terminate()
      else if(beat%3===0)link.ws.ping()
    }
    if(store.expire(now,r=>online(r.id).has(r.owner)||!!sources.get(r.id)?.frame && streaming(r,now)==='live',timeout))refresh()
    for(const r of store.data.rooms){
      const current=streaming(r,now)
      if(current==='recovering' && now-(sources.get(r.id)?.frame||r.began)>timeout){
        r.media='text';r.epoch++;touch(r,'fallback');store.save(store.data);refresh()
      }
      if(current==='live')totals.minutes+=1/60
      if(current!==published.get(r.id) && online(r.id).size)refresh(r.id)
    }
    if(beat%3===0){
      for(const id of published.keys())if(!store.data.rooms.some(r=>r.id===id))published.delete(id)
      refresh()
    }
  },1000)
  return {attach:(server:Server|SecureServer)=>server.on('upgrade',upgrade),refresh,changed,online,totals,stop:()=>{
    clearInterval(timer)
    for(const job of waiting.values())clearTimeout(job)
    for(const l of links)l.ws.removeAllListeners('close')
    for(const l of links)l.ws.terminate()
    sockets.close()
  }}
}

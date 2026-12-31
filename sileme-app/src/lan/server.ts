import { heldAction, offers } from '@/lan/deals'
import { createServer as http, type IncomingMessage, type ServerResponse } from 'node:http'
import { createServer as https } from 'node:https'
import { networkInterfaces } from 'node:os'
import { gzipSync } from 'node:zlib'
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join,resolve,extname,sep } from 'node:path'
import { execFileSync } from 'node:child_process'
import { X509Certificate } from 'node:crypto'
import { Store,secret } from '@/lan/store'
import { checkups } from '@/lan/checkup'
import { relay } from '@/lan/relay'
import { dashboard,requireOk } from '@/lan/model'
import { stageLimit } from '@/lan/rooms'
import type { Packet } from '@/lib/pilot'

const base=resolve('dist')
const paths=process.env.PILOT_DIR||'.lan'
process.umask(0o077)
mkdirSync(paths,{recursive:true})
const port=Number(process.env.PILOT_PORT||5443)
const devices=Object.entries(networkInterfaces()).flatMap(([name,items])=>
  /^(en|eth|wl|wi-fi|ethernet|以太网|无线)/i.test(name)?(items??[]).filter(a=>a.family==='IPv4'&&!a.internal &&
  /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(a.address)).map(a=>a.address):[])
const ips=['127.0.0.1',...new Set(process.env.PILOT_LOCAL?[]:devices)]
const urls=ips.map(ip=>'https://'+ip+':'+port)
const desk='http://127.0.0.1:'+(port+1)
const codeFile=join(paths,'admin-code.txt')
if(!existsSync(codeFile))writeFileSync(codeFile,secret().slice(0,24)+'\n',{mode:0o600})
const code=readFileSync(codeFile,'utf8').trim()
if(code.length<20)throw Error('检查管理码文件')
const key=process.env.PILOT_KEY||join(paths,'key.pem')
const crt=process.env.PILOT_CERT||join(paths,'cert.pem')
if(!process.env.PILOT_CERT){
  const old=existsSync(crt)?new X509Certificate(readFileSync(crt)):null
  if(!old||!existsSync(key)||!ips.every(ip=>old.checkIP(ip))||Date.parse(old.validTo)<Date.now()+86400000){
    const config=join(paths,'openssl.cnf')
    writeFileSync(config,'[req]\nprompt=no\ndistinguished_name=dn\nx509_extensions=ext\n[dn]\nCN=Private LAN rehearsal\n[ext]\nbasicConstraints=critical,CA:FALSE\nextendedKeyUsage=serverAuth\nsubjectAltName=DNS:localhost,'+ips.map(ip=>'IP:'+ip).join(',')+'\n')
    execFileSync('openssl',['req','-new','-newkey','rsa:2048','-x509','-nodes','-sha256','-days','30','-config',config,'-out',crt,'-keyout',key],{stdio:'ignore'})
  }
}
const options={key:readFileSync(key),cert:readFileSync(crt)}
const fingerprint=new X509Certificate(options.cert).fingerprint256
writeFileSync(join(paths,'fingerprint.txt'),fingerprint+'\n')
const locked={trade:process.env.PILOT_TRADE_HOLD==='1',guard:process.env.PILOT_GUARD_HOLD==='1',family:process.env.PILOT_FAMILY_HOLD==='1'}
const store=new Store(join(paths,'pilot.sqlite'))
function local(req:IncomingMessage){return req.socket.remoteAddress==='127.0.0.1' && /^127\.0\.0\.1:/.test(req.headers.host??'')}
function origin(req:IncomingMessage){
  const url=('encrypted' in req.socket?'https://':'http://')+req.headers.host
  return url===desk && local(req)||urls.includes(url)?url:''
}
function allowed(req:IncomingMessage){return !!origin(req)&&req.headers.origin===origin(req)}
const assess=checkups()
const live=relay(store,allowed,Number(process.env.PILOT_TIMEOUT||60000))
const buckets=new Map<string,{n:number;until:number}>()
function allow(key:string,max:number,ms:number) {
  let b=buckets.get(key)
  if(!b || b.until<Date.now()){b={n:0,until:Date.now()+ms};buckets.set(key,b)}
  return ++b.n<=max
}
const bundles=new Map<string,Buffer>()
const mimes:Record<string,string>={'.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.html':'text/html; charset=utf-8','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2'}
async function route(req:IncomingMessage,res:ServerResponse){
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Referrer-Policy','no-referrer')
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('Content-Security-Policy',"frame-ancestors 'none'; base-uri 'none'; connect-src 'self' wss: ws:")
  res.setHeader('Permissions-Policy','camera=(self), microphone=(self), geolocation=()')
  function json(status:number,value:unknown){
    res.writeHead(status,{'Content-Type':'application/json'})
    res.end(JSON.stringify(value))
  }
  const url=new URL(req.url??'/','https://localhost')
  if(!origin(req))return json(403,{})
  if(req.method==='GET'){
    const file=resolve(base,'.'+(url.pathname==='/'?'/index.html':url.pathname))
    if(!file.startsWith(base+sep)||!existsSync(file)||!statSync(file).isFile()||file.endsWith('wrangler.json'))return json(404,{})
    res.setHeader('Content-Type',mimes[extname(file)]||'application/octet-stream')
    if(file===join(base,'index.html')){
      res.end(readFileSync(file,'utf8').replace('<head>','<head><meta name="pilot" content="lan">'))
      return
    }
    // Only fingerprinted build assets get immutable caching. Invitations and API replies stay private.
    const asset=/^\/assets\/[\w.-]+-[\w-]{8}\.(js|css)$/.test(url.pathname)
    if(asset){
      res.setHeader('Cache-Control','private, max-age=31536000, immutable')
      res.setHeader('Vary','Accept-Encoding')
      if(/\bgzip\b/.test(String(req.headers['accept-encoding']??''))){
        const data=bundles.get(file)??gzipSync(readFileSync(file))
        if(bundles.size>180)bundles.clear()
        bundles.set(file,data)
        res.setHeader('Content-Encoding','gzip')
        res.end(data)
        return
      }
    }else if(/\.(jpg|png|svg|webp)$/.test(file)){
      const stat=statSync(file)
      const tag='W/"'+stat.size+'-'+stat.mtimeMs+'"'
      res.setHeader('Cache-Control','private, no-cache')
      res.setHeader('ETag',tag)
      if(req.headers['if-none-match']===tag){res.writeHead(304);res.end();return}
    }
    createReadStream(file).on('error',()=>res.destroy()).pipe(res)
    return
  }
  if(req.method!=='POST'||!allowed(req)||!req.headers['content-type']?.startsWith('application/json'))return json(403,{})
  if(!allow(req.socket.remoteAddress||'',250,10000))return json(429,{error:'操作太快，请稍后再试'})
  req.setEncoding('utf8')
  let body=''
  for await(const chunk of req){body+=chunk;if(body.length>118000)return json(413,{})}
  const p=JSON.parse(body)
  const now=Date.now()
  const isLocal=local(req)
  const gates=store.data.holds
  const tradeHold=locked.trade||!!gates?.trade,guardHold=locked.guard||!!gates?.guard,familyHold=locked.family||!!gates?.family
  const cookies=req.headers.cookie??''
  let u=store.identify(isLocal && origin(req)===desk?cookies.replace('pilot-local=','__Host-pilot='):cookies,now)
  if(url.pathname==='/api/desk'){
    if(!u){
      requireOk(allow('issue'+req.socket.remoteAddress,20,60000))
      const created=store.issue(now)
      u=created.u
      const prefix=origin(req)===desk?'pilot-local=':'__Host-pilot='
      res.setHeader('Set-Cookie',prefix+created.token+'; HttpOnly; SameSite=Strict; Path=/; Max-Age=259200'+(origin(req)===desk?'':'; Secure'))
    }
    const info=dashboard(store.data,u,isLocal,p.quiet===true,live.online,isLocal?(process.env.PILOT_LOCAL?urls:urls.slice(1)):[origin(req)],live.totals)
    if(u.admin && store.data.care){
      const {plans,jobs}=store.data.care
      const stats=(drill:boolean)=>{
        const q=jobs.filter(j=>j.drill===drill)
        const elapsed=q.flatMap(j=>j.sent && j.ack?[j.ack-j.sent]:[])
        const missing=plans.filter(p=>{
          const c=drill?p.drill:p.active
          return c && !c.confirmed && c.cutoff+2000<now && !q.some(j=>j.cycle===c.id)
        }).length
        const duplicate=q.length-new Set(q.map(j=>j.cycle+j.recipient.id)).size
        const delay=elapsed.length?Math.round(elapsed.reduce((a,b)=>a+b,0)/elapsed.length/1000)+' 秒':'暂无'
        return [drill?'演练':'计划','待发 '+q.filter(j=>!j.sent&&!j.failed&&!j.closed).length,'超时未建任务 '+missing,'失败 '+q.filter(j=>j.failed).length,
          '重复 '+duplicate,'标记误发 '+q.filter(j=>j.mistake).length,'平均确认耗时 '+delay].join(' · ')
      }
      info.guardStats=[stats(false),stats(true)]
    }
    return json(200,{...info,stageLimit,locked,holds:{...gates,trade:tradeHold,guard:guardHold,family:familyHold}})
  }
  if(!u&&url.pathname==='/api/deals'&&p.wardrobe===true)return json(200,{})
  if(!u)return json(401,{error:'设备身份已失效，请重新进入'})
  if(url.pathname==='/api/deals'){
    if(body.length>512)return json(413,{})
    if(p.wardrobe===true)return json(200,{skin:u.skin})
    if(p.me!==u.id)return json(409,{error:'浏览器身份已变化'})
    return json(200,offers(store.data,u,now,p.token,p.quiet===true,tradeHold))
  }
  if(url.pathname==='/api/checkup'){
    if(body.length>512||!allow('test'+u.id,18,1000))return json(429,{})
    try{return json(200,assess(u.id,p,now))}
    catch(e){return json(409,{error:e instanceof Error&&/[一-龥]/.test(e.message)?e.message:'请重新核对自检状态'})}
  }
  if(url.pathname==='/api/care'){
    const revision=store.careRevision
    if(!p.token && p.revision===revision && p.me===u.id)return json(200,{now,revision})
    const view=store.care(u,now,p.token,p.area)
    if(familyHold){
      view.families=[]
      if(view.offer?.level!=='guard')delete view.offer
    }
    if(familyHold)delete view.work
    return json(200,{...view,revision,guardHold,familyHold,tradeHold,storyHold:!!gates?.story})
  }
  if(body.length>8192 && p.data?.type!=='story')return json(413,{})
  if(url.pathname!=='/api/act')return json(404,{})
  if(!allow(u.id,16,1000))return json(429,{error:'请稍后重试'})
  if(p.op==='hold'&&(!isLocal||!u.admin||Reflect.get(locked,p.key)))return json(403,{error:'仅限本机场务，启动参数锁定的项目不可更改'})
  if(p.op==='admin')requireOk(isLocal && allow('admin',6,60000))
  try {
    if(p.op==='deal'&&tradeHold&&heldAction(p.action))return json(409,{error:'场务已暂停新增交易'})
    if(p.op==='care'){
      const a=p.data
      if(tradeHold && a.type==='business' && ['request','choose','pay','begin','offer','reschedule','answerDate'].includes(a.action.op))
        return json(409,{error:'新增交易暂停，保留取消、在途回执与退款。'})
      const isGuard=(a.type==='invite'||a.type==='answer')?a.level==='guard':['contact','schedule','start','drill','cancelDrill','pause','safe','ack','mistake'].includes(a.type)
      if(guardHold && isGuard && ['schedule','start','drill','invite','answer'].includes(a.type))
        return json(409,{error:'新守护计划和演练暂停，已启用的计划仍运行。'})
      if(familyHold && !isGuard && !['save','confirm','withdraw','delete','revoke','cancel'].includes(a.type))
        return json(409,{error:'家庭协作和新增授权暂停。'})
    }
    if(familyHold&&p.op==='create'&&p.circle)return json(409,{error:'家庭协作暂停'})
    const id=store.act(u.id,p as Packet,now,live.online(p.room),isLocal&&p.code===code)
    if(p.op==='gesture'||p.op==='react'||p.op==='join')live.changed(id)
    else if(p.op==='care'){
      if(['member','eraseFamily'].includes(p.data.type))live.refresh()
    }else if(['rescind','stop','hold'].includes(p.op))live.refresh()
    else if(p.room)live.refresh(p.room)
    json(200,{id})
  }catch(e){
    const message=e instanceof Error && /[\u4e00-\u9fff]/.test(e.message)?e.message:'操作未确认，请核对权限和场次'
    json(409,{error:message})
  }
}
const handler=(req:IncomingMessage,res:ServerResponse)=>{void route(req,res).catch(()=>{res.writeHead(400);res.end()})}
for(const ip of ips){
  const server=https(options,handler)
  live.attach(server)
  server.listen(port,ip,()=>console.log('LAN https://'+ip+':'+port+'/?page=lan'))
}
const dev=http(handler)
live.attach(dev)
dev.listen(port+1,ips[0],()=>console.log('DESK '+desk+'/?page=lan\n管理码保存在 '+resolve(codeFile)+'\n证书 SHA-256 '+fingerprint))
function shutdown(){live.stop();store.db.close();process.exit(0)}
process.once('SIGTERM',shutdown)
process.once('SIGINT',shutdown)

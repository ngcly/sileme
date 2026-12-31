import { build } from 'esbuild'
import { cpSync,copyFileSync,readFileSync,readdirSync,statSync,existsSync } from 'node:fs'
import { join } from 'node:path'
import { runInNewContext } from 'node:vm'
import { gzipSync } from 'node:zlib'
import assert from 'node:assert/strict'

const out='.mini-pilot'
const parts=['home','memory','stage']
cpSync('mini',out,{recursive:true,filter:f=>!f.endsWith('.js')})
await build({entryPoints:['mini/app.js',...parts.map(p=>'mini/'+p+'/index.js')],outbase:'mini',outdir:out,
  platform:'neutral',bundle:true,format:'iife',target:'es2018',alias:{'@':'./src'}})
copyFileSync('public/world/summer.jpg',out+'/memory/summer.jpg')
copyFileSync('public/world/trial.jpg',out+'/stage/trial.jpg')

// Portable logic check only. The host, WXML layout and share menu require a device.
const saved=new Map()
let fail=false
function load(page){
  let p
  const wx={hideShareMenu(){},getWindowInfo:()=>({windowWidth:390,windowHeight:844}),removeStorageSync:key=>saved.delete(key),getStorageSync:k=>saved.get(k),setStorageSync(k,v){
    if(fail)throw Error('full')
    saved.set(k,v)
  }}
  runInNewContext(readFileSync(join(out,page,'index.js'),'utf8'),{wx,Page(x){p=x}})
  p.setData=data=>Object.assign(p.data,data)
  const template=readFileSync(join(out,page,'index.wxml'),'utf8')
  for(const [,event] of template.matchAll(/bind\w+="(\w+)"/g))assert.equal(typeof p[event],'function')
  return p
}
const h=load('home')
h.onShow();assert.equal(h.data.tasks.length,6)
fail=true;h.safe();assert.ok(!h.data.done&&h.data.note)
fail=false;h.safe();h.safe();h.check({detail:{value:['1']}})
const again=load('home')
again.onShow();assert.ok(again.data.done&&again.data.tasks[1].checked)
again.invitation();assert.ok(again.data.help)
again.inspect();assert.match(again.data.report,/390 × 844 · 本机读写正常/)
assert.equal(saved.has('selftest'),false)
again.tested({detail:{value:['text']}})
again.onHide();again.onShow()
assert.equal(again.data.resumes,1)
assert.equal(again.data.tests.length,1)
assert.ok(again.data.tasks[1].checked)
again.inspect()
fail=true;again.inspect();assert.match(again.data.report,/无法读写/)
fail=false
const s=load('stage')
const event={currentTarget:{dataset:{index:2}}}
s.use(event);s.use(event);assert.equal(s.data.count,1)
s.vote(event);assert.ok(s.data.ending.includes('轮回窗口退件'))
assert.equal(s.onShareAppMessage().path,'/stage/index?result=2')
const r=load('stage')
r.onLoad({result:'2'});assert.equal(r.data.ending,s.data.ending)
const m=load('memory')
m.tea();m.fallback();assert.ok(m.data.tea&&m.data.missing)
console.log('✓ Mini Program logic in mock host · check-in, storage failure, local tasks, invitation instructions, props, verdict, share path and tea')
const files=dir=>readdirSync(dir).flatMap(n=>{
  const path=join(dir,n)
  return statSync(path).isDirectory()?files(path):[path]
})
const sum=(paths,zip=false)=>paths.reduce((n,path)=>n+(zip?gzipSync(readFileSync(path)).length:statSync(path).size),0)
const all=files(out).filter(p=>!p.includes('project.'))
const bytes=key=>sum(all.filter(p=>p.startsWith(join(out,key)+'/')))
console.log('Mini source bytes · main',sum(all)-bytes('stage')-bytes('memory'),'stage',bytes('stage'),'memory',bytes('memory'))
if(existsSync('dist/index.html')){
  const assets=files('dist').filter(p=>/\.(js|css)$/.test(p))
  const first=assets.filter(p=>readFileSync('dist/index.html','utf8').includes(p.slice(4)))
  console.log('Web JS+CSS bytes / gzip · HTML references',sum(first),sum(first,true),'all',sum(assets),sum(assets,true))
}

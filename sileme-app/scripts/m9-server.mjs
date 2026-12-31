import {spawn} from 'node:child_process'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {once} from 'node:events'

// Never point a load test or a walk-through at the working pilot database.
export async function isolated(test,seed,port=20543){
  const dir=mkdtempSync(join(tmpdir(),'sileme-m9-'))
  let service
  try{
    if(seed)await seed(dir)
    const env={...process.env,PILOT_DIR:dir,PILOT_STAGE_LIMIT:'100',PILOT_PORT:String(port),PILOT_LOCAL:process.env.PILOT_TEST_LAN?'':'1'}
    delete env.PILOT_CERT
    delete env.PILOT_KEY
    service=spawn(process.execPath,['scripts/lan.mjs'],{env,stdio:['ignore','pipe','inherit']})
    let log=''
    await new Promise((ok,fail)=>{
      const timer=setTimeout(()=>fail(Error('No LAN response')),12000)
      service.stdout.on('data',s=>{log+=s;if(log.includes('DESK ')){clearTimeout(timer);ok()}})
      service.once('exit',()=>{clearTimeout(timer);fail(Error('Service ended'))})
    })
    const hosts=Array.from(log.matchAll(/LAN (https:\/\/[\d.:]+)/g),m=>m[1])
    const url=hosts[process.env.PILOT_TEST_LAN?1:0]
    if(!url)throw Error('No eligible interface')
    await test({dir,url,desk:'http://127.0.0.1:'+(port+1)})
  }finally{
    if(service&&service.exitCode===null&&service.signalCode===null){
      const done=once(service,'exit')
      service.kill('SIGTERM')
      await done
    }
    rmSync(dir,{recursive:true,force:true})
  }
}

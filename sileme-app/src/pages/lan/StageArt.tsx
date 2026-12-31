import { Court } from '@/pages/vigil/Court'
import { isProgram,programById } from '@/mock/programs'
import type { Kind } from '@/lib/pilot'

export function StageArt({kind}:{kind:Kind}){
  const art=isProgram(kind)?programById(kind).art:kind==='family'?'/world/summer.jpg':'/world/curtain.jpg'
  if(kind!=='trial')return <img className="still" src={art} alt=""/>
  return <div className="screen play-stage"><img src={art} alt=""/><Court counts={[0,0,0,0]} ending={-1}/></div>
}

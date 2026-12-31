import { posts } from '@/mock/postings'
import { uuid } from '@/lib/rehearsal'
import { record, transact, type Posting } from '@/services/playRepository'

export {posts}
export function accept(wish:number,receipt:string){
  return transact(b=>{
    if(!posts[wish])throw Error('志愿无效。')
    if(b.postings.some(p=>p.id===receipt))return
    b.postings.unshift({id:receipt,wish})
    record(b,'post:'+wish,'接收投胎调剂',10)
  })
}
export const cameo=(p:Posting)=>p.path===undefined?undefined:posts[p.wish].paths[p.path][2]
export function writeStory(id:string,path:number){
  return transact(b=>{
    const p=b.postings.find(item=>item.id===id)
    if(!p || !posts[p.wish].paths[path])throw Error('请先选一张调剂单。')
    if(p.path!==undefined && p.path!==path){
      const prior=b.postings.find(item=>item.wish===p.wish && item.path===path)
      if(prior)return prior.id
      const next={...p,path,id:uuid()}
      b.postings.unshift(next)
      record(b,'story:'+p.wish,'编写第二人生',15)
      return next.id
    }
    p.path=path
    record(b,'story:'+p.wish,'编写第二人生',15)
    return p.id
  })
}

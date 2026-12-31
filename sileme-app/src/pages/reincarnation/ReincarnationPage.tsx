import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Play, Ticket } from '@/components/Play'
import { CopyText } from '@/components/World'
import { useNavigation } from '@/contexts'
import { usePlay } from '@/services/playRepository'
import { posts, accept } from '@/services/postings'
import { uuid } from '@/lib/rehearsal'

export default function ReincarnationPage(){
  const {setCurrentPage}=useNavigation()
  const book=usePlay()
  const [wish,choose]=useState(-1)
  const [id,issue]=useState('')
  const [busy,set]=useState(false)
  const [error,fail]=useState('')
  const [share,preview]=useState(false)
  const assigned=book.postings.find(p=>p.id===id)
  const post=posts[wish]
  function select(i:number){
    choose(i);issue(uuid());preview(false);fail('');window.scrollTo(0,0)
  }
  return <Play title="投胎志愿办">
    <div className={post?"posting-slip":undefined} key={id}><Ticket art="posting" issue={post?'地府人事局 / 第 '+(wish+1)+' 窗口':'地府人事局 / 志愿填报'} title={post?post.job:'下辈子想干点啥？'}>
      {post?<>
        <p>第一志愿 · {post.wish}</p>
        <strong>{post.detail}</strong>
        <p><span key={assigned?"received":"offer"} className="verdict">{assigned?'已接收':'拟调剂'}</span> · 虚构回执 · {id.slice(0,6).toUpperCase()}</p>
      </>:<p>尽量满足每个字。连起来什么意思，窗口不负责。</p>}
    </Ticket></div>
    {post?<>{assigned?<><button className="solid" onClick={()=>setCurrentPage('life-script')}>去过第二人生</button>
      <button className="light" onClick={()=>preview(!share)}>分享回执预览</button>
      {share && <CopyText text={'【投胎调剂 · 虚构娱乐】'+post.wish+' → '+post.job+'。'+post.detail}/>}</>:
      <button className="solid red" disabled={busy} onClick={async()=>{
        set(true)
        try{await accept(wish,id)}
        catch(err){fail(String(err))}
        finally{set(false)}
      }}>服从调剂，领取回执</button>}
      <button className="w-full" disabled={busy} onClick={()=>select(-1)}>{assigned?'再填一份':'不服，重填志愿'}</button>
    </>:<div className="rows">
      {posts.map(({wish},i)=><button key={wish} onClick={()=>select(i)}><span><strong>{wish}</strong></span><ChevronRight size={18}/></button>)}
    </div>}
    {error && <p role="alert">{error}</p>}
    <p><small>纯属虚构，接收后仅记入本机阴间档案。</small></p>
    {book.postings.length>0 && <button className="light" onClick={()=>setCurrentPage('life-script')}>查看调剂记录与小传</button>}
  </Play>
}

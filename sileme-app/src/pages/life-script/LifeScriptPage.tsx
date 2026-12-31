import { useState } from 'react'
import { Play, Ticket } from '@/components/Play'
import { CopyText } from '@/components/World'
import { useNavigation } from '@/contexts'
import { usePlay } from '@/services/playRepository'
import { posts, accept, cameo, writeStory } from '@/services/postings'
import { launch } from '@/services/rehearsals'
import { sample, uuid } from '@/lib/rehearsal'

export default function LifeScriptPage(){
  const {postings}=usePlay()
  const {setCurrentPage,openShow}=useNavigation()
  const [selected,select]=useState('')
  const [again,restart]=useState(false)
  const [share,preview]=useState(false)
  const [busy,set]=useState(false)
  const [error,fail]=useState('')
  const receipt=postings.find(p=>p.id===selected)??postings[0]
  const post=receipt && posts[receipt.wish]
  const path=receipt?.path
  function read(id:string){
    select(id);restart(false);preview(false);fail('');window.scrollTo(0,0)
  }
  return <Play title="第二人生">
    {!receipt?<Ticket art="posting" issue="生平待撰 / 查无此生" title="给自己换个活法">
      <p>先领一份调剂单，亲自替主角决定下场。试玩也会留下本机调剂记录。</p>
      <button className="solid" disabled={busy} onClick={async()=>{
        set(true)
        const id=uuid()
        try{await accept(0,id);read(id)}catch(e){fail(String(e))}finally{set(false)}
      }}>直接试玩 · 领取第一份调剂单</button>
    </Ticket>:<>
      <Ticket art="posting" issue={'虚构小传 / '+receipt.id.slice(0,6).toUpperCase()} title={post.job}>
        <p>{post.scene}</p><b>{post.dilemma}</b>
      </Ticket>
      {path===undefined||again?<>{post.paths.map(([title],i)=>
        <button className="light" key={title} disabled={busy} onClick={async()=>{
          set(true)
          try{read(await writeStory(receipt.id,i))}
          catch(e){fail(String(e))}
          finally{set(false)}
        }}>{title}</button>)}</>:<>
        <article className="sheet">
          <span className="byline">你的选择 · {post.paths[path][0]}</span>
          <p>{post.paths[path][1]}</p><span className="verdict">{cameo(receipt)}</span>
        </article>
        <button className="solid red" disabled={busy} onClick={async()=>{
          set(true)
          try{openShow(await launch({...sample,nickname:'特邀主角',cameo:cameo(receipt)},'sample'))}
          catch(e){fail(String(e));set(false)}
        }}>带角色去好友彩排</button>
        <small>只带上角色称号，新开一场虚构样例。剧情和个人资料留在这里。</small>
        <div className="pair"><button className="light" onClick={()=>{restart(true);preview(false)}}>换个活法</button>
          <button className="light" onClick={()=>preview(!share)}>分享小传预览</button></div>
        {share && <CopyText text={['【第二人生 · 虚构娱乐】',post.job,post.scene,post.dilemma,post.paths[path][0],post.paths[path][1]].join('\n')}/>}
      </>}
    </>}
    {error && <p role="alert">{error}</p>}
    <button className="solid" onClick={()=>setCurrentPage('reincarnation')}>{receipt?'重填志愿':'去投胎志愿办'}</button>
    {receipt && <><h2>调剂记录</h2><div className="rows">{postings.map(p=><button key={p.id} onClick={()=>read(p.id)}>
      <span><strong>{cameo(p)||posts[p.wish].job}</strong><small>{p.id.slice(0,6)} · {p.path===undefined?'等你执笔':'已立传'}</small></span>
      {receipt===p?'本篇':'翻阅'}</button>)}</div></>}
  </Play>
}

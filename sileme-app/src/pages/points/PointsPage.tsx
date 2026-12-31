import { readFile, keepsake } from '@/services/farewell'
import {Entry} from '@/components/Print'
import StageHistory from '@/pages/points/StageHistory'
import { useState } from 'react'
import { Award, Clapperboard, Cat, Soup, Sprout, Gavel, ScrollText, Drama, BookOpen } from 'lucide-react'
import { useProfile, useNavigation } from '@/contexts'
import { Play } from '@/components/Play'
import { LinkRow } from '@/components/World'
import { balance, decorations, earned, equip, usePlay } from '@/services/playRepository'
import { issueFor, receipt, shift } from '@/services/dispatches'
import { cameo, posts } from '@/services/postings'
import { styles, total, tricks } from '@/lib/rehearsal'

const unlocks=['报到即送','彩排谢幕','接收调剂','写完小传','浇一次树','专场投票']
const icons=[Award,Clapperboard,Cat,Soup,Sprout,Gavel]
export default function PointsPage(){
  const {today}=useProfile()
  const {openShow,leaf,showLeaf,openItem}=useNavigation()
  const book=usePlay()
  const [error,fail]=useState('')
  const tab=leaf||'经历'
  const set=(name:string)=>showLeaf(name,!!leaf)
  const entries=Object.entries(book.ledger).reverse()
  const shows=book.shows.filter(s=>s.phase==='done')
  const replies=Array.from({length:7},(_,i)=>shift(today,-i)).filter(d=>(receipt(d)?.choice??-1)>=0)
  const Icon=icons[book.equipped]
  return <Play title="阴间档案">
    <section className="paper">
      <div className="between"><b>虚拟功德簿</b><span className="verdict">{decorations[book.equipped][0]}</span></div>
      <div className="between"><h1>{balance(book)} 功德</h1><Icon size={48} strokeWidth={1.4}/></div>
      <strong>{shows.length} 次谢幕 · {book.postings.length} 篇转生记录</strong>
      <p>本机娱乐记录。不能抵钱、兑换服务或增加票数。守护、家庭纪念与购物均不计分。</p>
    </section>
    <div className="opt">{['经历','徽章与装扮','功德流水'].map(name=>
      <button key={name} aria-pressed={name===tab} onClick={()=>set(name)}>{name}</button>)}</div>
    {tab==='经历' && <>
      <Entry art="cab" title="我的方案 · 给我彩排" desc={keepsake()?'已留底，随时重演或修改':readFile(false).saved?'本标签页已生成方案':'给纸替身挑个出场方式'} page="farewell"/>
      <div className="rows"><LinkRow title="地府加项 · 虚拟存根" page="stubs" icon={ScrollText}/></div>
      <Entry art="bear" title="我的场次" desc="审片、继续演出或回看" page="my-shows"/>
      <Entry art="book" title="公文回执 · 近七天" onOpen={()=>set('公文')}/>
      <Entry art="seal" title="彩排存根" tag={shows.length+' 场'} onOpen={()=>set('彩排')}/>
      <Entry art="wheel" title="投胎调剂回执" tag={book.postings.length+' 份'} onOpen={()=>set('投胎')}/>
      <StageHistory/>
    </>}
    {tab==='公文'&&<>
      <h2>公文回执 · 近七天</h2>
      <div className="rows">
        {replies.map(d=><p key={d}><span><strong>{issueFor(d)[0]}</strong><small>{issueFor(d)[2][receipt(d)!.choice]}</small></span>{d.slice(5)}</p>)}
        <LinkRow page="daily" icon={ScrollText} title={replies.length?'看回音与周报':'还没有批示，去收公文'}/>
      </div>
    </>}
    {tab==='彩排'&&<>
      <h2>彩排存根</h2>
      <div className="rows">
        {shows.map(s=><button key={s.id} onClick={()=>openShow(s.id)}><span><strong>{s.nickname} · 第 {s.edition} 版</strong>
          <small>{styles[s.style][0]} · 纸币 {total(s)} 枚</small></span>回看</button>)}
        <LinkRow icon={Drama} page="pickup-custom" title="我开的场与模拟邀请"/>
      </div>
    </>}
    {tab==='投胎'&&<>
      <h2>投胎调剂回执</h2>
      <div className="rows">
        {book.postings.map(p=><p key={p.id}><span>{posts[p.wish].job}<small>{cameo(p)||'等你立传'}</small></span>{p.id.slice(0,6)}</p>)}
        <LinkRow icon={BookOpen} page={book.postings.length?'life-script':'reincarnation'} title={book.postings.length?'翻开第二人生':'去填志愿'}/>
      </div>
    </>}
    {tab==='徽章与装扮' && <>
      <p>解锁后可把徽章佩戴在档案和「我的」里。只管好看，免死金牌也只管好看。</p>
      <div className="rows">{decorations.map(([name,key],i)=>{
        const ready=earned(book,key), Badge=icons[i]
        return <button key={name} disabled={!ready||book.equipped===i} onClick={()=>void equip(i).catch(e=>fail(e.message))}>
          <Badge/><span><strong>{name}</strong><small>{unlocks[i]}</small></span>{book.equipped===i?'已佩戴':ready?'佩戴':'未解锁'}</button>
      })}</div>
      {error && <p role="alert">{error}</p>}
      <Entry art="cab" title="我的装扮 · 无常专车" desc="同网获得的虚拟外观" onOpen={()=>openItem('deals','mine')}/>
      <h2>彩排道具箱</h2>
      <small>开演时本人可选一件加戏，每场一次，免费重复使用。</small>
      <div className="rows">{tricks.map(t=><p key={t.label}><strong>{t.label}</strong><small>{earned(book,t.key)?'已获得':t.unlock+'解锁'}</small></p>)}
        <LinkRow icon={Drama} page="pickup-custom" title="去彩排试道具"/>
      </div>
    </>}
    {tab==='功德流水' && <div className="sheet">
      <p>批公文 +5、浇树 +10，每天各一次。专场投票 +5、彩排谢幕 +20，每场各一次。接收调剂 +10、写小传 +15，每种志愿各一次。</p>
      <small>改投、留言和模拟好友操作不额外发放。</small>
      {!entries.length && <p>账本比脸还干净，先去浇棵树？</p>}
      {entries.map(([id,line])=><div key={id} className="ledger between"><span>{line.label}<small>{line.day}</small></span><b>{line.delta>0?'+':''}{line.delta}</b></div>)}
    </div>}
    <h2>随手玩一局</h2>
    <div className="rows">
      <LinkRow icon={Sprout} page="eco-game" title="功德林"/>
      <LinkRow icon={BookOpen} page="life-countdown" title="趣味人生结算"/>
      <LinkRow icon={Gavel} page="soul" title="去专场投票"/>
    </div>
  </Play>
}

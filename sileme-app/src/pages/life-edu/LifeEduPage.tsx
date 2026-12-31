import { ClipboardList,Heart } from 'lucide-react'
import { Header,LinkRow } from '@/components/World'
import { Mark } from '@/components/ContentMark'
import { useNavigation } from '@/contexts'
import {Entry} from '@/components/Print'
import {readLocal} from '@/services/local'
import { articles } from '@/mock/articles'

export default function LifeEduPage(){
  const {readArticle,leaf,showLeaf}=useNavigation()
  const topics=articles.filter(a=>['album','visit','spring'].includes(a.id))
  const last=topics.find(a=>a.id===readLocal('reading','',true))
  const topic=topics.find(a=>leaf===a.id)
  const questions:Record<string,string>={album:'挑一张旧照片，轮流讲讲那天还发生了什么。',visit:'如果去探望亲友，你最想陪对方做哪件小事？',spring:'说说家里每年都会做的一件事，谁最先教会了你？'}
  if(topic)return <main className="world"><Header title="一起读"/>
    <article className="paper"><h2>{topic.title}</h2><p>{questions[topic.id]}</p></article>
    <button className="solid" onClick={()=>readArticle(topic.id)}>打开共读文章</button>
    <Entry art="chairs" title="写一句陪伴的话" page="life-station"/></main>
  return <main className="world"><Header title="生命教育"/>
    <Mark kind="practical" note="家庭共读"/>
    {last&&<Entry art="plain5" title="最近阅读" desc={last.title} onOpen={()=>readArticle(last.id)}/>}
    <h2>今天，可以从一件小事聊起</h2>
    {topics.map(a=><button className="sheet story" key={a.id} onClick={()=>showLeaf(a.id)}>
      <small>{a.tag}</small><strong>{a.title}</strong></button>)}
    <div className="rows"><LinkRow page="planning" title="写下自己的安排" icon={ClipboardList}/>
      <LinkRow page="life-station" title="生命驿站" icon={Heart}/></div>
  </main>
}

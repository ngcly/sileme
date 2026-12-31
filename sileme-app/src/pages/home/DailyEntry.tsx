import { useNavigation, useProfile } from '@/contexts'
import { note } from '@/services/walk'
import { weekendReply } from '@/services/rooms'
import { chapter, issueIndex, callback, receipt, week } from '@/services/dispatches'
import '@/pages/home/dispatch.css'

// Each edition has seven covers, in the same order as its script. See 2026-12-31-print-art.md.
const covers = [
  [
    ['map','导航说到了。人呢？'],
    ['scrolls','双份珍珠算差旅费吗？'],
    ['tea','每人限忘一件事。'],
    ['clerk','早高峰还要堵三百年。'],
    ['nap','能给周日多批一天吗？'],
    ['singer','请你本人压轴独唱。'],
    ['scrolls','给周末送封请假信？'],
  ],[
    ['nap','拆开双休，只剩十二分钟。'],
    ['map','周六晚上，你在哪儿？'],
    ['tea','早会和调休，只能忘一个。'],
    ['clerk','它说它也不想早起。'],
    ['scrolls','只来得及救回一小时。'],
    ['singer','请导演挑一款开场。'],
    ['nap','要替闹钟请个假吗？'],
  ],[
    ['scrolls','十八份稿子，谁是最终版？'],
    ['clerk','要不要滴墨认亲？'],
    ['tea','超过两分钟也能撤回。'],
    ['singer','第十八版只剩一个图层。'],
    ['scrolls','它想改回第一版。'],
    ['singer','谁来读完所有文件名？'],
    ['scrolls','第十九版还在门外。'],
  ],[
    ['coins','工资只留下三件遗物。'],
    ['map','从四位数到两位数。'],
    ['tea','杯底小字，醒来照旧。'],
    ['clerk','三枚硬币连夜开了会。'],
    ['coins','钱包申请下月再付。'],
    ['singer','硬币也能打快板。'],
    ['scrolls','工资来过，有账为证。'],
  ],
] as const

export default function DailyEntry(){
  const {today,showNews}=useProfile()
  const {setCurrentPage,openItem}=useNavigation()
  const n=issueIndex(today)
  const record=receipt(today)
  const episode=chapter(today)
  const reply=showNews?weekendReply(today):''
  const [art,intro]=covers[week(today)]?.[n]??['clerk',episode.name]
  return <section className="dispatch-list">
    <button className={'daily-cover '+art} onClick={()=>{note('story');openItem('daily','today')}}>
      <img className="portrait" src={'/prints/dispatch-'+art+'.jpg'} alt="" {...{fetchpriority:'high'}}/>
      <small>地府公文 · {n+1} / 7</small>
      <strong>{episode.issues[n][0]}</strong>
      <span>{intro}</span>
      <b>{!record?'拆公文':record.choice<0?'补办':'看回执'}</b>
    </button>
    {reply&&<button className="light" onClick={()=>setCurrentPage('points')}>{reply}</button>}
    {showNews&&callback(today)&&<p className="receipt">昨日回音 · {callback(today)}</p>}
  </section>
}

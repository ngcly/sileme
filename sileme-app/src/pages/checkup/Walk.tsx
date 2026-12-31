import {useEffect,useState} from 'react'
import {useProfile} from '@/contexts'
import Visits from '@/pages/checkup/Visits'
import {checks} from '@/lib/checkup'
import {clearStudy,milestones,startStudy,study,type Study} from '@/services/walk'

export default function Walk(){
  const {seriousMode,today}=useProfile()
  const [data,set]=useState(study)
  useEffect(()=>{
    const sync=()=>{if(!document.hidden)set(study())}
    sync()
    window.addEventListener('storage',sync)
    window.addEventListener('focus',sync)
    document.addEventListener('visibilitychange',sync)
    return ()=>{
      window.removeEventListener('storage',sync)
      window.removeEventListener('focus',sync)
      document.removeEventListener('visibilitychange',sync)
    }
  },[today])
  const [group,pick]=useState<Study['group']>('开发自测')
  const [error,fail]=useState(false)
  const refresh=(ok:boolean)=>{fail(!ok);set(study())}
  return <>
    <section className="sheet">
      <h2>本机体验记录</h2>
      <p>自愿开启。只记本机每天首次完成的步骤顺序和首个同场动作耗时，不保存姓名、设备号、输入内容或房间信息。不会自动上传。</p>
      <small>含开启日共保留 8 个自然日，到期下次访问清除。可随时删除。导出的文件包含各模式步骤，请自行保管。</small>
      {!data?<><div className="probe-picks mt-4">{(['开发自测','日常体验','模拟家庭'] as const).map(x=>
        <button key={x} aria-pressed={x===group} onClick={()=>pick(x)}>{x}</button>)}</div>
        <button className="solid" onClick={()=>refresh(startStudy(group))}>同意并开始本机记录</button></>:<>
        <div className="signal" role="status"><b>{data.group} · 已记录 {Object.keys(data.days).length} 天</b>
          {data.firstMs!==undefined&&!seriousMode&&<small>首次同场动作耗时 {(data.firstMs/1000).toFixed(1)} 秒</small>}</div>
        {!seriousMode&&Object.entries(data.days).reverse().map(([date,rows])=><p key={date}>
          {date} · {Object.keys(rows).map(x=>milestones[x as keyof typeof milestones]).join(' → ')}
        </p>)}
        {seriousMode?<small>安静模式隐藏步骤详情与导出。</small>:<a className="entry" download="本机体验记录.json"
          href={'data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(data,null,2))}>下载本机体验记录</a>}
        <button className="light" onClick={()=>refresh(clearStudy())}>停止并删除记录</button>
      </>}
      {error&&<p role="alert">无法更新本机记录，请检查站点存储。</p>}
    </section>
    <Visits/>
    <section className="sheet"><h2>用模拟资料试一遍</h2>
      {checks.slice(0,seriousMode?7:checks.length).map(([title,copy])=><details key={title}><summary>{title}</summary><p>{copy}</p></details>)}</section>
  </>
}

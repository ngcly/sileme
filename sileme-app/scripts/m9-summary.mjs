import {readFileSync,statSync,realpathSync} from 'node:fs'
import {pathToFileURL} from 'node:url'

const groups=['日常体验','模拟家庭']
const day=86400000
function midnight(date){
  const at=Date.parse(date+'T00:00:00Z')
  if(!Number.isFinite(at)||new Date(at).toISOString().slice(0,10)!==date)throw Error('体验记录日期无效')
  return at
}

// One export per browser. This intentionally cannot correlate households or deduplicate people.
export function summary(records){
  const result=groups.map(group=>{
    const cohort=records.filter(v=>v.group===group)
    const visits=Array.from({length:8},()=>[])
    for(const item of cohort){
      const start=midnight(item.start)
      if(!item.days?.[item.start]?.visit)throw Error('缺少开启当天的记录')
      for(const [date,row] of Object.entries(item.days)){
        const i=(midnight(date)-start)/day
        if(!visits[i]||!row?.visit||!Object.values(row).every(v=>Number.isInteger(v)&&v>0))throw Error('体验记录格式无效')
        visits[i].push(row)
      }
    }
    const samples=cohort.map(v=>v.firstMs).filter(v=>Number.isSafeInteger(v)&&v>=0)
    return {组别:group,文件数:cohort.length,有首个同场动作耗时:samples.length,十五秒内确认:samples.filter(ms=>ms<=15000).length,
      每日:visits.flatMap((rows,i)=>{
        if(!rows.length)return []
        const count=(key,after)=>rows.filter(r=>r[key]&&(!after||r[key]>r[after])).length
        return [{第几天:i,有记录:rows.length,签到:count('check'),签到后打开剧情:count('story','check'),
          主动收听广播:count('radio'),重播签到:count('replay'),
          打开邀请:count('invite'),接受入场:count('joined','invite'),同场动作:count('gesture'),投票:count('voted'),
          动作后看到判词:count('ruling','gesture'),彩排发码:count('issued'),发码后收到提案:count('duo','issued'),
          受邀交稿:count('cast'),发起演练:count('drill'),签收演练:count('ack'),收到直播媒体:count('live'),
          认领家庭任务:count('claim'),发出询价:count('order')}]
      })
    }
  })
  return result.filter(r=>r.文件数)
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const files=[...new Set(process.argv.slice(2).map(p=>realpathSync(p)))]
  if(!files.length)throw Error('请提供经同意的本机体验记录 JSON 文件，每个浏览器一份')
  const reports=files.map(file=>{
    if(statSync(file).size>32768)throw Error('文件过大，请检查导出内容')
    const record=JSON.parse(readFileSync(file,'utf8'))
    if(!record||![...groups,'开发自测'].includes(record.group))throw Error('请使用本机体验记录')
    return record
  })
  console.log('按导出文件统计，排除开发自测。开启日为第 0 天。缺失的天数无法判断是否回访。')
  console.log(JSON.stringify(summary(reports),null,2))
}

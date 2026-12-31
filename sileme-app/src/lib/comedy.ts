import type { Program } from '@/mock/programs'

export type ShowId=Program['id']
export const curtainCalls=['全场起立','再审一次','笑到拍桌'] as const
// Only preset indices cross devices or enter the verdict album. See 2026-12-30-m8-comedy.md.
const witnesses:Record<ShowId,readonly string[]>={
  trial:['秦桧的乌纱帽','告假的惊堂木','卷宗里的蛀虫'],
  weekend:['周一的闹钟','失踪的星期六','最后一格日历'],
  salary:['钱包里的风','奶茶店的吸管','工资条本人'],
  payday:['闻讯赶来的房租','仅存的一毛钱','遗孤零钱包'],
  hair:['枕头上的独苗','实习刘海','路过的帽子'],
  brief:['第十八版附件','硕大的标志','失联的设计稿'],
  plan:['举着烤串的计划','热心的孜然','最后一颗蒜'],
  bonus:['老板画的大饼','年会的空红包','新来的卷尺'],
}
const endings:Record<ShowId,readonly string[]>={
  trial:['替秦桧打了下班卡。','把考勤簿改成了菜谱。','给椅子批了年假。'],
  weekend:['从周一偷回两小时。','替周六续了杯。','把假条塞进闹钟。'],
  salary:['帮奶茶销毁了证据。','把余额改成未读。','办了一张隐身卡。'],
  payday:['把全勤奖藏进零钱包。','把工资改为按秒发放。','拒收了下月账单。'],
  hair:['帮发际线买了返程票。','把梳子挂了失物招领。','宣布额头正式扩建。'],
  brief:['把标志放大到整层楼。','把需求发给了昨天。','把初稿藏进回收站。'],
  plan:['把计划夹在了馍里。','为烤串申请了专利。','请菜单来当证人。'],
  bonus:['开了一间饼厂。','把奖金写成了传说。','把承诺书揉进了面团。'],
}
export const fragments=(id:ShowId)=>[witnesses[id],['趁司仪喝水，','在众目睽睽之下，','冒充临时工，'],endings[id]]
export function chorus(id:ShowId,picks:readonly number[]){
  const words=fragments(id)
  return picks.slice(0,3).map((pick,i)=>words[i][pick]).join('')
}
export const clues:Record<ShowId,[string,string,string]>={
  trial:['考勤簿','鞋印','蛋花'],weekend:['闹钟','小时','咖啡'],salary:['钱包','纽扣','外卖'],
  payday:['钥匙','零钱','奶茶'],hair:['枕头','刘海','梳子'],brief:['网线','副本','标志'],
  plan:['炭火','孜然','竹签'],bonus:['饭碗','卷尺','泡泡'],
}
export function starProp(id:ShowId,counts:number[]){
  const peak=Math.max(...counts)
  if(!peak)return ''
  const i=counts.indexOf(peak)
  return (clues[id][i]??'投稿')+' × '+peak
}

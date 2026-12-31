import { localDay } from '@/lib/business'

const archive='https://www.ihchina.cn/'
const crafts:Record<string,[string,string,string]>={
  h1:['景泰蓝制作技艺','Article/Index/detail?id=14342','图案用金色线条表现掐丝与填色的效果。'],
  h2:['苏绣','project_details/13978','松枝与白鹤的图案借用苏绣题材。'],
  h3:['景德镇手工制瓷技艺','project_details/14270.html','瓮身的蓝白竹叶取意青花釉下彩绘。'],
  h4:['蜀锦织造技艺','project_details/19993','袖口与衣摆用连续菱纹表现织锦的层次。'],
  play1:['剪纸（南京剪纸）','project_details/13944','借用剪纸的题材。资料只介绍传统工艺。'],
}
export function craftInfo(id:string){
  if(!Object.prototype.hasOwnProperty.call(crafts,id))return
  const [name,slug,design]=crafts[id]
  return {name,design,href:archive+slug,checked:'2026-12-31',due:!slug||localDay(Date.now())>='2027-03-30'}
}

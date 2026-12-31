import { guide, localDay, product } from '@/lib/business'
import { readLocal, saveLocal } from '@/services/local'

const directory='https://mzj.beijing.gov.cn/col/col7492/index.html'
const authors='家庭办事编辑组'
const desk='北京资料维护组'
const refs={
  lantern:['南充市人民政府 · 双峰走马灯制作技艺','民俗资料组','https://www.nanchong.gov.cn/xwdt/ztzl/ncfzfznc/mlnc/ncfy/t_2013850.html'],
  team:['本站整理 · 家属分工建议',authors,''],
  directory:['北京市民政局 · 殡葬服务机构名录',desk,directory],
  west:['北京市民政局 · 北京市八宝山殡仪馆',desk,'https://mzj.beijing.gov.cn/art/2021/11/25/art_7494_104.html'],
  east:['北京市民政局 · 北京市东郊殡仪馆',desk,'https://mzj.beijing.gov.cn/art/2021/11/25/art_7494_106.html'],
  support:['北京市民政局 · 京民发〔2026〕20号',desk,'https://mzj.beijing.gov.cn/art/2026/4/30/art_10688_3914.html'],
  price:['首都之窗 · 北京市殡葬行业经营者明码标价规定',desk,'https://www.beijing.gov.cn/zhengce/zhengcefagui/202512/t20251218_4349415.html'],
  terms:['本站整理 · 服务约定核对建议',authors,''],
  spring:['首都之窗 · 节气专家说之清明','民俗资料组','https://www.beijing.gov.cn/renwen/zt/essjq/zjs/202209/t20220908_2811395.html'],
  health:['北京市卫生健康委员会 · 官方网站','资源维护组','https://wjw.beijing.gov.cn/'],
} as const
export type Source=keyof typeof refs
export const offices=[['石景山区','北京市八宝山殡仪馆','west'],['朝阳区','北京市东郊殡仪馆','east']] as const
export function reference(id:Source,now=Date.now()){
  const [name,owner,href]=Object.prototype.hasOwnProperty.call(refs,id)?refs[id]:['缺少资料出处',desk,'']
  const checked=owner===desk||id==='lantern'?'2026-12-31':'2026-12-30',review='2027-03-30'
  const due=owner!==authors&&(!href.startsWith('https://')||!name||localDay(now)>=review)
  return {name,owner,href,checked,review,due,region:id==='lantern'?'四川南充':owner!==authors?'北京市':'',publisher:id==='price'?'北京市市场监督管理局等五部门':id==='support'?'北京市民政局等五部门':name.split(' · ')[0]}
}
export function stale(id?:Source){return id && reference(id).due}
const key='guide:beijing:v1'
export function checkedTasks(){
  const array=readLocal<number[]>(key,[],true)
  return Array.isArray(array)?guide.flatMap((_,i)=>array.includes(i)?[i]:[]):[]
}
export const saveTasks=(tasks:number[])=>saveLocal(key,tasks,true)
export const officeDetails={
  west:['石景山区石景山路9号','010-68140400'],
  east:['朝阳区平房北街133号（平房路36号院）','010-65422869'],
} as const
export const otherRegion=()=>readLocal<boolean>('demo:other-region',false,true)===true
export const chooseRegion=(other:boolean)=>saveLocal('demo:other-region',other,true)
export const selectedService=()=>product(readLocal<string>('demo:line','',true))?.id??''
export const saveService=(id:string)=>saveLocal('demo:line',product(id)?.id??'',true)
export const materialList=['承办人身份证','逝者身份证','居民死亡医学证明（推断）书或公安机关出具的死亡证明']
export const documentScope='在北京离世并在本市殡仪馆火化时，向窗口核对以下材料。原件、份数和具体条件请再确认。'
export const lanternFact='双峰走马灯的灯面上可以看到转动的剪纸灯影。'
export function sourceText(id:Source){
  const s=reference(id)
  return [s.region,s.name,s.publisher!==s.name.split(' · ')[0]?s.publisher:'',s.href,s.checked+' 复核'].filter(Boolean).join(' · ')
}
export const nextReading=()=>guide.find((_,i)=>!checkedTasks().includes(i))

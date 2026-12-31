import { Image, Music, Users, Landmark, Car, Flower2 } from 'lucide-react'

export const additions=[
  {id:'music',price:200,name:'哀乐选择',desc:'传统哀乐或定制音乐',Icon:Music},
  {id:'ritual',price:600,name:'法事类型',desc:'佛教、道教或基督教',Icon:Users},
  {id:'scene',price:900,name:'场景布置',desc:'个性化布置',Icon:Image},
]
export const arrangements=[
  {id:'hall',name:'告别场地',desc:'小厅 · 两小时',price:800,Icon:Landmark},
  {id:'floral',name:'鲜花布置',desc:'一组花台',price:480,Icon:Flower2},
  {id:'car',name:'接运',desc:'同城单程示例',price:360,Icon:Car},
]
export const services=[...arrangements,...additions]
export const base=(name:string)=>name==='生态葬'?6400:name==='土葬'?11200:9600
export const estimate=(name:string,ids:string[])=>base(name)+services.reduce((sum,item)=>sum+(ids.includes(item.id)?item.price:0),0)

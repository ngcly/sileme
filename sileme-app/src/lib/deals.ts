export const goods={
  livery:{name:'八抬大轿',solo:80,duo:50,description:'无常专车外观 · 只换排场，不改车费。八位师傅负责抬，车负责堵。'},
  flowers:{name:'清明花束',solo:99,duo:69,description:'白菊与绿叶一束 · 北京城区示例点，含包装与配送。仅模拟，不发货。'}
} as const
export type Goods=keyof typeof goods
export const places=['青松园东门','河畔纪念园西门'] as const
export const startingCoins=100
export const windowMinutes=15
export const price=(sku:Goods,group:boolean)=>sku==='flowers'?'¥'+(group?goods.flowers.duo:goods.flowers.solo):(group?goods.livery.duo:goods.livery.solo)+' 枚纸币'
export interface FlowerOrder {
  id:string;cost:number;at:number;place?:number;state:'offered'|'confirmed'|'cancelled'
}
export interface Grant {
  cost:number;at:number;wear:boolean
}
export type DealAction=
  | {kind:'start';sku:Goods;token:string}
  | {kind:'single';sku:Goods}
  | {kind:'enter';token:string}
  | {kind:'renew';id:string;token:string}
  | {kind:'confirm'|'exit';id:string}
  | {kind:'wear';on:boolean}
  | {kind:'order';id:string;place:number}
  | {kind:'cancel';id:string}
export type Status='open'|'won'|'exit'|'timeout'|'unavailable'
export interface Progress {
  id:string;sku:Goods;status:Status;until:number;host:boolean;mine:boolean;other:boolean;paired:boolean
}
export interface DealsView {
  now:number;expires:number;hold:boolean;offer?:{sku:Goods;until:number}
  rounds:Progress[];skin?:Grant;orders:FlowerOrder[]
}

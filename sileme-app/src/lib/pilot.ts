import { isProgram,programs,type Program } from '@/mock/programs'
import type { Action, Setup, Show } from '@/lib/rehearsal'

export type Kind='family'|'rehearsal'|Program['id']
export type State='waiting'|'running'|'paused'|'closed'
export interface Participant {
  id:string
  alias:string
  slot:number
  muted:boolean
  online:boolean
}
export interface Post { id:string; from:string; text:string; pending:boolean; review?:boolean; petition?:boolean; rejected?:boolean; likes?:number; liked?:boolean }
export type Media='none'|'connecting'|'live'|'recovering'|'text'
export interface Summary {
  id:string; kind:Kind; owner:string; state:State; start:number; title:string
  seq:number; ends:number; count:number
}
export interface View extends Summary {
  scriptVersion:number; roundId:string; serverTime:number; eventId:string; type:string
  me:string; people:Participant[]; handoff?:string; media:Media; mic:boolean; interactive:boolean
  floating:boolean; messages:Post[]; blocked:string[]; counts:number[]; ballots:number[]
  encore?:{settledAt?:number;parts:number[];mine:number[];counts:number[];choice?:number;props:number[];featured?:string}
  crew?:import('@/lib/farewell').Crew
  individual:number; choice?:number; elapsed:number; show?:Show; bill?:import('@/lib/farewell').Projection; tokens:{id:string;slot:number;expires:number}[]
  offlineSince?:number; epoch:number; family?:string; circle?:string; scope:'invite'|'club'
}
export interface Report { id:string; room:string; by:string; target:string; reason:string; resolved:boolean }
export type Grant='club'|'1'|'2'
export interface Application { id:string; user:string; role:Grant; name:string }
export const switches={
  story:['首页剧情','隐藏首页的公文和剧情推荐，保留个人档案。'],
  stage:['虚拟专场','暂停新开场、重演和新入场，已在场的人可继续。'],
  rehearsal:['好友彩排','暂停新建、重演和新入场，保留本场协作。'],
  video:['家庭音视频','切换为图文，恢复后须由主持人重新确认开播。'],
  guard:['新增守护','继续执行生效计划，保留报平安和回执。'],
  family:['家庭协作','隐藏共建与办事资料，结束共建馆关联的场次。恢复后需另开场。'],
  trade:['新增交易','保留撤销、已开始的交付和退款。'],
} as const
export type Feature=keyof typeof switches
export type Holds=Partial<Record<Feature,boolean>>
export interface LobbyInfo {
  holds?:Holds; locked?:Holds; stageLimit?:number
  guardStats?:string[]
  user:string; alias:string; roles:Grant[]; admin:boolean; local:boolean; urls:string[]
  rooms:Summary[]; discover:Summary[]; applications:Application[]
  reports:Report[]; controls:Summary[]; audit:string[]; permitted:{id:string;name:string;roles:Grant[]}[]
  usage:{bytes:number;peak:number;minutes:number}
  saved?:Preferences
}
export interface Preferences { quiet:boolean; receipts:{day:string;choice:number;edition?:number}[] }
export type Command =
 | {op:'deal';me:string;action:import('@/lib/deals').DealAction}
 | {op:'care';data:import('@/lib/care').CareAction}
 | {op:'admin';code:string}
 | {op:'hold';key:Feature;paused:boolean;previous:boolean}
 | {op:'apply';role:Grant;name:string}
 | {op:'decide';id:string;yes:boolean}
 | {op:'rescind';user:string;role:Grant}
 | {op:'stop'|'resolve';id:string}
 | {op:'backup';data:Preferences;transfer?:string}
 | {op:'import';transfer:string}
 | {op:'create';kind:Kind;bill?:import('@/lib/farewell').PublicBill;family?:string;circle?:string;setup?:Setup;start?:number;club?:boolean;dress?:boolean}
 | {op:'join';id:string;token?:string;kind:Kind}
 | {op:'ticket';slot:number;token:string}
 | {op:'withdraw'|'remove'|'mute'|'pass'|'block'|'reject'|'approve'|'recall';target:string}
 | {op:'chat'|'report';text:string;target?:string}
 | {op:'gesture';index:number;text?:string}
 | {op:'completeLine';seat:number;pick:number}
 | {op:'react';pick:number}
 | {op:'applaud';target:string}
 | {op:'ballot';index:number}
 | {op:'seat';index:number}
 | {op:'offerLine';index:number;cue:string}
 | {op:'ruleLine';target:string;yes:boolean}
 | {op:'curtain'|'again'}
 | {op:'turn';index:number}
 | {op:'perform';action:Action;revision:number}
 | {op:'leave'|'begin'|'publish'|'text'|'pause'|'resume'|'finish'|'interactive'|'floating'|'mic'|'take'|'cancelPass'|'replay'|'erase'|'restart'}
export type Packet = Command & {requestId:string;room?:string;round?:string;version?:number}
export const isKind=(value:unknown):value is Kind=>value==='family'||value==='rehearsal'||isProgram(value)
export const labelsByKind:Record<Kind,string>={
  family:'家庭追思',rehearsal:'好友彩排',
  ...Object.fromEntries(programs.map(p=>[p.id,p.title])) as Record<Program['id'],string>,
  trial:'秦桧公堂',
}
export const states={waiting:'候场',running:'进行中',paused:'暂停',closed:'已结束'}
export const grants={club:'好友局与虚拟专场','1':'张建国家庭主持','2':'李秀英家庭主持'}
export const tributes=['致意','献花','点烛','鞠躬']

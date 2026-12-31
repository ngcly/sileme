import { BookOpen, Clapperboard, FlaskConical, Drama } from 'lucide-react'

const kinds = {
  practical: [BookOpen,'实用工具'],
  demo: [FlaskConical,'模拟示例'],
  fiction: [Drama,'虚构娱乐'],
  parody: [Clapperboard,'真假混编 · 仅供娱乐'],
} as const
export type Kind = keyof typeof kinds
export function visible(kind:Kind,quiet:boolean) {
  return kind==='practical' || kind==='demo' || (!quiet && (kind==='fiction' || kind==='parody'))
}
export function Mark({kind,note}:{kind:Kind;note?:string}){
  const [Icon,label] = kinds[kind]
  return <span className={'mark '+kind}><Icon size={14}/>{label}{note && ' · '+note}</span>
}

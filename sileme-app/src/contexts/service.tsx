import { useSession } from '@/services/session'
import { createContext, useContext, type ReactNode } from 'react'

type Phase='ready'|'pending'|'missed'|'proposal'|'review'|'working'|'done'
interface Consultation { area:number; phase:Phase; chosen:number[]; step:number; subject:number; quote:string; schedule:string; logs:string[]; situation:number }
export interface Receipt {id:string;kind:'预约'|'商城'|'协办';name:string;amount:number;lines:string[];date:string;withdrawn?:boolean}
export const initialConsultation:Consultation={area:0,phase:'ready',chosen:[0,2],step:0,subject:0,quote:'',schedule:'',logs:[],situation:0}

interface ServiceContextValue {
  receipts:Receipt[]
  storageError:boolean
  record:(receipt:Omit<Receipt,'date'|'id'>)=>string
  withdraw:(id:string)=>void
  consultation:Consultation
  updateConsultation:(change:Partial<Consultation>)=>void
  selectedDisposal: string
  setSelectedDisposal: (v: string) => void
  additionalServices: string[]
  toggleService: (s: string) => void
}

const ServiceContext = createContext<ServiceContextValue | null>(null)

export function ServiceProvider({ children }: { children: ReactNode }) {
  // A local walk-through cannot create a quote, supply credentials or advance a LAN order.
  const [consultation,setConsultation]=useSession('coordination-v1',initialConsultation)
  const [receipts,setReceipts,storageError]=useSession<Receipt[]>('receipts',[])
  function record(receipt:Omit<Receipt,'date'|'id'>){
    const id=Date.now().toString(36)
    setReceipts(list=>[{...receipt,id,date:new Date().toLocaleString('zh-CN')},...list])
    return id
  }
  const [selectedDisposal, setSelectedDisposal] = useSession('disposal','火化')
  const [additionalServices, setAdditionalServices] = useSession<string[]>('extras',[])

  const toggleService = (service: string) => {
    setAdditionalServices(prev =>
      prev.includes(service) ? prev.filter(s => s !== service) : [...prev, service]
    )
  }

  return (
    <ServiceContext.Provider value={{
      receipts,record,storageError,withdraw:id=>setReceipts(list=>list.map(r=>r.id===id?{...r,withdrawn:true}:r)),
      consultation,updateConsultation:change=>setConsultation(prev=>({...prev,...change})),
      selectedDisposal, setSelectedDisposal,
      additionalServices, toggleService,
    }}>
      {children}
    </ServiceContext.Provider>
  )
}

export function useService(): ServiceContextValue {
  const ctx = useContext(ServiceContext)
  if (!ctx) throw new Error('useService must be used within ServiceProvider')
  return ctx
}

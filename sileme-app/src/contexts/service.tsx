import { createContext, useContext, useState, type ReactNode } from 'react'

interface ServiceContextValue {
  selectedDisposal: string
  setSelectedDisposal: (v: string) => void
  additionalServices: string[]
  toggleService: (s: string) => void
}

const ServiceContext = createContext<ServiceContextValue | null>(null)

export function ServiceProvider({ children }: { children: ReactNode }) {
  const [selectedDisposal, setSelectedDisposal] = useState('火化')
  const [additionalServices, setAdditionalServices] = useState<string[]>([])

  const toggleService = (service: string) => {
    setAdditionalServices(prev =>
      prev.includes(service) ? prev.filter(s => s !== service) : [...prev, service]
    )
  }

  return (
    <ServiceContext.Provider value={{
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

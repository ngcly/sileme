import { createContext, useContext, useState, type ReactNode } from 'react'
import type { ChecklistItem, LegacyItem, EmergencyContact, Will, MedicalWish, FuneralPreference } from '@/types'
import { initialChecklistItems } from '@/mock/checklist'
import { initialLegacyItems } from '@/mock/legacy'
import { initialEmergencyContacts, initialWills } from '@/mock/contacts'

interface PlanningContextValue {
  // Checklist
  checklistItems: ChecklistItem[]
  setChecklistItems: React.Dispatch<React.SetStateAction<ChecklistItem[]>>

  // Emergency Contacts
  emergencyContacts: EmergencyContact[]
  setEmergencyContacts: React.Dispatch<React.SetStateAction<EmergencyContact[]>>
  contactFormOpen: boolean
  setContactFormOpen: (v: boolean) => void
  contactEditingId: string | null
  setContactEditingId: (v: string | null) => void
  contactForm: { name: string; relationship: string; phone: string; email: string; isPrimary: boolean }
  setContactForm: React.Dispatch<React.SetStateAction<{ name: string; relationship: string; phone: string; email: string; isPrimary: boolean }>>
  contactDeleteId: string | null
  setContactDeleteId: (v: string | null) => void
  openContactAdd: () => void
  openContactEdit: (c: EmergencyContact) => void
  handleContactSave: () => void
  handleContactDelete: (id: string) => void
  handleContactSetPrimary: (id: string) => void
  handleContactMoveUp: (id: string) => void

  // Wills
  wills: Will[]
  setWills: React.Dispatch<React.SetStateAction<Will[]>>
  willFormOpen: boolean
  setWillFormOpen: (v: boolean) => void
  willEditingId: string | null
  setWillEditingId: (v: string | null) => void
  willForm: { title: string; content: string }
  setWillForm: React.Dispatch<React.SetStateAction<{ title: string; content: string }>>
  willDeleteId: string | null
  setWillDeleteId: (v: string | null) => void
  willExpandId: string | null
  setWillExpandId: (v: string | null) => void
  willBlockchaining: string | null
  openWillAdd: () => void
  openWillEdit: (will: Will) => void
  handleWillSave: () => void
  handleWillDelete: (id: string) => void
  handleWillToggleActive: (id: string) => void
  handleWillBlockchain: (id: string) => void

  // Medical
  medicalWish: MedicalWish
  setMedicalWish: React.Dispatch<React.SetStateAction<MedicalWish>>
  medicalSaved: boolean
  handleMedicalSave: () => void

  // Funeral
  funeralPref: FuneralPreference
  setFuneralPref: React.Dispatch<React.SetStateAction<FuneralPreference>>
  funeralSaved: boolean
  handleFuneralSave: () => void
  funeralMusicGenerating: boolean
  funeralMusicSuggestions: string[]
  handleFuneralMusicAI: () => void

  // Legacy
  legacyItems: LegacyItem[]
  setLegacyItems: React.Dispatch<React.SetStateAction<LegacyItem[]>>
  legacyFormOpen: boolean
  setLegacyFormOpen: (v: boolean) => void
  legacyEditingId: string | null
  setLegacyEditingId: (v: string | null) => void
  legacyForm: Omit<LegacyItem, 'id'>
  setLegacyForm: React.Dispatch<React.SetStateAction<Omit<LegacyItem, 'id'>>>
  legacyDeleteId: string | null
  setLegacyDeleteId: (v: string | null) => void
  legacyFilter: string
  setLegacyFilter: (v: string) => void
  filteredLegacy: LegacyItem[]
  openLegacyAdd: () => void
  openLegacyEdit: (item: LegacyItem) => void
  handleLegacySave: () => void
  handleLegacyDelete: (id: string) => void
}

const PlanningContext = createContext<PlanningContextValue | null>(null)

export function PlanningProvider({ children }: { children: ReactNode }) {
  const today = new Date().toISOString().split('T')[0]

  // Checklist
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>(initialChecklistItems)

  // Emergency Contacts
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>(initialEmergencyContacts)
  const [contactFormOpen, setContactFormOpen] = useState(false)
  const [contactEditingId, setContactEditingId] = useState<string | null>(null)
  const [contactForm, setContactForm] = useState({ name: '', relationship: '', phone: '', email: '', isPrimary: false })
  const [contactDeleteId, setContactDeleteId] = useState<string | null>(null)

  // Wills
  const [wills, setWills] = useState<Will[]>(initialWills)
  const [willFormOpen, setWillFormOpen] = useState(false)
  const [willEditingId, setWillEditingId] = useState<string | null>(null)
  const [willForm, setWillForm] = useState({ title: '', content: '' })
  const [willDeleteId, setWillDeleteId] = useState<string | null>(null)
  const [willExpandId, setWillExpandId] = useState<string | null>(null)
  const [willBlockchaining, setWillBlockchaining] = useState<string | null>(null)

  // Medical
  const [medicalWish, setMedicalWish] = useState<MedicalWish>({
    cprWish: 'no',
    ventilatorWish: 'no',
    tubeFeedingWish: 'unsure',
    dialysisWish: 'no',
    organDonor: 'yes',
    painManagement: 'comfort',
    additionalNotes: '希望在家中安详离世，不希望过度治疗。',
  })
  const [medicalSaved, setMedicalSaved] = useState(false)

  // Funeral
  const [funeralPref, setFuneralPref] = useState<FuneralPreference>({
    bodyDisposal: '火化',
    ceremonyType: '告别仪式',
    religionType: '佛教',
    burialLocation: '北京八达岭陵园',
    coffinType: '实木',
    musicPreferences: '佛教音乐',
    flowerPreferences: '白菊',
    obituaryText: '张建国先生于2026年逝世，享年76岁...',
    budgetRange: '5-10万元',
    specialInstructions: '希望一切从简，亲友送别即可。',
  })
  const [funeralSaved, setFuneralSaved] = useState(false)
  const [funeralMusicGenerating, setFuneralMusicGenerating] = useState(false)
  const [funeralMusicSuggestions, setFuneralMusicSuggestions] = useState<string[]>([])

  // Legacy
  const [legacyItems, setLegacyItems] = useState<LegacyItem[]>(initialLegacyItems)
  const [legacyFormOpen, setLegacyFormOpen] = useState(false)
  const [legacyEditingId, setLegacyEditingId] = useState<string | null>(null)
  const [legacyForm, setLegacyForm] = useState<Omit<LegacyItem, 'id'>>({
    type: '社交账号', name: '', account: '', method: '指定继承人',
    notes: '', passwordHint: '', inheritTo: '',
  })
  const [legacyDeleteId, setLegacyDeleteId] = useState<string | null>(null)
  const [legacyFilter, setLegacyFilter] = useState('全部')

  // Contact handlers
  const openContactAdd = () => {
    setContactEditingId(null)
    setContactForm({ name: '', relationship: '', phone: '', email: '', isPrimary: false })
    setContactFormOpen(true)
  }

  const openContactEdit = (c: EmergencyContact) => {
    setContactEditingId(c.id)
    setContactForm({ name: c.name, relationship: c.relationship, phone: c.phone, email: c.email, isPrimary: c.isPrimary })
    setContactFormOpen(true)
  }

  const handleContactSave = () => {
    if (!contactForm.name.trim() || !contactForm.phone.trim()) return
    if (contactEditingId) {
      setEmergencyContacts(prev => prev.map(c => {
        if (c.id === contactEditingId) return { ...c, ...contactForm }
        if (contactForm.isPrimary) return { ...c, isPrimary: false }
        return c
      }))
    } else {
      const newContact: EmergencyContact = {
        id: String(Date.now()),
        ...contactForm,
        notifyOrder: emergencyContacts.length + 1,
      }
      setEmergencyContacts(prev =>
        contactForm.isPrimary
          ? [...prev.map(c => ({ ...c, isPrimary: false })), newContact]
          : [...prev, newContact]
      )
    }
    setContactFormOpen(false)
    setContactEditingId(null)
    setContactForm({ name: '', relationship: '', phone: '', email: '', isPrimary: false })
  }

  const handleContactDelete = (id: string) => {
    setEmergencyContacts(prev =>
      prev.filter(c => c.id !== id).map((c, i) => ({ ...c, notifyOrder: i + 1 }))
    )
    setContactDeleteId(null)
  }

  const handleContactSetPrimary = (id: string) => {
    setEmergencyContacts(prev => prev.map(c => ({ ...c, isPrimary: c.id === id })))
  }

  const handleContactMoveUp = (id: string) => {
    setEmergencyContacts(prev => {
      const idx = prev.findIndex(c => c.id === id)
      if (idx <= 0) return prev
      const next = [...prev]
      ;[next[idx - 1], next[idx]] = [next[idx], next[idx - 1]]
      return next.map((c, i) => ({ ...c, notifyOrder: i + 1 }))
    })
  }

  // Will handlers
  const openWillAdd = () => {
    setWillEditingId(null)
    setWillForm({ title: '', content: '' })
    setWillFormOpen(true)
  }

  const openWillEdit = (will: Will) => {
    setWillEditingId(will.id)
    setWillForm({ title: will.title, content: will.content })
    setWillFormOpen(true)
  }

  const handleWillSave = () => {
    if (!willForm.title.trim() || !willForm.content.trim()) return
    if (willEditingId) {
      setWills(prev => prev.map(w =>
        w.id === willEditingId ? { ...w, title: willForm.title, content: willForm.content, updatedAt: today } : w
      ))
    } else {
      setWills(prev => [...prev, {
        id: String(Date.now()),
        title: willForm.title,
        content: willForm.content,
        createdAt: today,
        updatedAt: today,
        isActive: prev.length === 0,
      }])
    }
    setWillFormOpen(false)
    setWillEditingId(null)
    setWillForm({ title: '', content: '' })
  }

  const handleWillDelete = (id: string) => {
    setWills(prev => {
      const next = prev.filter(w => w.id !== id)
      if (prev.find(w => w.id === id)?.isActive && next.length > 0) {
        next[0].isActive = true
      }
      return next
    })
    setWillDeleteId(null)
  }

  const handleWillToggleActive = (id: string) => {
    setWills(prev => prev.map(w => ({ ...w, isActive: w.id === id })))
  }

  const handleWillBlockchain = (id: string) => {
    setWillBlockchaining(id)
    setWills(prev => prev.map(w => w.id === id ? { ...w, blockchainStatus: 'pending' } : w))
    setTimeout(() => {
      const hash = '0x' + Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join('') + '...'
      setWills(prev => prev.map(w => w.id === id ? { ...w, blockchainStatus: 'verified', blockchainTxHash: hash } : w))
      setWillBlockchaining(null)
    }, 2000)
  }

  // Medical / Funeral handlers
  const handleMedicalSave = () => {
    setMedicalSaved(true)
    setTimeout(() => setMedicalSaved(false), 2000)
  }

  const handleFuneralSave = () => {
    setFuneralSaved(true)
    setTimeout(() => setFuneralSaved(false), 2000)
  }

  const handleFuneralMusicAI = () => {
    setFuneralMusicGenerating(true)
    setFuneralMusicSuggestions([])
    setTimeout(() => {
      setFuneralMusicSuggestions(['《高山流水》古琴独奏', '《送别》李叔同词·弘一法师', '《梁祝》小提琴协奏曲'])
      setFuneralMusicGenerating(false)
    }, 1800)
  }

  // Legacy handlers
  const openLegacyAdd = () => {
    setLegacyEditingId(null)
    setLegacyForm({ type: '社交账号', name: '', account: '', method: '指定继承人', notes: '', passwordHint: '', inheritTo: '' })
    setLegacyFormOpen(true)
  }

  const openLegacyEdit = (item: LegacyItem) => {
    setLegacyEditingId(item.id)
    setLegacyForm({ type: item.type, name: item.name, account: item.account, method: item.method, notes: item.notes ?? '', passwordHint: item.passwordHint ?? '', inheritTo: item.inheritTo ?? '' })
    setLegacyFormOpen(true)
  }

  const handleLegacySave = () => {
    if (!legacyForm.name.trim() || !legacyForm.account.trim()) return
    if (legacyEditingId) {
      setLegacyItems(prev => prev.map(i => i.id === legacyEditingId ? { ...i, ...legacyForm } : i))
    } else {
      setLegacyItems(prev => [...prev, { id: String(Date.now()), ...legacyForm }])
    }
    setLegacyFormOpen(false)
    setLegacyEditingId(null)
  }

  const handleLegacyDelete = (id: string) => {
    setLegacyItems(prev => prev.filter(i => i.id !== id))
    setLegacyDeleteId(null)
  }

  const filteredLegacy = legacyFilter === '全部'
    ? legacyItems
    : legacyItems.filter(i => i.type === legacyFilter)

  return (
    <PlanningContext.Provider value={{
      checklistItems, setChecklistItems,
      emergencyContacts, setEmergencyContacts,
      contactFormOpen, setContactFormOpen,
      contactEditingId, setContactEditingId,
      contactForm, setContactForm,
      contactDeleteId, setContactDeleteId,
      openContactAdd, openContactEdit,
      handleContactSave, handleContactDelete,
      handleContactSetPrimary, handleContactMoveUp,
      wills, setWills,
      willFormOpen, setWillFormOpen,
      willEditingId, setWillEditingId,
      willForm, setWillForm,
      willDeleteId, setWillDeleteId,
      willExpandId, setWillExpandId,
      willBlockchaining,
      openWillAdd, openWillEdit,
      handleWillSave, handleWillDelete,
      handleWillToggleActive, handleWillBlockchain,
      medicalWish, setMedicalWish,
      medicalSaved, handleMedicalSave,
      funeralPref, setFuneralPref,
      funeralSaved, handleFuneralSave,
      funeralMusicGenerating, funeralMusicSuggestions, handleFuneralMusicAI,
      legacyItems, setLegacyItems,
      legacyFormOpen, setLegacyFormOpen,
      legacyEditingId, setLegacyEditingId,
      legacyForm, setLegacyForm,
      legacyDeleteId, setLegacyDeleteId,
      legacyFilter, setLegacyFilter,
      filteredLegacy,
      openLegacyAdd, openLegacyEdit,
      handleLegacySave, handleLegacyDelete,
    }}>
      {children}
    </PlanningContext.Provider>
  )
}

export function usePlanning(): PlanningContextValue {
  const ctx = useContext(PlanningContext)
  if (!ctx) throw new Error('usePlanning must be used within PlanningProvider')
  return ctx
}

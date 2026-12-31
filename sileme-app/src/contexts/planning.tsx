import { wishes, storeWishes } from '@/services/wishes'
import { usePlanDraft } from '@/services/planDraft'
import { dateKey } from '@/services/local'
import { createContext, useContext, useState, type ReactNode } from 'react'
import type {
  ChecklistItem,
  EmergencyContact,
  FuneralPreference,
  LegacyItem,
  MedicalWish,
  Will,
} from '@/types'
import { planningRepository } from '@/services/planningRepository'

export type ContactDraft = Omit<EmergencyContact, 'id' | 'notifyOrder'>
export type WillDraft = Pick<Will, 'title' | 'content'>
export type LegacyDraft = Omit<LegacyItem, 'id'>

interface PlanningContextValue {
  savingWishes:boolean
  wishError:boolean
  keepWishes:(keep:boolean)=>void
  // Checklist
  checklistItems: ChecklistItem[]
  setChecklistItems: React.Dispatch<React.SetStateAction<ChecklistItem[]>>

  // Emergency Contacts
  emergencyContacts: EmergencyContact[]
  saveContact: (draft: ContactDraft, editingId: string | null) => void
  deleteContact: (id: string) => void
  setPrimaryContact: (id: string) => void
  moveContactUp: (id: string) => void

  // Wills
  wills: Will[]
  saveWill: (draft: WillDraft, editingId: string | null) => void
  deleteWill: (id: string) => void
  setActiveWill: (id: string) => void
  medical: ReturnType<typeof usePlanDraft<MedicalWish>>
  funeral: ReturnType<typeof usePlanDraft<FuneralPreference>>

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

  // Legacy
  legacyItems: LegacyItem[]
  saveLegacyItem: (draft: LegacyDraft, editingId: string | null) => void
  deleteLegacyItem: (id: string) => void
}

const PlanningContext = createContext<PlanningContextValue | null>(null)

// Note: Keeps only cross-page domain state; form/modal UI state lives inside each page.
// See .agents/notes/implemented/architecture/2026-12-28-planning-context-and-repository-seam.md
export function PlanningProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(() => planningRepository.loadInitialSnapshot())
  const today = dateKey()

  const [stored]=useState(wishes)
  const [savingWishes,keep]=useState(!!stored)
  const [wishError,fail]=useState(false)
  const [checklistItems, updateItems] = useState<ChecklistItem[]>(stored??initial.checklistItems)
  const setChecklistItems:PlanningContextValue['setChecklistItems']=change=>{
    const next=typeof change==='function'?change(checklistItems):change
    updateItems(next)
    if(savingWishes)fail(!storeWishes(next))
  }
  const keepWishes=(on:boolean)=>{
    const ok=storeWishes(on?checklistItems:null)
    fail(!ok)
    if(ok)keep(on)
  }
  const [emergencyContacts, setEmergencyContacts] = useState<EmergencyContact[]>(initial.emergencyContacts)
  const [wills, setWills] = useState<Will[]>(initial.wills)
  const medical = usePlanDraft('medical',initial.medicalWish)
  const funeral = usePlanDraft('funeral',initial.funeralPref)
  const [legacyItems, setLegacyItems] = useState<LegacyItem[]>(initial.legacyItems)

  const saveContact = (draft: ContactDraft, editingId: string | null) => {
    if (!draft.name.trim() || !draft.phone.trim()) return
    if (editingId) {
      setEmergencyContacts((prev) =>
        prev.map((c) => {
          if (c.id === editingId) return { ...c, ...draft }
          if (draft.isPrimary) return { ...c, isPrimary: false }
          return c
        }),
      )
    } else {
      setEmergencyContacts((prev) => {
        const newContact: EmergencyContact = {
          id: String(Date.now()),
          ...draft,
          notifyOrder: prev.length + 1,
        }
        return draft.isPrimary
          ? [...prev.map((c) => ({ ...c, isPrimary: false })), newContact]
          : [...prev, newContact]
      })
    }
  }

  const deleteContact = (id: string) => {
    setEmergencyContacts((prev) =>
      prev.filter((c) => c.id !== id).map((c, i) => ({ ...c, notifyOrder: i + 1 })),
    )
  }

  const setPrimaryContact = (id: string) => {
    setEmergencyContacts((prev) => prev.map((c) => ({ ...c, isPrimary: c.id === id })))
  }

  const moveContactUp = (id: string) => {
    setEmergencyContacts((prev) => {
      const idx = prev.findIndex((c) => c.id === id)
      if (idx <= 0) return prev
      const next = [...prev]
      ;[next[idx - 1], next[idx]] = [next[idx], next[idx - 1]]
      return next.map((c, i) => ({ ...c, notifyOrder: i + 1 }))
    })
  }

  const saveWill = (draft: WillDraft, editingId: string | null) => {
    if (!draft.title.trim() || !draft.content.trim()) return
    if (editingId) {
      setWills((prev) =>
        prev.map((w) =>
          w.id === editingId ? { ...w, title: draft.title, content: draft.content, updatedAt: today } : w,
        ),
      )
    } else {
      setWills((prev) => [
        ...prev,
        {
          id: String(Date.now()),
          title: draft.title,
          content: draft.content,
          createdAt: today,
          updatedAt: today,
          isActive: prev.length === 0,
        },
      ])
    }
  }

  const deleteWill = (id: string) => {
    setWills((prev) => {
      const next = prev.filter((w) => w.id !== id)
      if (prev.find((w) => w.id === id)?.isActive && next.length > 0) {
        next[0] = { ...next[0], isActive: true }
      }
      return next
    })
  }

  const setActiveWill = (id: string) => {
    setWills((prev) => prev.map((w) => ({ ...w, isActive: w.id === id })))
  }

  const saveLegacyItem = (draft: LegacyDraft, editingId: string | null) => {
    if (!draft.name.trim() || !draft.account.trim()) return
    if (editingId) {
      setLegacyItems((prev) => prev.map((i) => (i.id === editingId ? { ...i, ...draft } : i)))
    } else {
      setLegacyItems((prev) => [...prev, { id: String(Date.now()), ...draft }])
    }
  }

  const deleteLegacyItem = (id: string) => {
    setLegacyItems((prev) => prev.filter((i) => i.id !== id))
  }

  return (
    <PlanningContext.Provider
      value={{
        checklistItems,savingWishes,keepWishes,wishError,
        setChecklistItems,
        emergencyContacts,
        saveContact,
        deleteContact,
        setPrimaryContact,
        moveContactUp,
        wills,
        saveWill,
        deleteWill,
        setActiveWill,
        medical, funeral,
        medicalWish:medical.value, setMedicalWish:medical.setValue, medicalSaved:medical.done, handleMedicalSave:medical.save,
        funeralPref:funeral.value, setFuneralPref:funeral.setValue, funeralSaved:funeral.done, handleFuneralSave:funeral.save,
        legacyItems,
        saveLegacyItem,
        deleteLegacyItem,
      }}
    >
      {children}
    </PlanningContext.Provider>
  )
}

export function usePlanning(): PlanningContextValue {
  const ctx = useContext(PlanningContext)
  if (!ctx) throw new Error('usePlanning must be used within PlanningProvider')
  return ctx
}

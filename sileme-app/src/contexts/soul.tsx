import { pilot } from '@/services/care'
import { readLocal,saveLocal } from '@/services/local'
import { useSession } from '@/services/session'
import { useNavigation } from '@/contexts/navigation'
import { createContext, useContext, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import type { Memorial, FamilyMember } from '@/types'
import { initialHallId } from '@/services/hallEntry'
import { initialMemorials } from '@/mock/memorials'
import { initialFamilyMembers } from '@/mock/soul'
import { LEGACY_TYPES, LEGACY_METHODS, LEGACY_TYPE_META } from '@/mock/legacy'

interface SoulContextValue {
  // Memorials
  memorials: Memorial[]
  savePerson:(person:Memorial)=>void
  milestones:Record<string,{year:string;event:string;id:string}[]>
  updateMilestones:React.Dispatch<React.SetStateAction<SoulContextValue['milestones']>>
  storageError:boolean
  selectedMemorialId: string
  setSelectedMemorialId: (id: string) => void
  memorialInviteId: string | null
  setMemorialInviteId: (v: string | null) => void
  memorialInviteDone: string[]
  setMemorialInviteDone: React.Dispatch<React.SetStateAction<string[]>>

  // Family Tree
  familyMembers: FamilyMember[]
  setFamilyMembers: React.Dispatch<React.SetStateAction<FamilyMember[]>>
  aiGenerating: boolean
  showAddMember: boolean
  setShowAddMember: (v: boolean) => void
  newMemberName: string
  setNewMemberName: (v: string) => void
  newMemberRelation: string
  setNewMemberRelation: (v: string) => void
  handleAiGenerate: () => void
  handleAddFamilyMember: () => void


  // Legacy constants
  LEGACY_TYPES: string[]
  LEGACY_METHODS: string[]
  LEGACY_TYPE_META: Record<string, { emoji: string; color: string; bg: string }>
}

const SoulContext = createContext<SoulContextValue | null>(null)

export function SoulProvider({ children }: { children: ReactNode }) {
  // Memorials
  const [people,update,failed]=useSession('people',initialMemorials)
  const memorials=pilot?initialMemorials:people
  const [milestones,updateMilestones,failedEvents]=useSession<SoulContextValue['milestones']>('milestones',{})
  const [selectedMemorialId, select] = useState(()=>initialHallId ??
    memorials.find(m=>!pilot&&m.id===readLocal('last-hall',''))?.id??memorials[0]?.id??'')
  const switching=useRef('')
  const setSelectedMemorialId=(id:string)=>{
    if(!memorials.some(m=>m.id===id))return
    select(id)
    if(!pilot)saveLocal('last-hall',id)
    // A switch closes the whole picker stack. The underlying scene still points at the previous person.
    if(currentPage==='theater'&&history.state?.silemeV2?.leaf==='people'){
      switching.current=id
    }
  }
  const {currentPage,room,invalid}=useNavigation()
  useLayoutEffect(()=>{
    const restore=()=>{
      const url=new URL(location.href)
      const id=switching.current||url.searchParams.get('hall')||url.searchParams.get('memorial')
      if(switching.current){
        url.searchParams.set(url.searchParams.has('hall')?'hall':'memorial',switching.current)
        history.replaceState(history.state,'',url)
        switching.current=''
      }
      if (id && memorials.some(m=>m.id===id)) select(id)
    }
    window.addEventListener('popstate',restore)
    return ()=>window.removeEventListener('popstate',restore)
  },[memorials])
  useLayoutEffect(()=>{
    if (invalid || (currentPage!=='theater' && room!=='family')) return
    const url=new URL(location.href)
    url.searchParams.set(url.searchParams.has('hall')?'hall':'memorial',selectedMemorialId)
    history.replaceState(history.state,'',url)
  },[currentPage,room,invalid,selectedMemorialId])
  const [memorialInviteId, setMemorialInviteId] = useState<string | null>(null)
  const [memorialInviteDone, setMemorialInviteDone] = useState<string[]>([])

  // Family Tree
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(initialFamilyMembers)
  const [aiGenerating, setAiGenerating] = useState(false)
  const [showAddMember, setShowAddMember] = useState(false)
  const [newMemberName, setNewMemberName] = useState('')
  const [newMemberRelation, setNewMemberRelation] = useState('')


  const handleAiGenerate = () => {
    setAiGenerating(true)
    setTimeout(() => setAiGenerating(false), 2000)
  }

  const handleAddFamilyMember = () => {
    if (!newMemberName.trim()) return
    const gen = Number(newMemberRelation) || 3
    setFamilyMembers(prev => [...prev, {
      id: String(Date.now()),
      name: newMemberName.trim(),
      relation: '家庭成员',
      generation: gen,
    }])
    setNewMemberName('')
    setNewMemberRelation('')
    setShowAddMember(false)
  }


  return (
    <SoulContext.Provider value={{
      memorials, milestones,updateMilestones,storageError:failed||failedEvents,
      savePerson:person=>{if(!pilot)update(list=>list.map(m=>m.id===person.id?person:m))},
      selectedMemorialId, setSelectedMemorialId,
      memorialInviteId, setMemorialInviteId,
      memorialInviteDone, setMemorialInviteDone,
      familyMembers, setFamilyMembers,
      aiGenerating,
      showAddMember, setShowAddMember,
      newMemberName, setNewMemberName,
      newMemberRelation, setNewMemberRelation,
      handleAiGenerate, handleAddFamilyMember,
      LEGACY_TYPES, LEGACY_METHODS, LEGACY_TYPE_META,
    }}>
      {children}
    </SoulContext.Provider>
  )
}

export function useSoul(): SoulContextValue {
  const ctx = useContext(SoulContext)
  if (!ctx) throw new Error('useSoul must be used within SoulProvider')
  return ctx
}

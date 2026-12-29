import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Memorial, FamilyMember } from '@/types'
import { initialHallId } from '@/services/hallEntry'
import { initialMemorials } from '@/mock/memorials'
import { initialFamilyMembers, initialBarrageMessages } from '@/mock/soul'
import { LEGACY_TYPES, LEGACY_METHODS, LEGACY_TYPE_META } from '@/mock/legacy'

interface SoulContextValue {
  // Memorials
  memorials: Memorial[]
  selectedMemorialId: string
  setSelectedMemorialId: (id: string) => void
  memorialInviteId: string | null
  setMemorialInviteId: (v: string | null) => void
  memorialInviteDone: string[]
  setMemorialInviteDone: React.Dispatch<React.SetStateAction<string[]>>

  // Soul Match
  matchState: 'idle' | 'searching' | 'matched'
  setMatchState: React.Dispatch<React.SetStateAction<'idle' | 'searching' | 'matched'>>
  handleSoulMatch: () => void

  // Eco Game
  treePoints: number
  setTreePoints: React.Dispatch<React.SetStateAction<number>>
  waterCooldown: boolean
  handleWaterTree: () => void
  getTreeStage: (pts: number) => { emoji: string; name: string; next: number | null; color: string }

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

  // Memorial Online
  barrageInput: string
  setBarrageInput: (v: string) => void
  barrageMessages: string[]
  candleCount: number
  setCandleCount: React.Dispatch<React.SetStateAction<number>>
  flowerCount: number
  setFlowerCount: React.Dispatch<React.SetStateAction<number>>
  handleSendBarrage: () => void

  // Legacy constants
  LEGACY_TYPES: string[]
  LEGACY_METHODS: string[]
  LEGACY_TYPE_META: Record<string, { emoji: string; color: string; bg: string }>
}

const SoulContext = createContext<SoulContextValue | null>(null)

export function SoulProvider({ children }: { children: ReactNode }) {
  // Memorials
  const [memorials] = useState<Memorial[]>(initialMemorials)
  const [selectedMemorialId, setSelectedMemorialId] = useState(initialHallId ?? initialMemorials[0]?.id ?? '')
  const [memorialInviteId, setMemorialInviteId] = useState<string | null>(null)
  const [memorialInviteDone, setMemorialInviteDone] = useState<string[]>([])

  // Soul Match
  const [matchState, setMatchState] = useState<'idle' | 'searching' | 'matched'>('idle')

  // Eco Game
  const [treePoints, setTreePoints] = useState(280)
  const [waterCooldown, setWaterCooldown] = useState(false)

  // Family Tree
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(initialFamilyMembers)
  const [aiGenerating, setAiGenerating] = useState(false)
  const [showAddMember, setShowAddMember] = useState(false)
  const [newMemberName, setNewMemberName] = useState('')
  const [newMemberRelation, setNewMemberRelation] = useState('')

  // Memorial Online
  const [barrageInput, setBarrageInput] = useState('')
  const [barrageMessages, setBarrageMessages] = useState<string[]>(initialBarrageMessages)
  const [candleCount, setCandleCount] = useState(42)
  const [flowerCount, setFlowerCount] = useState(28)

  const handleSoulMatch = () => {
    setMatchState('searching')
    setTimeout(() => setMatchState('matched'), 2200)
  }

  const handleWaterTree = () => {
    setTreePoints(prev => prev + 50)
    setWaterCooldown(true)
    setTimeout(() => setWaterCooldown(false), 5000)
  }

  const getTreeStage = (pts: number) => {
    if (pts < 100) return { emoji: '🌱', name: '萌芽期', next: 100, color: 'text-green-400' }
    if (pts < 300) return { emoji: '🌿', name: '生长期', next: 300, color: 'text-green-500' }
    if (pts < 600) return { emoji: '🌳', name: '茁壮期', next: 600, color: 'text-green-600' }
    if (pts < 1000) return { emoji: '🌲', name: '成熟期', next: 1000, color: 'text-emerald-600' }
    return { emoji: '🎋', name: '参天古树', next: null, color: 'text-teal-600' }
  }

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

  const handleSendBarrage = () => {
    if (barrageInput.trim()) {
      setBarrageMessages(prev => [...prev, barrageInput.trim()])
      setBarrageInput('')
    }
  }

  return (
    <SoulContext.Provider value={{
      memorials,
      selectedMemorialId, setSelectedMemorialId,
      memorialInviteId, setMemorialInviteId,
      memorialInviteDone, setMemorialInviteDone,
      matchState, setMatchState, handleSoulMatch,
      treePoints, setTreePoints,
      waterCooldown, handleWaterTree, getTreeStage,
      familyMembers, setFamilyMembers,
      aiGenerating,
      showAddMember, setShowAddMember,
      newMemberName, setNewMemberName,
      newMemberRelation, setNewMemberRelation,
      handleAiGenerate, handleAddFamilyMember,
      barrageInput, setBarrageInput,
      barrageMessages,
      candleCount, setCandleCount,
      flowerCount, setFlowerCount,
      handleSendBarrage,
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

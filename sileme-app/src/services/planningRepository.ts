import type {
  ChecklistItem,
  EmergencyContact,
  FuneralPreference,
  LegacyItem,
  MedicalWish,
  Will,
} from '@/types'
import { initialChecklistItems } from '@/mock/checklist'
import { initialEmergencyContacts, initialWills } from '@/mock/contacts'
import { initialLegacyItems } from '@/mock/legacy'

export interface PlanningSnapshot {
  checklistItems: ChecklistItem[]
  emergencyContacts: EmergencyContact[]
  wills: Will[]
  medicalWish: MedicalWish
  funeralPref: FuneralPreference
  legacyItems: LegacyItem[]
}

export interface PlanningRepository {
  loadInitialSnapshot: () => PlanningSnapshot
}

const DEFAULT_MEDICAL_WISH: MedicalWish = {
  cprWish: 'no',
  ventilatorWish: 'no',
  tubeFeedingWish: 'unsure',
  dialysisWish: 'no',
  organDonor: 'yes',
  painManagement: 'comfort',
  additionalNotes: '希望在家中安详离世，不希望过度治疗。',
}

const DEFAULT_FUNERAL_PREF: FuneralPreference = {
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
}

// Note: Persistence seam for future localStorage / Supabase integration —
// see .agents/notes/implemented/architecture/2026-12-28-planning-context-and-repository-seam.md
export const planningRepository: PlanningRepository = {
  loadInitialSnapshot: () => ({
    checklistItems: initialChecklistItems,
    emergencyContacts: initialEmergencyContacts,
    wills: initialWills,
    medicalWish: DEFAULT_MEDICAL_WISH,
    funeralPref: DEFAULT_FUNERAL_PREF,
    legacyItems: initialLegacyItems,
  }),
}

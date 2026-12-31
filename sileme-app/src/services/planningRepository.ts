import type {
  ChecklistItem,
  EmergencyContact,
  FuneralPreference,
  LegacyItem,
  MedicalWish,
  Will,
} from '@/types'
import { initialChecklistItems } from '@/mock/checklist'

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
  cprWish: '',
  ventilatorWish: '',
  tubeFeedingWish: '',
  dialysisWish: '',
  organDonor: '',
  painManagement: '',
  additionalNotes: '',
}

const DEFAULT_FUNERAL_PREF: FuneralPreference = {
  bodyDisposal: '',
  ceremonyType: '',
  religionType: '',
  burialLocation: '',
  coffinType: '',
  musicPreferences: '',
  flowerPreferences: '',
  obituaryText: '',
  budgetRange: '',
  specialInstructions: '',
}

// Note: Persistence seam for future localStorage / Supabase integration —
// see .agents/notes/implemented/architecture/2026-12-28-planning-context-and-repository-seam.md
export const planningRepository: PlanningRepository = {
  loadInitialSnapshot: () => ({
    checklistItems: initialChecklistItems,
    emergencyContacts: [],
    wills: [],
    medicalWish: DEFAULT_MEDICAL_WISH,
    funeralPref: DEFAULT_FUNERAL_PREF,
    legacyItems: [],
  }),
}

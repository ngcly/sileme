import { initialMemorials } from '@/mock/memorials'

// Deep links only identify a known local memorial. Never substitute a different person.
const requestedId = new URLSearchParams(window.location.search).get('hall')
export const initialHallId = initialMemorials.find(m => m.id === requestedId)?.id

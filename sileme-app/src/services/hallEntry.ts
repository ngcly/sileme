import { initialMemorials } from '@/mock/memorials'

// Deep links only identify a known local memorial. Never substitute a different person.
const params = new URLSearchParams(location.search)
const requestedId = params.get('hall') ?? params.get('memorial')
export const initialHallId = initialMemorials.find(m => m.id === requestedId)?.id

export type ServiceType = 'perm' | 'color' | 'cut' | 'treatment'

export const SERVICE_LABELS: Record<ServiceType, string> = {
  perm: '펌',
  color: '염색',
  cut: '커트',
  treatment: '트리트먼트',
}

export const SERVICE_DURATION: Record<ServiceType, number> = {
  perm: 90,
  color: 80,
  cut: 40,
  treatment: 60,
}

export const SERVICE_WAIT: Record<ServiceType, number> = {
  perm: 40,
  color: 35,
  cut: 0,
  treatment: 20,
}

export interface Appointment {
  id: string
  clientName: string
  serviceType: ServiceType
  startTime: number
  durationMinutes: number
  waitMinutes: number
}

export interface WaitSession {
  appointmentId: string
  stylistId: string
  clientName: string
  waitMinutes: number
  startedAtMinutes: number
}

export interface Stylist {
  id: string
  name: string
  color: string
  appointments: Appointment[]
}

export interface NailSlot {
  id: string
  startMinutes: number
  durationMinutes: number
  clientName?: string
  status: 'available' | 'occupied' | 'matched'
  matchedFrom?: string
}

export interface NailArtist {
  id: string
  name: string
  slots: NailSlot[]
}

export interface MatchResult {
  stylistId: string
  stylistName: string
  clientName: string
  nailSlotId: string
  nailStartTime: number
  nailEndTime: number
}

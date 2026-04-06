import { NailSlot, WaitSession, MatchResult, Stylist, NailArtist } from './types'

/**
 * 대기 시작 시간 이후 첫 번째 가용 네일 슬롯 찾기
 */
export function findAvailableNailSlot(
  waitSession: WaitSession,
  nailArtist: NailArtist,
): NailSlot | null {
  const waitStart = waitSession.startedAtMinutes

  return nailArtist.slots.find(slot => {
    if (slot.status !== 'available') return false
    return slot.startMinutes >= waitStart
  }) ?? null
}

/**
 * 매칭 수행: NailArtist slots 업데이트 후 MatchResult 반환
 */
export function matchNailSlot(
  waitSession: WaitSession,
  stylist: Stylist,
  nailArtist: NailArtist,
): { updatedSlots: NailSlot[]; match: MatchResult | null } {
  const slot = findAvailableNailSlot(waitSession, nailArtist)
  if (!slot) return { updatedSlots: nailArtist.slots, match: null }

  const updatedSlots = nailArtist.slots.map(s =>
    s.id === slot.id
      ? { ...s, status: 'matched' as const, clientName: waitSession.clientName, matchedFrom: waitSession.appointmentId }
      : s
  )

  const match: MatchResult = {
    stylistId: stylist.id,
    stylistName: stylist.name,
    clientName: waitSession.clientName,
    nailSlotId: slot.id,
    nailStartTime: slot.startMinutes,
    nailEndTime: slot.startMinutes + slot.durationMinutes,
  }

  return { updatedSlots, match }
}

export function getCurrentAppointment(stylist: Stylist, currentMinutes: number) {
  return stylist.appointments.find(
    appt => appt.startTime <= currentMinutes && appt.startTime + appt.durationMinutes > currentMinutes
  ) ?? null
}

export function getNextAppointment(stylist: Stylist, currentMinutes: number) {
  return stylist.appointments
    .filter(appt => appt.startTime > currentMinutes)
    .sort((a, b) => a.startTime - b.startTime)[0] ?? null
}

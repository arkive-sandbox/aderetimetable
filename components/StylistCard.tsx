'use client'
import { Stylist, Appointment, SERVICE_LABELS } from '@/lib/types'
import { minutesToTime } from '@/lib/dummy-data'
import { getCurrentAppointment, getNextAppointment } from '@/lib/scheduler'

interface Props {
  stylist: Stylist
  currentMinutes: number
  activeWait: boolean
  nailBusy: boolean
  onWaitStart: (stylistId: string, appointment: Appointment, waitMinutes: number) => void
}

export default function StylistCard({ stylist, currentMinutes, activeWait, nailBusy, onWaitStart }: Props) {
  const current = getCurrentAppointment(stylist, currentMinutes)
  const next = getNextAppointment(stylist, currentMinutes)
  const canWait = current && current.waitMinutes > 0 && !activeWait

  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-5 transition-all ${activeWait ? 'ring-2 ring-emerald-400' : ''}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-full ${stylist.color} flex items-center justify-center text-white font-bold text-sm`}>
          {stylist.name[0]}
        </div>
        <div>
          <p className="font-bold text-gray-900">{stylist.name}</p>
          <p className="text-xs text-gray-400">헤어 디자이너</p>
        </div>
        {activeWait && (
          <span className="ml-auto text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-medium">
            대기중
          </span>
        )}
      </div>

      {current ? (
        <div className="bg-gray-50 rounded-xl p-3 mb-3">
          <p className="text-xs text-gray-400 mb-1">현재 시술</p>
          <p className="font-semibold text-gray-900">{current.clientName}</p>
          <p className="text-sm text-gray-500">
            {SERVICE_LABELS[current.serviceType]} ·{' '}
            {minutesToTime(current.startTime)} ~ {minutesToTime(current.startTime + current.durationMinutes)}
          </p>
          {current.waitMinutes > 0 && (
            <p className="text-xs text-amber-600 mt-1">
              ⏱ 약 대기 {current.waitMinutes}분 발생
            </p>
          )}
        </div>
      ) : (
        <div className="bg-gray-50 rounded-xl p-3 mb-3 text-center text-sm text-gray-400">
          현재 시술 없음
        </div>
      )}

      {next && (
        <p className="text-xs text-gray-400 mb-3">
          다음: {next.clientName} ({minutesToTime(next.startTime)}, {SERVICE_LABELS[next.serviceType]})
        </p>
      )}

      {canWait && (
        <button
          onClick={() => !nailBusy && onWaitStart(stylist.id, current, current.waitMinutes)}
          disabled={nailBusy}
          className={`w-full font-semibold rounded-xl py-2.5 text-sm transition-colors ${
            nailBusy
              ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
              : 'bg-amber-400 hover:bg-amber-500 text-white'
          }`}
        >
          {nailBusy ? '네일 시술 중 (대기 불가)' : `대기 시작 (${current.waitMinutes}분) → 네일 매칭`}
        </button>
      )}

      <div className="mt-4 space-y-1">
        <p className="text-xs text-gray-400 font-medium">오늘 스케줄</p>
        {stylist.appointments.map(appt => {
          const isPast = appt.startTime < currentMinutes && appt.startTime + appt.durationMinutes <= currentMinutes
          const isCurrent = appt.startTime <= currentMinutes && appt.startTime + appt.durationMinutes > currentMinutes
          return (
            <div
              key={appt.id}
              className={`flex justify-between text-xs rounded px-2 py-1 ${
                isCurrent ? 'bg-amber-50 text-amber-700 font-semibold' :
                isPast ? 'opacity-30 line-through text-gray-400' : 'text-gray-500'
              }`}
            >
              <span>{minutesToTime(appt.startTime)}</span>
              <span>{appt.clientName}</span>
              <span>{SERVICE_LABELS[appt.serviceType]}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

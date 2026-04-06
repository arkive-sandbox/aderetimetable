'use client'
import { MatchResult } from '@/lib/types'
import { minutesToTime } from '@/lib/dummy-data'

interface Props {
  matches: MatchResult[]
  onDismiss: (nailSlotId: string) => void
}

export default function MatchAlert({ matches, onDismiss }: Props) {
  if (matches.length === 0) return null

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm">
      {matches.map(match => (
        <div
          key={match.nailSlotId}
          className="bg-white border-l-4 border-emerald-500 rounded-lg shadow-lg p-4 flex items-start gap-3"
        >
          <span className="text-2xl">💅</span>
          <div className="flex-1">
            <p className="font-bold text-gray-900">{match.clientName} 고객님</p>
            <p className="text-sm text-gray-600">
              네일 예약 완료!{' '}
              <span className="font-semibold text-emerald-600">
                {minutesToTime(match.nailStartTime)} ~ {minutesToTime(match.nailEndTime)}
              </span>
            </p>
            <p className="text-xs text-gray-400 mt-1">
              {match.stylistName} 디자이너 시술 대기 중 → 네일 받으러 가세요 ✨
            </p>
          </div>
          <button
            onClick={() => onDismiss(match.nailSlotId)}
            className="text-gray-400 hover:text-gray-600 text-lg leading-none"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  )
}

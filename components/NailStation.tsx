import { NailArtist } from '@/lib/types'
import { minutesToTime } from '@/lib/dummy-data'

interface Props {
  nailArtist: NailArtist
  currentMinutes: number
}

export default function NailStation({ nailArtist, currentMinutes }: Props) {
  const upcoming = nailArtist.slots
    .filter(s => s.startMinutes >= currentMinutes - 30)
    .slice(0, 6)

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-pink-400 flex items-center justify-center text-white font-bold text-sm">
          💅
        </div>
        <div>
          <p className="font-bold text-gray-900">{nailArtist.name}</p>
          <p className="text-xs text-gray-400">네일 아티스트</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {upcoming.map(slot => {
          const isNow = slot.startMinutes <= currentMinutes &&
            slot.startMinutes + slot.durationMinutes > currentMinutes

          const statusStyle =
            slot.status === 'matched' ? 'bg-emerald-50 border-emerald-300 text-emerald-700' :
            slot.status === 'occupied' ? 'bg-gray-100 border-gray-300 text-gray-400' :
            isNow ? 'bg-blue-50 border-blue-300 text-blue-700' :
            'bg-white border-gray-200 text-gray-600'

          return (
            <div
              key={slot.id}
              className={`rounded-lg border p-2 text-center text-xs transition-all ${statusStyle}`}
            >
              <p className="font-semibold">{minutesToTime(slot.startMinutes)}</p>
              <p className="mt-0.5 truncate">
                {slot.status === 'matched' ? slot.clientName :
                 slot.status === 'occupied' ? '시술중' :
                 '가능'}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

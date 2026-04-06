'use client'
import { useState, useCallback } from 'react'
import {
  generateStylists,
  generateNailArtist,
  getCurrentMinutes,
  minutesToTime,
} from '@/lib/dummy-data'
import { matchNailSlot } from '@/lib/scheduler'
import { Appointment, MatchResult, NailArtist, Stylist, WaitSession } from '@/lib/types'
import StylistCard from '@/components/StylistCard'
import NailStation from '@/components/NailStation'
import MatchAlert from '@/components/MatchAlert'

function createInitialState() {
  const now = getCurrentMinutes()
  return {
    stylists: generateStylists(now),
    nailArtist: generateNailArtist(),
    now,
  }
}

export default function HomePage() {
  const [{ stylists, nailArtist: initNail, now }] = useState(createInitialState)
  const [currentMinutes] = useState(now)
  const [nailArtist, setNailArtist] = useState<NailArtist>(initNail)
  const [activeWaits, setActiveWaits] = useState<Set<string>>(new Set())
  const [matches, setMatches] = useState<MatchResult[]>([])
  const [resetKey, setResetKey] = useState(0)

  const nailBusy = activeWaits.size > 0

  const handleReset = useCallback(() => {
    setNailArtist(generateNailArtist())
    setActiveWaits(new Set())
    setMatches([])
    setResetKey(k => k + 1)
  }, [])

  const handleWaitStart = useCallback(
    (stylistId: string, appointment: Appointment, waitMinutes: number) => {
      const stylist = stylists.find(s => s.id === stylistId)!
      const waitSession: WaitSession = {
        appointmentId: appointment.id,
        stylistId,
        clientName: appointment.clientName,
        waitMinutes,
        startedAtMinutes: currentMinutes,
      }

      const { updatedSlots, match } = matchNailSlot(waitSession, stylist, nailArtist)
      setNailArtist(prev => ({ ...prev, slots: updatedSlots }))
      setActiveWaits(prev => new Set(prev).add(stylistId))

      if (match) {
        setMatches(prev => [...prev, match])
      }
    },
    [stylists, nailArtist, currentMinutes]
  )

  const handleDismissAlert = useCallback((nailSlotId: string) => {
    setMatches(prev => prev.filter(m => m.nailSlotId !== nailSlotId))
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <MatchAlert matches={matches} onDismiss={handleDismissAlert} />

      <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Adera</h1>
          <p className="text-xs text-gray-400">공유뷰티 타임테이블</p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/card"
            className="text-sm font-medium text-pink-500 hover:text-pink-600 border border-pink-200 hover:border-pink-400 rounded-xl px-3 py-2 transition-colors"
          >
            💅 시술 카드
          </a>
          <button
            onClick={handleReset}
            className="text-sm text-gray-400 hover:text-gray-700 border border-gray-200 hover:border-gray-400 rounded-xl px-3 py-2 transition-colors"
          >
            초기화
          </button>
          <div className="bg-gray-100 rounded-xl px-4 py-2 text-center">
            <p className="text-xs text-gray-400">현재 시간</p>
            <p className="text-lg font-bold text-gray-900">{minutesToTime(currentMinutes)}</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <section className="mb-8">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">네일 스테이션</h2>
          <NailStation key={resetKey} nailArtist={nailArtist} currentMinutes={currentMinutes} />
        </section>

        <section>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">헤어 디자이너</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {stylists.map(stylist => (
              <StylistCard
                key={stylist.id}
                stylist={stylist}
                currentMinutes={currentMinutes}
                activeWait={activeWaits.has(stylist.id)}
                nailBusy={nailBusy && !activeWaits.has(stylist.id)}
                onWaitStart={handleWaitStart}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

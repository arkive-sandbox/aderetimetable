'use client'
import { useState } from 'react'

const STYLISTS = ['박하은', '이도윤', '최서아', '김준호', '정유진']
const SERVICES = [
  { label: '펌', emoji: '🌀', desc: '볼륨감 있는 웨이브로 변신' },
  { label: '염색', emoji: '🎨', desc: '트렌디한 컬러로 새로운 나' },
  { label: '커트', emoji: '✂️', desc: '깔끔하게 정돈된 스타일' },
  { label: '트리트먼트', emoji: '✨', desc: '건강하고 윤기 나는 모발' },
  { label: '젤네일', emoji: '💅', desc: '오래 가는 아름다운 네일' },
]

const COLORS = [
  { bg: 'from-rose-400 to-pink-500', light: 'bg-rose-50', text: 'text-rose-500' },
  { bg: 'from-violet-400 to-purple-500', light: 'bg-violet-50', text: 'text-violet-500' },
  { bg: 'from-sky-400 to-blue-500', light: 'bg-sky-50', text: 'text-sky-500' },
  { bg: 'from-emerald-400 to-green-500', light: 'bg-emerald-50', text: 'text-emerald-500' },
  { bg: 'from-amber-400 to-orange-500', light: 'bg-amber-50', text: 'text-amber-500' },
]

function today() {
  const d = new Date()
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
}

export default function CardPage() {
  const [clientName, setClientName] = useState('')
  const [stylistIdx, setStylistIdx] = useState(0)
  const [serviceIdx, setServiceIdx] = useState(0)
  const [showCard, setShowCard] = useState(false)
  const [copied, setCopied] = useState(false)

  const color = COLORS[stylistIdx]
  const service = SERVICES[serviceIdx]
  const stylist = STYLISTS[stylistIdx]

  function handleGenerate() {
    if (!clientName.trim()) return
    setShowCard(true)
  }

  function handleCopy() {
    navigator.clipboard.writeText(
      `✨ 오늘 Adera에서 ${service.label} 시술을 받았어요!\n👩‍🎨 담당: ${stylist} 디자이너\n📅 ${today()}\n\n${service.emoji} ${service.desc}\n\n#Adera #공유뷰티 #${service.label} #${stylist}디자이너`
    )
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div>
          <a href="/" className="text-xs text-gray-400 hover:text-gray-600">← 타임테이블</a>
          <h1 className="text-xl font-bold text-gray-900 mt-0.5">Adera</h1>
        </div>
        <p className="text-sm text-gray-400">시술 결과 카드</p>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-10">
        {!showCard ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6">오늘의 시술 카드 만들기</h2>

            <div className="space-y-5">
              <div>
                <label className="text-sm font-medium text-gray-600 block mb-2">고객 이름</label>
                <input
                  type="text"
                  placeholder="이름을 입력하세요"
                  value={clientName}
                  onChange={e => setClientName(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleGenerate()}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600 block mb-2">담당 디자이너</label>
                <div className="grid grid-cols-5 gap-2">
                  {STYLISTS.map((s, i) => (
                    <button
                      key={s}
                      onClick={() => setStylistIdx(i)}
                      className={`rounded-xl py-2.5 text-sm font-medium transition-all ${
                        stylistIdx === i
                          ? `bg-gradient-to-br ${COLORS[i].bg} text-white shadow-md`
                          : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600 block mb-2">시술 종류</label>
                <div className="grid grid-cols-5 gap-2">
                  {SERVICES.map((sv, i) => (
                    <button
                      key={sv.label}
                      onClick={() => setServiceIdx(i)}
                      className={`rounded-xl py-3 text-sm font-medium flex flex-col items-center gap-1 transition-all ${
                        serviceIdx === i
                          ? `${color.light} ${color.text} border-2 border-current`
                          : 'bg-gray-100 text-gray-500 hover:bg-gray-200 border-2 border-transparent'
                      }`}
                    >
                      <span className="text-xl">{sv.emoji}</span>
                      <span>{sv.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={!clientName.trim()}
                className={`w-full py-3.5 rounded-xl font-bold text-white transition-all ${
                  clientName.trim()
                    ? `bg-gradient-to-r ${color.bg} shadow-md hover:shadow-lg hover:scale-[1.01]`
                    : 'bg-gray-200 cursor-not-allowed'
                }`}
              >
                카드 생성하기
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* 카드 */}
            <div className={`bg-gradient-to-br ${color.bg} rounded-3xl p-8 text-white shadow-xl`}>
              <div className="flex items-start justify-between mb-8">
                <div>
                  <p className="text-white/60 text-sm">ADERA</p>
                  <p className="text-white font-bold text-lg">공유뷰티살롱</p>
                </div>
                <span className="text-5xl">{service.emoji}</span>
              </div>

              <div className="mb-8">
                <p className="text-white/70 text-sm mb-1">오늘의 시술</p>
                <p className="text-4xl font-black tracking-tight">{service.label}</p>
                <p className="text-white/80 mt-2">{service.desc}</p>
              </div>

              <div className="bg-white/20 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-xs">고객</p>
                  <p className="font-bold text-lg">{clientName} 님</p>
                </div>
                <div className="text-right">
                  <p className="text-white/70 text-xs">담당 디자이너</p>
                  <p className="font-bold text-lg">{stylist}</p>
                </div>
              </div>

              <p className="text-white/50 text-xs text-center mt-6">{today()} · adera-timetable.vercel.app</p>
            </div>

            {/* 액션 버튼 */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleCopy}
                className={`py-3.5 rounded-xl font-semibold text-sm transition-all ${
                  copied
                    ? 'bg-emerald-500 text-white'
                    : 'bg-white border border-gray-200 text-gray-700 hover:border-gray-400'
                }`}
              >
                {copied ? '✓ 복사됨!' : 'SNS 문구 복사'}
              </button>
              <button
                onClick={() => { setShowCard(false); setClientName('') }}
                className={`py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r ${color.bg}`}
              >
                새 카드 만들기
              </button>
            </div>

            <p className="text-center text-xs text-gray-400">
              스크린샷으로 저장 후 인스타그램·카카오스토리에 공유하세요 📸
            </p>
          </div>
        )}
      </main>
    </div>
  )
}

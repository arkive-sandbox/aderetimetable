import { Stylist, NailArtist, ServiceType, SERVICE_DURATION, SERVICE_WAIT } from './types'

export function minutesToTime(minutes: number): string {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

function getNow(): number {
  const now = new Date()
  return now.getHours() * 60 + now.getMinutes()
}

const CLIENT_NAMES = [
  '김민지', '이수현', '박지은', '최유나', '정소연',
  '한가영', '오민서', '임채원', '강예진', '윤하늘',
  '서지현', '노은지', '문수빈', '배다인', '신유라',
]

function randomClient(used: Set<string>): string {
  const available = CLIENT_NAMES.filter(n => !used.has(n))
  const name = available[Math.floor(Math.random() * available.length)]
  used.add(name)
  return name
}

const WAIT_SERVICES: ServiceType[] = ['perm', 'color', 'treatment']
const ALL_SERVICES: ServiceType[] = ['perm', 'color', 'cut', 'treatment']

function randomService(mustHaveWait = false): ServiceType {
  const pool = mustHaveWait ? WAIT_SERVICES : ALL_SERVICES
  return pool[Math.floor(Math.random() * pool.length)]
}

const OPEN = 9 * 60
const CLOSE = 20 * 60

export function generateStylists(now: number): Stylist[] {
  const usedNames = new Set<string>()
  const colors = [
    'bg-rose-400',
    'bg-violet-400',
    'bg-sky-400',
    'bg-emerald-400',
    'bg-amber-400',
  ]
  const stylistNames = ['박하은', '이도윤', '최서아', '김준호', '정유진']

  return stylistNames.map((name, idx) => {
    const appointments = []

    // 현재 시간 기준 진행 중인 예약 1개 강제 생성 (대기 있는 시술)
    const inProgressService = randomService(true)
    const inProgressDuration = SERVICE_DURATION[inProgressService]
    // 시술 시작 = 현재 시간에서 10~30분 전
    const offset = 10 + Math.floor(Math.random() * 20)
    const inProgressStart = Math.max(OPEN, now - offset)

    appointments.push({
      id: `appt-${idx}-current`,
      clientName: randomClient(usedNames),
      serviceType: inProgressService,
      startTime: inProgressStart,
      durationMinutes: inProgressDuration,
      waitMinutes: SERVICE_WAIT[inProgressService],
    })

    // 이전 예약 1~2개
    let pastCursor = inProgressStart - 10 - Math.floor(Math.random() * 20)
    for (let i = 0; i < 2; i++) {
      if (pastCursor < OPEN + 40) break
      const service = randomService()
      const duration = SERVICE_DURATION[service]
      pastCursor -= duration
      if (pastCursor < OPEN) break
      appointments.unshift({
        id: `appt-${idx}-past-${i}`,
        clientName: randomClient(usedNames),
        serviceType: service,
        startTime: pastCursor,
        durationMinutes: duration,
        waitMinutes: SERVICE_WAIT[service],
      })
      pastCursor -= 10 + Math.floor(Math.random() * 15)
    }

    // 이후 예약 1~2개
    let futureCursor = inProgressStart + inProgressDuration + 10 + Math.floor(Math.random() * 15)
    for (let i = 0; i < 2; i++) {
      if (futureCursor + 40 >= CLOSE) break
      const service = randomService()
      const duration = SERVICE_DURATION[service]
      appointments.push({
        id: `appt-${idx}-future-${i}`,
        clientName: randomClient(usedNames),
        serviceType: service,
        startTime: futureCursor,
        durationMinutes: duration,
        waitMinutes: SERVICE_WAIT[service],
      })
      futureCursor += duration + 10 + Math.floor(Math.random() * 20)
    }

    // 시간순 정렬
    appointments.sort((a, b) => a.startTime - b.startTime)

    return {
      id: `stylist-${idx}`,
      name,
      color: colors[idx],
      appointments,
    }
  })
}

export function generateNailArtist(): NailArtist {
  const slots = []
  let cursor = OPEN
  let slotIdx = 0

  while (cursor + 45 <= CLOSE) {
    slots.push({
      id: `nail-${slotIdx}`,
      startMinutes: cursor,
      durationMinutes: 45,
      status: 'available' as const,
    })
    cursor += 45 + 5
    slotIdx++
  }

  return {
    id: 'nail-artist-0',
    name: '송나연',
    slots,
  }
}

export function getCurrentMinutes(): number {
  return getNow()
}

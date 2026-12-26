'use client'

import { useCallback, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Menu } from 'lucide-react'
import Logo from '@/components/ui/Logo'
import Sidebar from '@/components/home/Sidebar'
import WaitingRoomCountdown from '@/components/events/WaitingRoomCountdown'

const guests: Array<'female' | 'male'> = [
  'female',
  'female',
  'male',
  'female',
  'male',
  'male',
]

export default function WaitingRoomPage() {
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [targetTime] = useState(() => Date.now() + 2 * 60 * 1000 + 14 * 1000)

  // The same function every time, so the countdown doesn't restart
  const start = useCallback(() => router.push('/events/session'), [router])

  return (
    <>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="app-header flex items-center gap-4 px-6 py-4">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open menu"
          className="-m-3 p-3"
        >
          <Menu size={22} className="text-ink" />
        </button>
        <h1 className="text-lg font-bold text-ink">Waiting room</h1>
      </div>

      <main className="mx-auto max-w-md px-6 py-8 text-center">
        <p className="text-lg text-ink-muted">Starts in</p>
        <p className="font-display text-8xl font-bold leading-none tabular-nums text-ink">
          <WaitingRoomCountdown targetTime={targetTime} onComplete={start} />
        </p>

        <div className="mt-6 grid grid-cols-3 gap-x-4 gap-y-6">
          {guests.map((gender, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <span
                className={`flex h-16 w-16 items-center justify-center rounded-full ${
                  gender === 'female' ? 'bg-accent-primary' : 'bg-accent-mid'
                }`}
              >
                <Logo variant="icon" height={30} bare />
              </span>
              <span className="text-sm text-ink-muted">{i === 0 ? 'You' : `Guest ${i + 1}`}</span>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-lg bg-accent-soft p-5">
          <p className="font-display text-xl font-bold">It starts by itself</p>
          <p className="mt-1 text-ink-muted">
            Stay on this page. You listen first, then score.
          </p>
        </div>
      </main>
    </>
  )
}
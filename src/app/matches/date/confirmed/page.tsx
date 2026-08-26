import Link from 'next/link'
import { Heart } from 'lucide-react'
import Logo from '@/components/ui/Logo'
import ConfettiOverlay from '@/components/matches/ConfettiOverlay'

export default function DateMatchedPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-bg px-6 py-16 text-center">
      <ConfettiOverlay />

      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent-primary animate-icon-pop">
        <Heart size={30} className="text-white" fill="currentColor" />
      </span>

      <h1 className="mt-6 text-2xl font-bold text-ink">It&apos;s a Match!</h1>
      <p className="mt-2 text-ink-muted">
        You and Kwame both want to take this further.
      </p>

      <div className="card-glass mt-8 flex w-full max-w-sm items-center gap-3 text-left">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent-mid">
          <Logo variant="icon" height={28} bare />
        </span>
        <div>
          <p className="font-semibold text-ink">Kwame</p>
          <p className="text-sm text-ink-muted">
            You rated him 9/10 · Funny, Confident
          </p>
        </div>
      </div>

      <Link href="/matches/date/restaurant" className="btn-primary mt-8 w-full max-w-sm">
        View date
      </Link>
    </main>
  )
}
'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  PhoneOff,
  MoreHorizontal,
  X,
  Eye,
} from 'lucide-react'
import Logo from '@/components/ui/Logo'
import DemoTools from '@/components/dev/DemoTools'
import { people } from '@/data/people'
import { updateJourney, useJourney } from '@/lib/journey'

type Phase = 'calling' | 'reveal-decision' | 'revealed' | 'match-decision'

const CALL_DURATION_SECONDS = 6 * 60
const REVEALED_DURATION_SECONDS = 90

const ICEBREAKERS = [
  "What's a small thing that always makes your day better?",
  "What's something you're looking forward to this year?",
  "What's a place you'd love to visit someday?",
]

const wavebarHeights = [
  40, 65, 30, 80, 50, 90, 45, 70, 35, 85, 55, 95, 40, 75, 30, 80, 50, 90, 45,
  65, 35, 85, 55, 70,
]

const yes =
  'min-h-14 w-full rounded-pill bg-ink px-6 font-display text-lg font-bold text-bg hover:bg-accent-strong'
const no =
  'min-h-14 w-full rounded-pill border-2 border-ink bg-bg px-6 font-display text-lg font-bold text-ink hover:bg-accent-soft'

export default function CallPage() {
  const router = useRouter()
  const them = people[useJourney().who]
  const name = them.calling.name
  const [phase, setPhase] = useState<Phase>('calling')
  const [menuOpen, setMenuOpen] = useState(false)

  // --- Calling phase ---
  const [elapsed, setElapsed] = useState(0)
  const [isQuiet, setIsQuiet] = useState(false)
  const [icebreaker] = useState(
    () => ICEBREAKERS[Math.floor(Math.random() * ICEBREAKERS.length)]
  )

  // --- Reveal decision phase ---
  // TEMPORARY — stands in for the other party's real choice until two
  // real users can actually be on the same call. Set this before making
  // your own choice to preview both outcomes.
  const [otherRevealChoice, setOtherRevealChoice] = useState<
    'reveal' | 'hidden'
  >('reveal')

  // --- Revealed phase ---
  const [revealedElapsed, setRevealedElapsed] = useState(0)

  // --- Match decision phase ---
  const [otherMatchChoice, setOtherMatchChoice] = useState<'match' | 'pop'>(
    'match'
  )

  useEffect(() => {
    if (phase !== 'calling') return
    if (elapsed >= CALL_DURATION_SECONDS) {
      setPhase('reveal-decision')
      return
    }
    const interval = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(interval)
  }, [phase, elapsed])

  useEffect(() => {
    if (phase !== 'calling') return
    const timeout = setTimeout(() => setIsQuiet(true), 60000)
    return () => clearTimeout(timeout)
  }, [phase])

  useEffect(() => {
    if (phase !== 'revealed') return
    if (revealedElapsed >= REVEALED_DURATION_SECONDS) {
      setPhase('match-decision')
      return
    }
    const interval = setInterval(
      () => setRevealedElapsed((e) => e + 1),
      1000
    )
    return () => clearInterval(interval)
  }, [phase, revealedElapsed])

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  // Not connected yet. For real, this waits for the other person to agree.
  const handleSkipToReveal = () => {
    setMenuOpen(false)
    setPhase('reveal-decision')
  }

  const endHere = () => {
    updateJourney({ justEnded: true })
    router.push('/matches')
  }

  const handleRevealChoice = (choice: 'reveal' | 'hidden') => {
    if (choice === 'reveal' && otherRevealChoice === 'reveal') {
      setPhase('revealed')
    } else {
      endHere()
    }
  }

  const handleMatchChoice = (choice: 'match' | 'pop') => {
    if (choice === 'match' && otherMatchChoice === 'match') {
      updateJourney({ tablePaid: false })
      router.push('/matches/date/reserve?new=1')
    } else {
      endHere()
    }
  }

  // ----- Reveal decision screen -----
  if (phase === 'reveal-decision') {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-accent-mid px-7 py-10 text-center">
        <div className="flex w-full max-w-sm flex-1 flex-col items-center justify-center">
          <span className="flex h-30 w-30 items-center justify-center rounded-full bg-bg">
            <Logo variant="icon" height={58} bare />
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight text-ink">
            Show {name} your face?
          </h1>
          <p className="mt-4 text-lg text-ink">
            You see each other only if you both say yes. If either of you says no,
            it ends here and nobody is told who.
          </p>
        </div>

        <DemoTools>
          <div className="mt-6 flex gap-2 rounded-md bg-accent-soft/40 p-2 text-xs">
            <button
              type="button"
              onClick={() => setOtherRevealChoice('reveal')}
              className={`rounded-pill px-3 py-1 ${otherRevealChoice === 'reveal' ? 'bg-accent-primary text-ink' : 'text-ink-muted'}`}
            >
              Simulate: they reveal
            </button>
            <button
              type="button"
              onClick={() => setOtherRevealChoice('hidden')}
              className={`rounded-pill px-3 py-1 ${otherRevealChoice === 'hidden' ? 'bg-accent-primary text-ink' : 'text-ink-muted'}`}
            >
              Simulate: they stay hidden
            </button>
          </div>
        </DemoTools>

        <div className="mt-6 flex w-full max-w-sm flex-col gap-3">
          <button type="button" onClick={() => handleRevealChoice('reveal')} className={yes}>
            Yes, show my photo
          </button>
          <button type="button" onClick={() => handleRevealChoice('hidden')} className={no}>
            No, end it here
          </button>
        </div>
      </main>
    )
  }

  // ----- Match / Pop decision screen -----
  if (phase === 'match-decision') {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-accent-primary px-7 py-10 text-center">
        <div className="flex w-full max-w-sm flex-1 flex-col items-center justify-center">
          <span className="flex h-30 w-30 items-center justify-center rounded-full bg-bg">
            <Logo variant="icon" height={58} bare />
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight text-ink">
            Would you like to see {them.them} again?
          </h1>
          <p className="mt-4 text-lg text-ink">
            If it&apos;s no, {them.they} only sees &ldquo;not this time&rdquo;.
          </p>
        </div>

        <DemoTools>
          <div className="mt-6 flex gap-2 rounded-md bg-accent-soft/40 p-2 text-xs">
            <button
              type="button"
              onClick={() => setOtherMatchChoice('match')}
              className={`rounded-pill px-3 py-1 ${otherMatchChoice === 'match' ? 'bg-accent-primary text-ink' : 'text-ink-muted'}`}
            >
              Simulate: they Match
            </button>
            <button
              type="button"
              onClick={() => setOtherMatchChoice('pop')}
              className={`rounded-pill px-3 py-1 ${otherMatchChoice === 'pop' ? 'bg-accent-primary text-ink' : 'text-ink-muted'}`}
            >
              Simulate: they Pop
            </button>
          </div>
        </DemoTools>

        <div className="mt-6 flex w-full max-w-sm flex-col gap-3">
          <button type="button" onClick={() => handleMatchChoice('match')} className={yes}>
            Yes, I would
          </button>
          <button type="button" onClick={() => handleMatchChoice('pop')} className={no}>
            No, thank you
          </button>
        </div>
      </main>
    )
  }

  // ----- Calling / Revealed screens (share the same call UI) -----
  const revealed = phase === 'revealed'

  return (
    <main className="flex min-h-screen flex-col items-center bg-ink px-6 py-12 text-center">
      <div className="flex w-full items-center justify-between">
        <span className="font-bold text-white/80">
          {revealed ? 'Revealed' : 'Voice only'}
        </span>
        {!revealed && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Call options"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10"
            >
              <MoreHorizontal size={18} className="text-white" />
            </button>
            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setMenuOpen(false)}
                />
                <div className="absolute right-0 top-full z-20 mt-2 w-64 rounded-lg border border-accent-mid bg-white py-1 shadow-soft">
                  <button
                    type="button"
                    onClick={handleSkipToReveal}
                    className="flex w-full items-center gap-2 px-4 py-3 text-left text-ink hover:bg-accent-soft"
                  >
                    <Eye size={18} className="shrink-0" /> Ask to show faces now
                  </button>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    className="flex w-full items-center gap-2 px-4 py-3 text-left text-ink-muted hover:bg-accent-soft"
                  >
                    <X size={18} className="shrink-0" /> Keep talking
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <span
        className={`mt-10 flex items-center justify-center rounded-full bg-accent-primary ${
          revealed ? 'h-32 w-32' : 'h-28 w-28'
        }`}
      >
        {revealed ? (
          <span className="px-3 text-sm font-semibold text-ink">
            Photo shows here
          </span>
        ) : (
          <Logo variant="icon" height={56} bare />
        )}
      </span>

      <p className="mt-4 text-3xl font-display font-bold text-white">{name}</p>
      <p className="mt-1 text-lg text-white/80">
        {revealed
          ? `${formatTime(REVEALED_DURATION_SECONDS - revealedElapsed)} left`
          : `${formatTime(CALL_DURATION_SECONDS - elapsed)} left`}
      </p>

      <div
        className={`mt-8 flex h-12 items-center gap-1 transition-opacity ${
          !revealed && isQuiet ? 'opacity-40' : ''
        }`}
      >
        {wavebarHeights.map((height, i) => (
          <span
            key={i}
            className={`w-1 rounded-full bg-accent-primary ${
              revealed || !isQuiet ? 'animate-wave-bar' : ''
            }`}
            style={{
              height: !revealed && isQuiet ? '15%' : `${height}%`,
              animationDelay: `${i * 0.05}s`,
            }}
          />
        ))}
      </div>

      {!revealed && isQuiet && (
        <p className="mt-3 text-white/80 animate-text-fade-in">
          A quiet moment is fine.
        </p>
      )}

      <div className="flex-1" />

      {!revealed && isQuiet && (
        <div className="mb-8 w-full max-w-xs rounded-lg bg-white/10 p-4 animate-text-fade-in">
          <p className="font-semibold text-white/80">
            You could ask
          </p>
          <p className="mt-1 text-lg text-white">
            &ldquo;{icebreaker}&rdquo;
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={() =>
          setPhase(revealed ? 'match-decision' : 'reveal-decision')
        }
        aria-label="End call"
        className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-red-500"
      >
        <PhoneOff size={26} className="text-white" />
      </button>
    </main>
  )
}
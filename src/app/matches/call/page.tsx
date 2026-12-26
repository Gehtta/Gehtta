'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  PhoneOff,
  MoreHorizontal,
  X,
  Eye,
  EyeOff,
} from 'lucide-react'
import Logo from '@/components/ui/Logo'
import DemoTools from '@/components/dev/DemoTools'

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

export default function CallPage() {
  const router = useRouter()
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

  // Real early-reveal would need the other party to actually agree over
  // a live connection — simulated here as instant mutual agreement
  const handleSkipToReveal = () => {
    setMenuOpen(false)
    if (
      confirm(
        'Ask to reveal early? It only happens if they agree too.'
      )
    ) {
      setPhase('reveal-decision')
    }
  }

  const handleRevealChoice = (choice: 'reveal' | 'hidden') => {
    if (choice === 'reveal' && otherRevealChoice === 'reveal') {
      setPhase('revealed')
    } else {
      router.push('/matches?outcome=not-this-time')
    }
  }

  const handleMatchChoice = (choice: 'match' | 'pop') => {
    if (choice === 'match' && otherMatchChoice === 'match') {
      router.push('/matches/date/confirmed')
    } else {
      router.push('/matches?outcome=not-this-time')
    }
  }

  // ----- Reveal decision screen -----
  if (phase === 'reveal-decision') {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 py-16 text-center">
        <Logo variant="full" height={28} />

        <h1 className="mt-10 text-xl font-bold text-ink">
          Do you want to reveal yourself, or stay hidden?
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          This only happens if you both choose to reveal.
        </p>

        {/* TEMPORARY preview toggle */}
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

        <div className="mt-8 flex w-full max-w-xs flex-col gap-3">
          <button
            type="button"
            onClick={() => handleRevealChoice('reveal')}
            className="btn-primary w-full"
          >
            <Eye size={18} /> Reveal
          </button>
          <button
            type="button"
            onClick={() => handleRevealChoice('hidden')}
            className="btn-secondary w-full"
          >
            <EyeOff size={18} /> Stay Hidden
          </button>
        </div>
      </main>
    )
  }

  // ----- Match / Pop decision screen -----
  if (phase === 'match-decision') {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 py-16 text-center">
        <Logo variant="full" height={28} />

        <h1 className="mt-10 text-xl font-bold text-ink">
          How was it? Match or Pop?
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          Match to keep this going. Pop to gently let it go. There is no
          penalty either way.
        </p>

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

        <div className="mt-8 flex w-full max-w-xs gap-3">
          <button
            type="button"
            onClick={() => handleMatchChoice('match')}
            className="btn-primary flex-1"
          >
            Match
          </button>
          <button
            type="button"
            onClick={() => handleMatchChoice('pop')}
            className="btn-secondary flex-1"
          >
            Pop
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
        <span className="text-xs text-white/50">
          {revealed ? 'Revealed' : 'Voice only'}
        </span>
        {!revealed && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Call options"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10"
            >
              <MoreHorizontal size={18} className="text-white" />
            </button>
            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setMenuOpen(false)}
                />
                <div className="absolute right-0 top-full z-20 mt-2 w-48 rounded-lg border border-accent-mid bg-white py-1 shadow-soft">
                  <button
                    type="button"
                    onClick={handleSkipToReveal}
                    className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-ink hover:bg-accent-soft"
                  >
                    <Eye size={14} /> Ask to reveal now
                  </button>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-ink-muted hover:bg-accent-soft"
                  >
                    <X size={14} /> Cancel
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

      <p className="mt-4 text-lg font-bold text-white">Kwame</p>
      <p className="mt-1 text-sm text-white/60">
        {revealed
          ? `Revealed · ${formatTime(REVEALED_DURATION_SECONDS - revealedElapsed)} left`
          : `Voice only · ${formatTime(elapsed)}`}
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
        <p className="mt-3 text-xs text-white/50 animate-text-fade-in">
          It&apos;s quiet. Here&apos;s something to ask
        </p>
      )}

      <div className="flex-1" />

      {!revealed && isQuiet && (
        <div className="mb-8 w-full max-w-xs rounded-lg bg-white/10 p-4 animate-text-fade-in">
          <p className="text-xs font-semibold uppercase tracking-wide text-white/60">
            Icebreaker
          </p>
          <p className="mt-2 text-sm text-white">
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
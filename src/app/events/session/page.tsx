'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, Minus, Plus } from 'lucide-react'
import Logo from '@/components/ui/Logo'
import Sidebar from '@/components/home/Sidebar'
import CyclingCaption from '@/components/events/CyclingCaption'
import TraitPicker from '@/components/onboarding/TraitPicker'
import DemoTools from '@/components/dev/DemoTools'
import { RATING_WORDS } from '@/data/people'
import { updateJourney, useJourney } from '@/lib/journey'

type SessionGuest = { name: string; caption: string }
type Score = { rating: number | null; words: string[] }

// Each guest has their own intro now, not a shared one
const FEMALE_GUESTS: SessionGuest[] = [
  {
    name: 'Ada',
    caption:
      "Hi, I'm someone who laughs easily and listens closely. I grew up between two cities, and I think that's why I love a conversation that goes somewhere unexpected. On weekends you'll find me trying a new recipe or lost in a bookstore.",
  },
  {
    name: 'Zainab',
    caption:
      "I'm the friend who remembers small details and shows up early. I studied architecture, so I notice buildings more than most people would like. I'm looking for someone who's kind first and interesting second.",
  },
  {
    name: 'Amara',
    caption:
      "People say I'm the calm one in every group. I've lived in three countries and I still can't pick a favorite. I love long walks, longer conversations, and I'm terrible at small talk on purpose.",
  },
]

const MALE_GUESTS: SessionGuest[] = [
  {
    name: 'Tomi',
    caption:
      "I run a small logistics business and I'm probably the most organized person you'll meet tonight. I play football badly but enthusiastically every Saturday. I want someone who'll laugh at my jokes even when they're not that good.",
  },
  {
    name: 'Kelechi',
    caption:
      "I'm an architect who thinks too much about how spaces make people feel. I read more nonfiction than I probably should. Looking for someone who's curious, a little stubborn, and doesn't mind losing an argument gracefully.",
  },
  {
    name: 'Chidi',
    caption:
      "I write for a living, so I notice words more than most. I make a very good jollof rice and I will not be taking questions about the recipe. I'm looking for someone who's warm, direct, and easy to talk to.",
  },
]

const wavebarHeights = [
  40, 65, 30, 80, 50, 90, 45, 70, 35, 85, 55, 95, 40, 75, 30, 80, 50, 90, 45,
  65, 35, 85, 55, 70,
]

export default function MeetingSessionPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { who } = useJourney()
  const [demoAs, setViewingAs] = useState<'male' | 'female' | null>(null)
  const viewingAs = demoAs ?? (who === 'man' ? 'male' : 'female')
  const guestGender = viewingAs === 'male' ? 'female' : 'male'
  const guests = guestGender === 'female' ? FEMALE_GUESTS : MALE_GUESTS

  const [guestIndex, setGuestIndex] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  // One per person heard so far, so any score can be changed at the end
  const [scores, setScores] = useState<Score[]>([])
  const [stage, setStage] = useState<'listening' | 'review' | 'sent'>('listening')
  const complete = stage !== 'listening'
  const { rating, words } = scores[guestIndex] ?? { rating: null, words: [] }
  const setScore = (changes: Partial<Score>, index = guestIndex) =>
    setScores((all) => {
      const next = [...all]
      next[index] = { ...(all[index] ?? { rating: null, words: [] }), ...changes }
      return next
    })

  const currentGuest = guests[guestIndex]
  const introFinished = elapsed >= 60

  useEffect(() => {
    setElapsed(0)
  }, [guestIndex])

  useEffect(() => {
    if (complete || introFinished) return
    const interval = setInterval(() => {
      setElapsed((e) => (e < 60 ? e + 1 : e))
    }, 1000)
    return () => clearInterval(interval)
  }, [guestIndex, complete, introFinished])

  const handleNext = () => {
    if (guestIndex + 1 >= guests.length) setStage('review')
    else setGuestIndex((i) => i + 1)
    window.scrollTo(0, 0)
  }

  const handleSend = () => {
    // Not connected yet. Each score becomes POST /api/events/:id/ratings.
    updateJourney({ attended: true })
    setStage('sent')
    window.scrollTo(0, 0)
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60)
    const s = seconds % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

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
        <h1 className="text-lg font-bold text-ink">
          {stage === 'listening' ? currentGuest.name : 'Your scores'}
        </h1>
        {stage === 'listening' && (
          <span className="ml-auto font-bold text-ink-muted">
            {guestIndex + 1} of {guests.length}
          </span>
        )}
      </div>

      <main className="mx-auto max-w-md px-6 py-6">
        {stage === 'review' ? (
          <>
            <h2 className="text-3xl font-bold leading-tight">Happy with these?</h2>
            <p className="mt-2 text-ink-muted">
              Change any score before you send. Nobody sees what you gave them.
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {guests.map((guest, i) => (
                <li key={guest.name} className="flex items-center gap-4 rounded-lg border-2 border-accent-mid bg-white p-4">
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-xl font-bold">{guest.name}</p>
                    <p className="text-ink-muted">{scores[i]?.words.join(', ') || 'No words added'}</p>
                  </div>
                  <ScoreStepper
                    name={guest.name}
                    value={scores[i]?.rating ?? 1}
                    onChange={(rating) => setScore({ rating }, i)}
                  />
                </li>
              ))}
            </ul>
            <button type="button" onClick={handleSend} className="btn-primary mt-7 w-full">
              Send my scores
            </button>
          </>
        ) : stage === 'sent' ? (
          <div className="mt-16 text-center">
            <h2 className="text-3xl font-bold text-ink">That&apos;s your evening done.</h2>
            <p className="mt-2 text-ink-muted">
              Others are still scoring. If you and someone chose each other,
              you&apos;ll find them in Matches within the hour.
            </p>
            <Link href="/matches" className="btn-primary mt-6 inline-flex">
              Go to Matches
            </Link>
          </div>
        ) : (
          <>
            <DemoTools>
              <div className="mb-6 flex gap-2 rounded-md bg-accent-soft/40 p-2 text-xs">
                <button
                  type="button"
                  onClick={() => setViewingAs('female')}
                  className={`flex-1 rounded-pill px-3 py-1 ${
                    viewingAs === 'female'
                      ? 'bg-accent-primary text-ink'
                      : 'text-ink-muted'
                  }`}
                >
                  Viewing as woman (rating men)
                </button>
                <button
                  type="button"
                  onClick={() => setViewingAs('male')}
                  className={`flex-1 rounded-pill px-3 py-1 ${
                    viewingAs === 'male'
                      ? 'bg-accent-primary text-ink'
                      : 'text-ink-muted'
                  }`}
                >
                  Viewing as man (rating women)
                </button>
              </div>
            </DemoTools>

            <div className="flex flex-col items-center">
              <span
                className={`flex h-24 w-24 items-center justify-center rounded-full ${
                  guestGender === 'female' ? 'bg-accent-primary' : 'bg-accent-mid'
                }`}
              >
                <Logo variant="icon" height={48} bare />
              </span>

              <div className="mt-6 flex h-12 items-center justify-center gap-1">
                {wavebarHeights.map((height, i) => (
                  <span
                    key={i}
                    className={`w-1 rounded-full bg-accent-primary ${
                      introFinished ? '' : 'animate-wave-bar'
                    }`}
                    style={{ height: `${height}%`, animationDelay: `${i * 0.05}s` }}
                  />
                ))}
              </div>

              <p className="mt-2 text-sm font-medium text-ink-muted">
                {introFinished ? 'Intro finished' : `${formatTime(elapsed)} / 1:00`}
              </p>
            </div>

            <div className="mt-6 rounded-lg bg-white p-4 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                What {guestGender === 'male' ? 'he' : 'she'} is saying
              </p>
              <div className="mt-2">
                <CyclingCaption
                  text={currentGuest.caption}
                  paused={introFinished}
                />
              </div>
            </div>

            <div className="mt-8">
              <h3 className="mb-3 text-2xl font-bold leading-tight text-ink">
                How much do you like {guestGender === 'male' ? 'his' : 'her'} personality?
              </h3>
              <div className="grid grid-cols-5 gap-2.5">
                {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setScore({ rating: num })}
                    aria-pressed={rating === num}
                    className={`flex h-12 items-center justify-center rounded-md text-lg font-bold transition-colors ${
                      rating === num
                        ? 'bg-accent-strong text-white'
                        : 'bg-accent-soft text-ink hover:bg-accent-mid'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
              <div className="mt-2 flex justify-between text-sm text-ink-muted">
                <span>Not for me</span>
                <span>{guestGender === 'male' ? 'I want to talk to him' : 'I want to talk to her'}</span>
              </div>

              <h3 className="mb-3 mt-6 font-semibold text-ink">
                Add a word or two, if you like
              </h3>
              <div>
                <TraitPicker
                  options={RATING_WORDS}
                  selected={words}
                  onChange={(next) => setScore({ words: next })}
                />
              </div>
            </div>

            <button
              type="button"
              disabled={rating === null}
              onClick={handleNext}
              className="btn-primary mt-10 w-full disabled:cursor-not-allowed disabled:bg-accent-soft disabled:shadow-none"
            >
              {rating === null
                ? 'Pick a score to continue'
                : guestIndex + 1 === guests.length
                  ? 'See all my scores'
                  : 'Next person'}
            </button>
            <p className="mt-3 text-center text-ink-muted">
              You can change your scores at the end.
            </p>
          </>
        )}
      </main>
    </>
  )
}

function ScoreStepper({
  name,
  value,
  onChange,
}: {
  name: string
  value: number
  onChange: (value: number) => void
}) {
  const button =
    'flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft disabled:opacity-40'
  return (
    <div className="flex shrink-0 items-center gap-1">
      <button type="button" disabled={value <= 1} onClick={() => onChange(value - 1)} aria-label={`Lower ${name}'s score`} className={button}>
        <Minus size={20} />
      </button>
      <span aria-live="polite" className="w-10 text-center font-display text-3xl font-bold tabular-nums">
        {value}
      </span>
      <button type="button" disabled={value >= 10} onClick={() => onChange(value + 1)} aria-label={`Raise ${name}'s score`} className={button}>
        <Plus size={20} />
      </button>
    </div>
  )
}
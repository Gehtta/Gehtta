'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AuthHeader from '@/components/auth/AuthHeader'
import { people } from '@/data/people'
import { getJourney, updateJourney, useJourney, useReady } from '@/lib/journey'

const MOST = 3
const HOURS = ['5:00 PM', '7:00 PM', '8:00 PM', '9:00 PM']

/** The next three days, starting tomorrow so there's always time to answer. */
function nextDays() {
  return [1, 2, 3].map((ahead) => {
    const date = new Date()
    date.setDate(date.getDate() + ahead)
    const day = date.toLocaleDateString('en-GB', { weekday: 'long' })
    return { day, label: ahead === 1 ? `Tomorrow, ${day}` : day }
  })
}

export default function ScheduleCall({ name }: { name?: string }) {
  const { who } = useJourney()
  const them = people[who]
  // Only names that are really on the matches page
  const match = [them.chosen.name, them.suggested.name].find((n) => n === name) ?? them.chosen.name

  return (
    <>
      <AuthHeader title="When suits you?" backHref="/matches" />
      {useReady() && <TimePicker key={match} name={match} />}
    </>
  )
}

function TimePicker({ name }: { name: string }) {
  const router = useRouter()
  const [days] = useState(nextDays)
  const [picked, setPicked] = useState<string[]>(() => getJourney().sentTimes[name] ?? [])
  const full = picked.length === MOST

  const toggle = (time: string) =>
    setPicked((times) =>
      times.includes(time) ? times.filter((t) => t !== time) : [...times, time]
    )

  const handleSend = () => {
    // Not connected yet. The backend takes one time today, so it needs to
    // accept a list before this is wired up.
    const { sentTimes } = getJourney()
    updateJourney({ sentTimes: { ...sentTimes, [name]: picked } })
    router.push('/matches')
  }

  return (
    <main className="mx-auto max-w-md px-6 py-6">
      <h2 className="text-3xl font-bold leading-tight">Pick up to three.</h2>
      <p className="mt-2 text-ink-muted">{name} taps one and the call is set.</p>

      {days.map(({ day, label }) => (
        <fieldset key={day} className="mt-6">
          <legend className="mb-2.5 font-display text-xl font-bold">{label}</legend>
          <div className="grid grid-cols-2 gap-2.5">
            {HOURS.map((hour) => {
              const time = `${day}, ${hour}`
              const on = picked.includes(time)
              return (
                <button
                  key={hour}
                  type="button"
                  disabled={full && !on}
                  onClick={() => toggle(time)}
                  aria-pressed={on}
                  className={`min-h-13 rounded-md border-2 font-bold transition-colors disabled:opacity-45 ${
                    on ? 'border-accent-strong bg-accent-primary' : 'border-accent-mid bg-white'
                  }`}
                >
                  {hour}
                </button>
              )
            })}
          </div>
        </fieldset>
      ))}

      <p aria-live="polite" className="mt-5 min-h-6 text-ink-muted">
        {full && "That's three. Tap one again to swap it."}
      </p>
      <button
        type="button"
        disabled={!picked.length}
        onClick={handleSend}
        className="btn-primary mt-2 w-full disabled:cursor-not-allowed disabled:bg-accent-soft disabled:shadow-none"
      >
        {picked.length ? `Send ${picked.length} ${picked.length === 1 ? 'time' : 'times'}` : 'Pick at least one'}
      </button>
    </main>
  )
}

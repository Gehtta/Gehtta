'use client'

import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import AuthHeader from '@/components/auth/AuthHeader'
import Field from '@/components/ui/Field'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import EventPublishedModal from '@/components/events/EventPublishedModal'
import { getJourney, useReady } from '@/lib/journey'

const incomeOptions = [
  { label: 'No rule', value: '' },
    { label: '₦100,000 or more', value: '100k-500k' },
  { label: '₦500,000 or more', value: '500k-1m' },
  { label: '₦1,000,000 or more', value: '1m-above' },
]

const MIN_PEOPLE = 4
const MAX_PEOPLE = 20

/** Next Saturday at 7:30 PM, in the form a date and time field wants. */
function nextSaturday() {
  const date = new Date()
  date.setDate(date.getDate() + ((6 - date.getDay() + 7) % 7 || 7))
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T19:30`
}

export default function CreateEventForm() {
  return (
    <>
      <AuthHeader title="Host an evening" backHref="/events" />
      {/* Opens filled in, from what this browser knows about the host */}
      {useReady() && <HostForm />}
    </>
  )
}

function HostForm() {
  const [eventName, setEventName] = useState(() => `${getJourney().secretName}'s Saturday`)
  const [people, setPeople] = useState(8)
  const [startTime, setStartTime] = useState(nextSaturday)
  const [minAge, setMinAge] = useState('25')
  const [maxAge, setMaxAge] = useState('40')
  const [income, setIncome] = useState('')
  const [strictInnerCircle, setStrictInnerCircle] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showSuccess, setShowSuccess] = useState(false)

  const handlePublish = () => {
    const youngest = Number(minAge)
    const oldest = maxAge === '' ? Infinity : Number(maxAge)
    const problem =
      eventName.trim().length < 3
        ? 'Give your evening a name.'
        : !startTime || new Date(startTime) <= new Date()
          ? 'Pick a date and time that is still to come.'
          : youngest < 18
            ? 'Everyone on Gehtta is 18 or over, so start from at least 18.'
            : oldest < youngest
              ? 'The oldest age needs to be higher than the youngest.'
              : null
    setError(problem)
    // Not connected yet. This becomes POST /api/events.
    if (!problem) setShowSuccess(true)
  }

  return (
    <>
      <main className="mx-auto max-w-md px-6 py-6">
        <p className="text-ink-muted">
          It&apos;s ready to go. Change anything you like, then share your
          link. You can host one evening a month.
        </p>

        <div className="mt-6 flex flex-col gap-5">
          <Field id="event-name" label="Name your evening">
            <Input id="event-name" value={eventName} maxLength={80} onChange={(e) => setEventName(e.target.value)} />
          </Field>

          <Field id="start-time" label="When">
            <Input
              id="start-time"
              type="datetime-local"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </Field>

          <div role="group" aria-labelledby="people">
            <p id="people" className="mb-2 font-semibold">
              How many people
            </p>
            <div className="flex items-center justify-between rounded-lg border-2 border-accent-mid bg-white p-2.5">
              <button
                type="button"
                disabled={people <= MIN_PEOPLE}
                onClick={() => setPeople(people - 2)}
                aria-label="Fewer people"
                className="flex h-13 w-13 items-center justify-center rounded-full bg-accent-soft disabled:opacity-40"
              >
                <Minus size={22} />
              </button>
              <p aria-live="polite" className="text-center">
                <span className="block font-display text-3xl font-bold leading-none">{people}</span>
                <span className="text-[15px] text-ink-muted">
                  {people / 2} women, {people / 2} men
                </span>
              </p>
              <button
                type="button"
                disabled={people >= MAX_PEOPLE}
                onClick={() => setPeople(people + 2)}
                aria-label="More people"
                className="flex h-13 w-13 items-center justify-center rounded-full bg-accent-primary disabled:opacity-40"
              >
                <Plus size={22} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Field id="min-age" label="Ages from">
              <Input id="min-age" inputMode="numeric" value={minAge} onChange={(e) => setMinAge(e.target.value.replace(/\D/g, ''))} />
            </Field>
            <Field id="max-age" label="To">
              <Input id="max-age" inputMode="numeric" placeholder="Any" value={maxAge} onChange={(e) => setMaxAge(e.target.value.replace(/\D/g, ''))} />
            </Field>
          </div>

          <Field id="income" label="Income rule, if you want one">
            <Select
              id="income"
              options={incomeOptions}
              value={income}
              onChange={(e) => setIncome(e.target.value)}
            />
          </Field>

          <div className="rounded-lg border border-accent-mid bg-accent-soft p-4">
            <p className="font-semibold text-ink">
              Two places are kept for Gehtta members
            </p>
            <p className="mt-1 text-ink-muted">
              One woman and one man who fit your rules can ask for them, so
              there&apos;s someone new in the room.
            </p>

            <label className="mt-4 flex items-start gap-3 border-t border-accent-mid/40 pt-4">
              <input
                type="checkbox"
                checked={strictInnerCircle}
                onChange={(e) => setStrictInnerCircle(e.target.checked)}
                className="mt-0.5 h-6 w-6 shrink-0 accent-accent-strong"
              />
              <span>
                <span className="block font-semibold text-ink">
                  Make it fully private
                </span>
                <span className="mt-0.5 block text-ink-muted">
                  Paid upgrade. Only people with your link can come.
                </span>
              </span>
            </label>
          </div>

          {error && (
            <p role="alert" className="font-semibold text-red-700">
              {error}
            </p>
          )}
          <button type="button" onClick={handlePublish} className="btn-primary w-full">
            Get my link
          </button>
        </div>
      </main>

      {showSuccess && <EventPublishedModal />}
    </>
  )
}
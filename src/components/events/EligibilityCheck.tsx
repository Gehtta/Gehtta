'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Check } from 'lucide-react'
import AuthHeader from '@/components/auth/AuthHeader'
import Field from '@/components/ui/Field'
import Select from '@/components/ui/Select'
import { findEvent } from '@/data/events'
import { quizQuestions } from '@/data/quiz-questions'
import {
  ageOf,
  checksDone,
  continueJoining,
  savePlace,
  updateJourney,
  useJourney,
  useReady,
} from '@/lib/journey'

const INCOMES = [
  { label: 'Below ₦100,000', value: 'below-100k' },
  { label: '₦100,000 to ₦500,000', value: '100k-500k' },
  { label: '₦500,000 to ₦1,000,000', value: '500k-1m' },
  { label: 'Above ₦1,000,000', value: '1m-above' },
]

type Props = {
  eventId: string
  minAge: number
  /** Only some evenings ask about income, so it's only asked here */
  needsIncome?: boolean
}

export default function EligibilityCheck({ eventId, minAge, needsIncome }: Props) {
  const router = useRouter()
  const ready = useReady()
  const me = useJourney()
  const [paying, setPaying] = useState(false)
  const event = findEvent(eventId)!

  const oldEnough = ageOf(me) >= minAge
  const answered = !me.started || Object.keys(me.answers).length === quizQuestions.length
  const incomeTooLow = needsIncome && me.income === 'below-100k'
  const canPay =
    oldEnough && answered && checksDone(me) && (!needsIncome || (me.income !== '' && !incomeTooLow))

  const rows = [
    { label: `${minAge} or over`, met: oldEnough },
    {
      label: 'NIN check and voice intro',
      met: checksDone(me),
      fix: { text: 'Do these now', go: () => router.push(continueJoining(eventId, true)) },
    },
    {
      label: 'Your ten style questions',
      met: answered,
      fix: { text: 'Answer them', go: () => router.push('/onboarding/quiz/complete') },
    },
  ]

  const handlePay = () => {
    // Testing: every payment succeeds and no real money moves
    setPaying(true)
    router.push(savePlace(eventId))
  }

  return (
    <>
      <AuthHeader title={event.name} backHref="/events" />

      {ready && (
        <main className="mx-auto max-w-md px-6 py-6">
          <h2 className="text-3xl font-bold leading-tight text-ink">
            {!oldEnough || incomeTooLow ? "This one isn't a fit yet." : canPay ? 'You can join this one.' : 'Almost there.'}
          </h2>
          <p className="mt-2 text-ink-muted">{event.subtitle}</p>

          <ul className="mt-5 flex flex-col gap-3">
            {rows.map(({ label, met, fix }) => (
              <li
                key={label}
                className="flex min-h-16 items-center justify-between gap-3 rounded-lg border-2 border-accent-mid bg-white px-5 py-3"
              >
                <span className="font-semibold">{label}</span>
                {met ? (
                  <span className="flex items-center gap-1.5 text-ink-muted">
                    <Check size={20} strokeWidth={3} className="text-accent-strong" /> Done
                  </span>
                ) : fix ? (
                  <button
                    type="button"
                    onClick={fix.go}
                    className="-my-2 py-2.5 font-bold text-accent-strong underline underline-offset-4"
                  >
                    {fix.text}
                  </button>
                ) : (
                  <span className="text-ink-muted">Not yet</span>
                )}
              </li>
            ))}
          </ul>

          {needsIncome && (
            <div className="mt-5">
              <Field
                id="income"
                label="Your monthly income"
                hint="This evening is for people earning ₦100,000 or more. Nobody else sees your answer."
              >
                <Select
                  id="income"
                  options={INCOMES}
                  placeholder="Choose one"
                  value={me.income}
                  onChange={(e) => updateJourney({ income: e.target.value })}
                />
              </Field>
            </div>
          )}

          {!oldEnough || incomeTooLow ? (
            <Link href="/events" className="btn-primary mt-7 w-full">
              See other events
            </Link>
          ) : (
            <button
              type="button"
              disabled={!canPay || paying}
              onClick={handlePay}
              className="btn-primary mt-7 w-full disabled:cursor-not-allowed disabled:bg-accent-soft disabled:shadow-none"
            >
              {canPay
                ? `Pay ₦${event.price.toLocaleString()} and save my place`
                : 'Finish the steps above to join'}
            </button>
          )}
        </main>
      )}
    </>
  )
}

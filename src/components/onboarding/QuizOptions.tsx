'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getJourney, updateJourney, useJourney } from '@/lib/journey'

type Props = {
  index: number
  options: string[]
  nextHref: string
}

/** One tap saves the answer and brings the next question. */
export default function QuizOptions({ index, options, nextHref }: Props) {
  const router = useRouter()
  const picked = useJourney().answers[index]

  useEffect(() => router.prefetch(nextHref), [router, nextHref])

  const answer = (option: string) => {
    updateJourney({ answers: { ...getJourney().answers, [index]: option } })
    // Long enough to see the choice land
    setTimeout(() => router.push(nextHref), 180)
  }

  return (
    <>
      <div className="mt-6 flex flex-col gap-3">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => answer(option)}
            aria-pressed={picked === option}
            className={`min-h-16 rounded-[22px] border-2 px-5 py-3 text-left text-lg transition-colors ${
              picked === option ? 'border-accent-strong bg-accent-soft' : 'border-accent-mid bg-white hover:bg-accent-soft'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      <p className="mt-5 text-ink-muted">
        Tap one and the next question comes. Go back any time, your answers stay.
      </p>
    </>
  )
}

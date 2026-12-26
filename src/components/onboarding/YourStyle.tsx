'use client'

import Link from 'next/link'
import Redirect from '@/components/ui/Redirect'
import { quizQuestions } from '@/data/quiz-questions'
import { useJourney, useReady } from '@/lib/journey'
import { styleFor } from '@/lib/style'

type Props = {
  nextHref: string
  nextLabel: string
}

export default function YourStyle({ nextHref, nextLabel }: Props) {
  const ready = useReady()
  const { answers } = useJourney()

  if (!ready) return null

  const unanswered = quizQuestions.findIndex(({ options }, i) => !options.includes(answers[i]))
  if (unanswered !== -1) return <Redirect to={`/onboarding/quiz/${unanswered + 1}`} />

  const style = styleFor(answers)

  return (
    <>
      <h1 className="text-[clamp(2.5rem,11vw,3.25rem)] font-bold leading-none tracking-tight text-ink">
        {style.title}
      </h1>
      <p className="mt-4 text-lg text-ink">{style.text}</p>
      <p className="mt-3 text-lg text-ink">
        <strong>Look out for</strong> {style.lookFor}.
      </p>

      <section aria-labelledby="mix" className="mt-7 rounded-lg bg-bg p-5">
        <h2 id="mix" className="text-xl font-bold">
          Your mix
        </h2>
        <dl className="mt-3 flex flex-col gap-2.5">
          {style.scores.map(({ quality, label, score }, i) => (
            <div key={quality} className="grid grid-cols-[6.9rem_1fr_2rem] items-center gap-3">
              <dt className={i < 2 ? 'font-bold' : ''}>{label}</dt>
              <dd className="contents">
                <span aria-hidden="true" className="h-2.5 overflow-hidden rounded-pill bg-accent-mid/50">
                  <span
                    className={`block h-full rounded-pill ${i < 2 ? 'bg-accent-strong' : 'bg-accent-primary'}`}
                    style={{ width: `${score}%` }}
                  />
                </span>
                <span className="text-right font-bold tabular-nums">{score}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[15px] text-ink-muted">
          Scored out of 100 from all ten of your answers. 50 is the middle.
        </p>
      </section>

      <Link
        href={nextHref}
        className="mt-7 flex min-h-14 w-full items-center justify-center rounded-pill bg-ink px-6 font-display text-lg font-bold text-bg hover:bg-accent-strong"
      >
        {nextLabel}
      </Link>
      <Link
        href="/onboarding/quiz/1"
        className="mx-auto mt-2 block w-fit p-3 font-bold underline underline-offset-4"
      >
        Change my answers
      </Link>
    </>
  )
}

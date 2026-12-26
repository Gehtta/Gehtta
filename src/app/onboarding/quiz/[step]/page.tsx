import { notFound } from 'next/navigation'
import AuthHeader from '@/components/auth/AuthHeader'
import QuizOptions from '@/components/onboarding/QuizOptions'
import { quizQuestions } from '@/data/quiz-questions'

export default async function QuizStepPage({
  params,
}: {
  params: Promise<{ step: string }>
}) {
  const { step } = await params
  const stepNumber = Number(step)
  const total = quizQuestions.length
  const question = quizQuestions[stepNumber - 1]

  if (!Number.isInteger(stepNumber) || !question) notFound()

  return (
    <>
      <AuthHeader
        title="Your style"
        step={2}
        backHref={stepNumber === 1 ? '/onboarding' : `/onboarding/quiz/${stepNumber - 1}`}
      />

      <main className="mx-auto max-w-md px-6 py-6">
        <p className="font-bold text-ink-muted">
          Question {stepNumber} of {total}
        </p>
        <div aria-hidden="true" className="mt-2 h-2 rounded-pill bg-accent-mid/50">
          <div
            className="h-2 rounded-pill bg-accent-strong"
            style={{ width: `${(stepNumber / total) * 100}%` }}
          />
        </div>

        <h2 className="mt-6 text-3xl font-bold leading-tight text-ink">
          {question.question}
        </h2>

        <QuizOptions
          index={stepNumber - 1}
          options={question.options}
          nextHref={stepNumber === total ? '/onboarding/quiz/complete' : `/onboarding/quiz/${stepNumber + 1}`}
        />
      </main>
    </>
  )
}

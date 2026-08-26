'use client'

import { useState } from 'react'

const EMOJIS = ['😔', '😐', '🙂', '😊', '😍']

type Props = {
  onSubmit: () => void
  onClose: () => void
}

export default function FeedbackModal({ onSubmit, onClose }: Props) {
  const [rating, setRating] = useState<number | null>(3)
  const [seeAgain, setSeeAgain] = useState<'yes' | 'not-sure' | null>('yes')

  return (
    <div
      className="fixed inset-0 z-50 flex items-end bg-ink/30 animate-backdrop-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full rounded-t-lg bg-white p-6 animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-bold text-ink">How did it go?</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Private to you — it helps us find better matches.
        </p>

        <div className="mt-4 flex justify-between">
          {EMOJIS.map((emoji, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setRating(i)}
              className={`flex h-11 w-11 items-center justify-center rounded-full text-xl ${
                rating === i ? 'bg-accent-primary' : 'bg-accent-soft'
              }`}
            >
              {emoji}
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-lg border border-accent-mid p-4">
          <p className="text-sm font-medium text-ink">
            Would you like to see them again?
          </p>
          <div className="mt-3 flex gap-3">
            <button
              type="button"
              onClick={() => setSeeAgain('yes')}
              className={
                seeAgain === 'yes'
                  ? 'flex-1 rounded-pill bg-accent-primary px-4 py-2 text-sm font-semibold text-white'
                  : 'flex-1 rounded-pill border border-accent-mid px-4 py-2 text-sm font-semibold text-ink'
              }
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => setSeeAgain('not-sure')}
              className={
                seeAgain === 'not-sure'
                  ? 'flex-1 rounded-pill bg-accent-primary px-4 py-2 text-sm font-semibold text-white'
                  : 'flex-1 rounded-pill border border-accent-mid px-4 py-2 text-sm font-semibold text-ink'
              }
            >
              Not sure
            </button>
          </div>
        </div>

        {/* No backend to actually submit this to yet */}
        <button
          type="button"
          onClick={onSubmit}
          className="btn-primary mt-6 w-full"
        >
          Submit privately
        </button>
      </div>
    </div>
  )
}
'use client'

import { useState } from 'react'

const voices = [
  {
    name: 'Tobi',
    vibe: 'Warm',
    quote: 'I cook for my sisters every Sunday. They mark me out of ten.',
    seed: 3,
  },
  {
    name: 'Kwame',
    vibe: 'Thoughtful',
    quote: 'I left banking to teach maths. Best pay cut of my life.',
    seed: 7,
  },
  {
    name: 'Sola',
    vibe: 'Funny',
    quote: 'My plants have names. Two of them have resigned.',
    seed: 5,
  },
]

// The same shape every time, so the server and the browser draw the same bars
const bars = (seed: number) =>
  Array.from({ length: 34 }, (_, i) =>
    Math.round(24 + 72 * Math.abs(Math.sin(i * 0.55 + seed) * Math.cos(i * 0.21 * seed)))
  )

export default function VoicePicker() {
  const [picked, setPicked] = useState(1)

  return (
    <div className="rounded-[34px] bg-bg p-5 shadow-[0_30px_60px_-24px_rgba(70,80,150,0.45)] md:p-7">
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h2 className="text-2xl font-bold">Who would you talk to?</h2>
        <span className="shrink-0 text-sm text-ink-muted">Examples</span>
      </div>

      <div className="flex flex-col gap-2.5">
        {voices.map((voice, index) => {
          const isPicked = index === picked
          return (
            <button
              key={voice.name}
              type="button"
              onClick={() => setPicked(index)}
              aria-pressed={isPicked}
              className={`flex w-full flex-col gap-2.5 rounded-3xl px-4 py-4 text-left transition-colors ${
                isPicked ? 'bg-accent-primary' : 'bg-[#EEF3FC] hover:bg-accent-soft'
              }`}
            >
              <span className="flex justify-between gap-3 font-bold">
                {voice.name}
                <span className="font-semibold">{voice.vibe}</span>
              </span>
              <span aria-hidden="true" className="flex h-10 items-center gap-[3px]">
                {bars(voice.seed).map((height, i) => (
                  <span
                    key={i}
                    className={`flex-1 rounded-full ${
                      isPicked ? 'animate-wave-bar bg-ink' : 'bg-[#8C9BC9]'
                    }`}
                    style={{ height: `${height}%`, animationDelay: `${(i % 7) * 0.09}s` }}
                  />
                ))}
              </span>
              <span>&ldquo;{voice.quote}&rdquo;</span>
            </button>
          )
        })}
      </div>

      <p aria-live="polite" className="mt-4 px-1 text-[15px]">
        {voices[picked].name} would hear from you next. No photo, no surname,
        until you both say so.
      </p>
    </div>
  )
}

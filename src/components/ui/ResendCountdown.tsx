'use client'

import { useEffect, useState } from 'react'

export default function ResendCountdown({ seconds = 24 }: { seconds?: number }) {
  const [remaining, setRemaining] = useState(seconds)

  useEffect(() => {
    if (remaining <= 0) return
    const timer = setInterval(() => setRemaining((s) => s - 1), 1000)
    return () => clearInterval(timer)
  }, [remaining])

  if (remaining <= 0) {
    return (
      <button
        type="button"
        onClick={() => setRemaining(seconds)}
        className="-my-2 py-2 text-base font-semibold text-accent-strong"
      >
        Send it again
      </button>
    )
  }

  return (
    <p className="text-ink-muted">
      Send it again in 0:{remaining.toString().padStart(2, '0')}
    </p>
  )
}

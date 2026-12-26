'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CheckCircle2, PartyPopper } from 'lucide-react'

type Props = {
  tierName: string
  price: number
}

export default function CongratsModal({ tierName, price }: Props) {
  const [paid, setPaid] = useState(false)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-6 animate-backdrop-fade-in">
      <div className="card-glass w-full max-w-sm text-center animate-modal-pop-in">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent-primary animate-icon-pop">
          {paid ? (
            <CheckCircle2 size={28} className="text-white" />
          ) : (
            <PartyPopper size={28} className="text-white" />
          )}
        </span>
        <h2 className="mt-5 text-xl font-bold text-ink">
          {paid ? 'Payment successful' : 'Congratulations!'}
        </h2>
        <p className="mt-2 text-ink-muted" aria-live="polite">
          {paid
            ? `Your place in ${tierName} is confirmed.`
            : `You can join ${tierName}. Pay to confirm your spot.`}
        </p>
        {paid ? (
          <Link href="/events" className="btn-primary mt-6 w-full">
            Back to events
          </Link>
        ) : (
          // Testing: every payment succeeds and no real money moves
          <button type="button" onClick={() => setPaid(true)} className="btn-primary mt-6 w-full">
            Pay ₦{price.toLocaleString()}
          </button>
        )}
      </div>
    </div>
  )
}

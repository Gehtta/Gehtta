'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { CalendarCheck, Clock } from 'lucide-react'
import AuthHeader from '@/components/auth/AuthHeader'
import DemoTools, { showDemoTools } from '@/components/dev/DemoTools'

const RESTAURANT_COST = 18000
const MALE_SHARE = 0.7
const FEMALE_SHARE = 0.3
const DEFAULT_BALANCE = 9950

// Reservation must be within 5 days (separate window from the 3-day call
// scheduling window) — example date shown here, not a real calendar
const RESERVED_DATE = 'Wed, in 4 days · 7:30 PM'

function getWalletBalance() {
  const stored = localStorage.getItem('wallet-balance')
  return stored ? Number(stored) : DEFAULT_BALANCE
}

export default function ReserveDatePage() {
  // TEMPORARY — stands in for the real signed-in user's gender
  const [viewingAs, setViewingAs] = useState<'male' | 'female'>('female')
  const [reserved, setReserved] = useState(false)
  // TEMPORARY — stands in for the other party's real reservation status
  const [otherReserved, setOtherReserved] = useState(false)

  const myShare = Math.round(
    RESTAURANT_COST * (viewingAs === 'male' ? MALE_SHARE : FEMALE_SHARE)
  )

  const handleReserve = () => {
    // Testing: every payment succeeds, even with an empty wallet, and no
    // real money moves
    const balance = getWalletBalance()
    localStorage.setItem('wallet-balance', String(Math.max(0, balance - myShare)))
    setReserved(true)
  }

  const bothReserved = reserved && otherReserved

  // Until there's a real second person, the other share is paid a moment later
  useEffect(() => {
    if (showDemoTools || !reserved || otherReserved) return
    const timer = setTimeout(() => setOtherReserved(true), 2500)
    return () => clearTimeout(timer)
  }, [reserved, otherReserved])

  return (
    <>
      <AuthHeader title="Reserve your table" backHref="/matches/date/restaurant" />

      <main className="mx-auto max-w-md px-6 py-8">
        {/* TEMPORARY preview toggles */}
        <DemoTools>
          <div className="mb-4 flex gap-2 rounded-md bg-accent-soft/40 p-2 text-xs">
            <button
              type="button"
              onClick={() => setViewingAs('female')}
              className={`flex-1 rounded-pill px-3 py-1 ${viewingAs === 'female' ? 'bg-accent-primary text-ink' : 'text-ink-muted'}`}
            >
              Viewing as woman (30%)
            </button>
            <button
              type="button"
              onClick={() => setViewingAs('male')}
              className={`flex-1 rounded-pill px-3 py-1 ${viewingAs === 'male' ? 'bg-accent-primary text-ink' : 'text-ink-muted'}`}
            >
              Viewing as man (70%)
            </button>
          </div>
        </DemoTools>

        <div className="rounded-lg border border-accent-mid bg-white p-5">
          <p className="font-bold text-ink">Ilé Garden</p>
          <p className="mt-1 text-sm text-ink-muted">{RESERVED_DATE}</p>
          <div className="mt-4 flex justify-between border-t border-accent-mid/30 pt-4 text-sm">
            <span className="text-ink-muted">Total cost</span>
            <span className="font-semibold text-ink">
              ₦{RESTAURANT_COST.toLocaleString()}
            </span>
          </div>
          <div className="mt-2 flex justify-between text-sm">
            <span className="text-ink-muted">Your share ({viewingAs === 'male' ? '70%' : '30%'})</span>
            <span className="font-semibold text-ink">
              ₦{myShare.toLocaleString()}
            </span>
          </div>
        </div>

        {bothReserved ? (
          <div className="mt-6 flex items-center gap-3 rounded-lg bg-white p-4 shadow-soft">
            <CalendarCheck size={20} className="shrink-0 text-accent-strong" />
            <p className="text-sm text-ink">
              Table reserved for {RESERVED_DATE}. See you both there.
            </p>
          </div>
        ) : reserved ? (
          <div className="mt-6 flex items-center gap-3 rounded-lg bg-white p-4 shadow-soft">
            <Clock size={20} className="shrink-0 text-accent-strong" />
            <p className="text-sm text-ink">
              Payment successful. Waiting on Kwame to reserve his share.
            </p>
          </div>
        ) : null}

        {!reserved && (
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleReserve}
              className="btn-primary w-full"
            >
              Pay ₦{myShare.toLocaleString()} and reserve
            </button>
            <Link href="/matches" className="btn-secondary w-full">
              Cancel
            </Link>
          </div>
        )}

        {/* TEMPORARY — simulates the other party also reserving, since
            there's no real second user to test this with yet */}
        {showDemoTools && reserved && !bothReserved && (
          <button
            type="button"
            onClick={() => setOtherReserved(true)}
            className="mt-4 w-full text-center text-xs text-ink-muted underline"
          >
            Simulate: Kwame reserves his share too
          </button>
        )}

        {bothReserved && (
          <Link
            href="/matches/date/safety"
            className="btn-primary mt-6 w-full"
          >
            See your plan for the day
          </Link>
        )}
      </main>
    </>
  )
}
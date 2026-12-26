'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Check, MapPin } from 'lucide-react'
import AuthHeader from '@/components/auth/AuthHeader'
import DemoTools, { showDemoTools } from '@/components/dev/DemoTools'
import ConfettiOverlay from '@/components/matches/ConfettiOverlay'
import { people } from '@/data/people'
import { updateJourney, useJourney, useReady } from '@/lib/journey'

// Example places until real restaurants are connected. The first is the one
// Gehtta picks, closest to halfway between them.
const PLACES = [
  { name: 'Ilé Garden', away: '12 min' },
  { name: 'The Terrace', away: '15 min' },
  { name: 'Marlow Café', away: '18 min' },
]
const WHEN = 'Wednesday, 7:30 PM'
const COST = 18000
const MAN_PAYS = 0.7

const naira = (amount: number) => `₦${amount.toLocaleString('en-NG')}`

export default function DateTable({ justMatched }: { justMatched: boolean }) {
  const ready = useReady()
  const { who, restaurant, tablePaid } = useJourney()
  const them = people[who]
  const { name } = them.calling
  const [paidNow, setPaid] = useState(false)
  const [theyPaidNow, setTheyPaid] = useState(false)
  // Coming back later, both shares are already in
  const theyPaid = theyPaidNow || (tablePaid && !paidNow)
  const paid = paidNow || tablePaid

  const index = Math.max(0, PLACES.findIndex((place) => place.name === restaurant))
  const place = PLACES[index]
  const manShare = Math.round(COST * MAN_PAYS)
  const myShare = who === 'man' ? manShare : COST - manShare
  const theirShare = COST - myShare

  const handlePay = () => {
    // Testing: every payment succeeds, even with an empty wallet, and no real
    // money moves
    const balance = Number(localStorage.getItem('wallet-balance') ?? 9950)
    localStorage.setItem('wallet-balance', String(Math.max(0, balance - myShare)))
    setPaid(true)
    updateJourney({ tablePaid: true })
  }

  // Until there's a real second person, the other share is paid a moment later
  useEffect(() => {
    if (showDemoTools || !paidNow) return
    const timer = setTimeout(() => setTheyPaid(true), 2500)
    return () => clearTimeout(timer)
  }, [paidNow])

  return (
    <>
      <AuthHeader title={`Dinner with ${ready ? name : '...'}`} backHref="/matches" />

      {ready && (
        <main className="mx-auto max-w-md px-6 py-6">
          {justMatched && !paid && <ConfettiOverlay />}

          <h2 className="text-4xl font-bold leading-tight text-ink">
            {theyPaid
              ? "It's booked."
              : paid
                ? 'Your share is paid.'
                : justMatched
                  ? `${them.They} said yes too.`
                  : 'Keep your table.'}
          </h2>
          <p aria-live="polite" className="mt-2 text-ink-muted">
            {theyPaid
              ? `You and ${name} have both paid.`
              : paid
                ? `Waiting for ${name} to pay ${them.their} share. If ${them.they} doesn't, yours goes back to your wallet.`
                : 'We found a table halfway between you.'}
          </p>

          <div className="mt-5 rounded-lg border-2 border-accent-mid bg-accent-soft p-5">
            <p className="font-display text-3xl font-bold">{place.name}</p>
            <p className="mt-1">{WHEN}</p>
            <p className="mt-1 flex items-center gap-1.5 text-ink-muted">
              <MapPin size={18} className="text-accent-strong" /> {place.away} from you
            </p>
          </div>
          {!paid && (
            <button
              type="button"
              onClick={() => updateJourney({ restaurant: PLACES[(index + 1) % PLACES.length].name })}
              className="py-3 font-bold text-accent-strong underline underline-offset-4"
            >
              Show me another place
            </button>
          )}

          <dl className="mt-3 flex flex-col gap-2.5 border-t border-accent-mid pt-5">
            <Row label="Dinner for two" value={naira(COST)} />
            <Row
              label={`${name} pays ${who === 'man' ? 30 : 70}%`}
              value={naira(theirShare)}
              done={theyPaid}
            />
            <Row label={`You pay ${who === 'man' ? 70 : 30}%`} value={naira(myShare)} done={paid} strong />
          </dl>

          {!paid ? (
            <>
              <p className="mt-4 text-ink-muted">
                If {name} doesn&apos;t pay {them.their} share, yours goes back
                to your wallet.
              </p>
              <button type="button" onClick={handlePay} className="btn-primary mt-7 w-full">
                Pay {naira(myShare)} and book
              </button>
              <Link href="/matches" className="btn-secondary mt-3 w-full">
                Not now
              </Link>
            </>
          ) : (
            theyPaid && (
              <Link href="/matches/date/safety" className="btn-primary mt-7 w-full">
                See your plan for the day
              </Link>
            )
          )}

          {paid && !theyPaid && (
            <DemoTools>
              <button type="button" onClick={() => setTheyPaid(true)} className="mt-4 w-full p-3 underline">
                Simulate: {name} pays too
              </button>
            </DemoTools>
          )}
        </main>
      )}
    </>
  )
}

function Row({ label, value, done, strong }: { label: string; value: string; done?: boolean; strong?: boolean }) {
  return (
    <div className={`flex items-center justify-between ${strong ? 'text-xl font-bold' : ''}`}>
      <dt className="flex items-center gap-2">
        {label}
        {done && <Check size={20} strokeWidth={3} aria-label="Paid" className="text-accent-strong" />}
      </dt>
      <dd>{value}</dd>
    </div>
  )
}

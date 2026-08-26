'use client'

import { useState } from 'react'
import Link from 'next/link'
import { MapPin } from 'lucide-react'
import AuthHeader from '@/components/auth/AuthHeader'

const RESTAURANTS = [
  { id: 'ile-garden', name: 'Ilé Garden', time: '12 min', midpoint: true },
  { id: 'terrace', name: 'The Terrace', time: '15 min', midpoint: true },
  { id: 'marlow', name: 'Marlow Café', time: '18 min', midpoint: false },
]

export default function PickRestaurantPage() {
  const [chosen, setChosen] = useState('ile-garden')

  return (
    <>
      <AuthHeader title="Pick your table" backHref="/matches" />

      <main className="mx-auto max-w-md px-6 py-8">
        <div className="flex items-center gap-2 rounded-lg bg-accent-soft p-4 text-sm text-ink">
          <MapPin size={18} className="shrink-0 text-accent-primary" />
          Map · midpoint between you both
        </div>

        <div className="mt-4 flex flex-col gap-3">
          {RESTAURANTS.map((r) => {
            const isChosen = chosen === r.id
            return (
              <div
                key={r.id}
                className={`flex items-center justify-between rounded-lg border-2 bg-white p-4 ${
                  isChosen ? 'border-accent-primary' : 'border-accent-mid'
                }`}
              >
                <div>
                  <p className="font-bold text-ink">{r.name}</p>
                  <p className="text-sm text-ink-muted">
                    {r.time}
                    {r.midpoint ? ' · midpoint' : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setChosen(r.id)}
                  className={
                    isChosen
                      ? 'rounded-pill bg-accent-primary px-5 py-2 text-sm font-semibold text-white shadow-glow'
                      : 'rounded-pill border border-accent-mid px-5 py-2 text-sm font-semibold text-ink'
                  }
                >
                  {isChosen ? 'Chosen' : 'Pick'}
                </button>
              </div>
            )
          })}
        </div>

        <Link href="/matches/date/reserve" className="btn-primary mt-8 w-full">
          Continue
        </Link>
      </main>
    </>
  )
}
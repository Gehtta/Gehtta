'use client'

import Link from 'next/link'
import { Check } from 'lucide-react'
import AddToCalendar from '@/components/events/AddToCalendar'
import Redirect from '@/components/ui/Redirect'
import { dayOf, findEvent } from '@/data/events'
import { useJourney, useReady } from '@/lib/journey'

export default function BookedPage() {
  const ready = useReady()
  const { places } = useJourney()
  const event = findEvent(places.at(-1) ?? null)

  if (!ready) return null
  if (!event) return <Redirect to="/events" />

  const day = dayOf(event)

  return (
    <main className="flex min-h-screen flex-col bg-accent-mid">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 py-10 lg:mx-0 lg:px-0">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent-primary animate-icon-pop">
          <Check size={42} strokeWidth={3} />
        </span>
        <h1 className="mt-6 text-5xl font-bold leading-none text-ink">
          {day ? `You're in for ${day}.` : "You're in."}
        </h1>
        <p className="mt-4 text-lg text-ink">
          {day
            ? `${event.name}, ${event.subtitle.split(', ')[1].split('.')[0]}. Find a quiet spot and your earphones.`
            : `Your place in ${event.name} is saved. We'll tell you the time as soon as it's set.`}
        </p>

        <div className="mt-12 flex flex-col gap-3">
          <AddToCalendar event={event} className="btn-primary w-full" />
          <Link href="/home" className="btn-secondary w-full bg-white">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  )
}

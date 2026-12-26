'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Bell, CalendarPlus, CreditCard, Menu, Phone, Utensils } from 'lucide-react'
import Logo from '@/components/ui/Logo'
import Sidebar from '@/components/home/Sidebar'
import EventCard from '@/components/events/EventCard'
import AddToCalendar from '@/components/events/AddToCalendar'
import DemoTools from '@/components/dev/DemoTools'
import { dayOf, eventListings, findEvent } from '@/data/events'
import { people } from '@/data/people'
import {
  checksDone,
  continueJoining,
  startJourney,
  useJourney,
  useReady,
} from '@/lib/journey'

type View = 'new' | 'booked' | 'active' | 'no-events'

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function HomeContent() {
  const router = useRouter()
  const ready = useReady()
  const me = useJourney()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [demoView, setDemoView] = useState<View | null>(null)

  const view: View = demoView ?? (me.attended ? 'active' : me.places.length ? 'booked' : 'new')
  const booked = findEvent(me.places.at(-1) ?? null)
  const others = eventListings.filter((event) => !me.places.includes(event.id))

  const join = (id: string, price: number) => router.push(continueJoining(id, price > 0))

  return (
    <>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="app-header flex items-center justify-between px-6 py-4">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open menu"
          className="-m-3 p-3"
        >
          <Menu size={22} className="text-ink" />
        </button>

        <Logo variant="full" height={26} className="lg:invisible" />

        <Link
          href="/notifications"
          aria-label="Notifications"
          className="relative flex h-11 w-11 items-center justify-center rounded-full bg-accent-soft"
        >
          <Bell size={20} className="text-accent-strong" />
          {ready && view === 'active' && (
            <span className="absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full bg-red-500" />
          )}
        </Link>
      </div>

      {ready && (
        <main className="mx-auto max-w-md px-6 pb-12 lg:max-w-6xl">
          <DemoTools>
            <div className="mb-5 flex flex-wrap gap-2 rounded-md bg-accent-soft/40 p-2 text-xs">
              {(['new', 'booked', 'active', 'no-events'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setDemoView(option)}
                  className={`rounded-pill px-3 py-1 ${view === option ? 'bg-accent-primary' : ''}`}
                >
                  Home: {option}
                </button>
              ))}
              <button type="button" onClick={() => startJourney({ secretName: 'Lila', dateOfBirth: '1997-04-12', work: 'Architect' })} className="rounded-pill px-3 py-1 underline">
                Start again as a new member
              </button>
            </div>
          </DemoTools>

          <p className="text-ink-muted">
            {getGreeting()}, {me.secretName}
          </p>

          {view === 'new' && (
            <>
              <h1 className="mt-0.5 text-4xl font-bold leading-tight">Pick your first evening.</h1>
              <div className="mt-5 grid gap-4 lg:grid-cols-3">
                {eventListings.slice(0, 2).map((event, i) => (
                  <section key={event.id} className="flex flex-col gap-3 rounded-lg border-2 border-accent-mid bg-white p-5">
                    <div>
                      <h2 className="text-2xl font-bold">{event.name}</h2>
                      <p className="text-ink-muted">{event.subtitle}</p>
                    </div>
                    <p className="font-bold">
                      {me.who === 'woman'
                        ? `${event.seatsLeftFemale} places left for women`
                        : `${event.seatsLeftMale} places left for men`}
                    </p>
                    {i === 0 ? (
                      <button type="button" onClick={() => join(event.id, event.price)} className="btn-primary w-full">
                        Save my place
                      </button>
                    ) : (
                      <Link href={`/events/${event.id}`} className="btn-secondary w-full">
                        See details
                      </Link>
                    )}
                  </section>
                ))}
              </div>
              <p className="mt-5 max-w-xl text-ink-muted">
                An evening is all voice. You listen, you score, and nobody
                sees your face.
              </p>
              <Link href="/events" className="mt-2 inline-block py-2 font-bold text-accent-strong underline underline-offset-4">
                See all events
              </Link>
            </>
          )}

          {view === 'booked' && booked && (
            <>
              <h1 className="mt-0.5 text-4xl font-bold leading-tight">
                {dayOf(booked) ? `You're in for ${dayOf(booked)}.` : `You're in for ${booked.name}.`}
              </h1>
              <section className="mt-5 max-w-md rounded-lg bg-accent-mid p-5">
                <h2 className="text-2xl font-bold">{booked.name}</h2>
                <p>{booked.subtitle}</p>
                <Link href="/events/waiting-room" className="btn-primary mt-5 w-full">
                  Go to the waiting room
                </Link>
                <AddToCalendar event={booked} className="btn-secondary mt-3 w-full bg-white" />
              </section>
              <h2 className="mb-3 mt-8 text-xl font-bold">More evenings</h2>
              <div className="grid gap-3 lg:grid-cols-2">
                {others.map((event) => (
                  <EventCard key={event.id} {...event} />
                ))}
              </div>
            </>
          )}

          {view === 'no-events' && (
            <section className="mt-5 flex max-w-md flex-col items-center rounded-lg border-2 border-dashed border-accent-mid bg-white p-6 text-center">
              <CalendarPlus size={28} className="text-accent-strong" />
              <h1 className="mt-3 text-2xl font-bold">No events near you right now.</h1>
              <p className="mt-1 text-ink-muted">
                Be the first. Host one and invite the people you want there.
              </p>
              <Link href="/events/host" className="btn-primary mt-5 w-full">
                Host an event
              </Link>
            </section>
          )}

          {view === 'active' && <ActiveHome />}

          {!checksDone(me) && view === 'new' && (
            <p className="mt-6 text-ink-muted">
              Before your first evening we&apos;ll ask for a quick NIN check
              and a short voice intro.
            </p>
          )}
        </main>
      )}
    </>
  )
}

/** Home for someone who has been to an evening and has matches. */
function ActiveHome() {
  const { who, callTimes, places, tablePaid, restaurant } = useJourney()
  const them = people[who]
  const answered = Boolean(callTimes[them.suggested.name])
  const next = findEvent(places.at(-1) ?? null)

  const waiting = [
    { icon: Phone, text: `Your call with ${them.calling.name}.`, badge: 'Thu, 6 PM', href: '/matches' },
    tablePaid
      ? {
          icon: Utensils,
          text: `Dinner with ${them.calling.name} at ${restaurant}.`,
          badge: 'Wed, 7:30 PM',
          href: '/matches/date/safety',
        }
      : {
          icon: CreditCard,
          text: `Pay your share to keep your table with ${them.calling.name}.`,
          badge: 'To pay',
          href: '/matches/date/reserve',
        },
  ]

  return (
    <div className="mt-1 grid gap-7 lg:grid-cols-2 lg:items-start lg:gap-8">
      <section className="rounded-lg bg-accent-mid p-6">
        <h1 className="text-3xl font-bold leading-tight">
          {answered
            ? `You and ${them.suggested.name} talk ${callTimes[them.suggested.name]}.`
            : `${them.suggested.name} chose you back, and ${them.they} sent times to talk.`}
        </h1>
        <Link href="/matches" className="btn-primary mt-5 w-full lg:w-auto">
          {answered ? 'See my matches' : 'Pick a time'}
        </Link>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold">Also waiting for you</h2>
        <div className="flex flex-col gap-3">
          {waiting.map(({ icon: Icon, text, badge, href }) => (
            <Link
              key={text}
              href={href}
              className="flex items-center gap-3 rounded-lg border-2 border-accent-mid bg-white p-4 hover:border-accent-strong"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft">
                <Icon size={20} className="text-accent-strong" />
              </span>
              <span className="flex-1">{text}</span>
              <span className="shrink-0 rounded-pill bg-accent-soft px-3 py-1 text-sm font-semibold">
                {badge}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {next && (
        <section>
          <h2 className="mb-3 text-xl font-bold">Your next event</h2>
          <div className="rounded-lg border-2 border-accent-mid bg-white p-5">
            <p className="font-display text-xl font-bold">{next.name}</p>
            <p className="mt-0.5 text-ink-muted">{next.subtitle}</p>
            <Link href="/events/waiting-room" className="btn-secondary mt-4 w-full lg:w-auto">
              Go to the waiting room
            </Link>
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-3 text-xl font-bold">Your matches</h2>
        <Link
          href="/matches"
          className="flex items-center gap-3 rounded-lg border-2 border-accent-mid bg-white p-4 hover:border-accent-strong"
        >
          <Logo variant="icon" height={40} />
          <span>
            <span className="block font-bold">
              {them.calling.name}, {them.suggested.name} and {them.chosen.name}
            </span>
            <span className="text-ink-muted">3 people you both chose</span>
          </span>
        </Link>
      </section>
    </div>
  )
}

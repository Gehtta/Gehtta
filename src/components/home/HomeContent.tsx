'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, Bell, Phone, CreditCard, CalendarPlus } from 'lucide-react'
import Logo from '@/components/ui/Logo'
import Sidebar from '@/components/home/Sidebar'
import EventCard from '@/components/events/EventCard'
import { eventListings } from '@/data/events'
import DemoTools from '@/components/dev/DemoTools'

type PreviewMode = 'active' | 'new-with-events' | 'new-no-events'

const actionItems = [
  {
    icon: CreditCard,
    text: 'Pay your share to keep your table at Ilé Garden.',
    badge: 'Pending',
    href: '/matches/date/reserve',
  },
  {
    icon: Phone,
    text: 'Your call with Kwame.',
    badge: 'Thu 6 PM',
    href: '/matches',
  },
]

const nearbyEvents = eventListings

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function HomeContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [previewMode, setPreviewMode] = useState<PreviewMode>('active')

  const secretName = 'Lila'
  const isActive = previewMode === 'active'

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
          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft"
        >
          <Bell size={18} className="text-accent-strong" />
          {isActive && (
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-400" />
          )}
        </Link>
      </div>

      <main className="mx-auto grid max-w-md gap-6 px-6 pb-12 lg:max-w-6xl lg:grid-cols-2 lg:items-start lg:gap-8">
        <DemoTools>
          <div className="flex gap-2 overflow-x-auto lg:col-span-2 rounded-md bg-accent-soft/40 p-2 text-xs">
            <button
              type="button"
              onClick={() => setPreviewMode('active')}
              className={`shrink-0 rounded-pill px-3 py-1 ${
                previewMode === 'active'
                  ? 'bg-accent-primary text-ink'
                  : 'text-ink-muted'
              }`}
            >
              Active user
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode('new-with-events')}
              className={`shrink-0 rounded-pill px-3 py-1 ${
                previewMode === 'new-with-events'
                  ? 'bg-accent-primary text-ink'
                  : 'text-ink-muted'
              }`}
            >
              New user, events nearby
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode('new-no-events')}
              className={`shrink-0 rounded-pill px-3 py-1 ${
                previewMode === 'new-no-events'
                  ? 'bg-accent-primary text-ink'
                  : 'text-ink-muted'
              }`}
            >
              New user, no events
            </button>
          </div>
        </DemoTools>

        <div className="card-glass">
          <p className="text-sm text-ink-muted">
            {getGreeting()}, {secretName}
          </p>
          {isActive ? (
            <>
              <h2 className="mt-1 text-2xl font-bold leading-snug text-ink">
                Tunde chose you back, and he&apos;s suggested a time to talk.
              </h2>
              <Link href="/matches/schedule/review" className="btn-primary mt-5 w-full lg:w-auto">
                See the time
              </Link>
              <p className="mt-4 text-sm text-ink-muted">
                Last night you rated 6 people. 2 of them chose you too.
              </p>
            </>
          ) : (
            <h2 className="mt-1 text-xl font-bold text-ink">
              Welcome to Gehtta.
            </h2>
          )}
        </div>

        {isActive && (
          <section>
            <h3 className="mb-3 text-lg font-bold text-ink">
              Also waiting for you
            </h3>
            <div className="flex flex-col gap-3">
              {actionItems.map((action) => (
                <Link
                  key={action.text}
                  href={action.href}
                  className="flex items-center gap-3 rounded-lg border border-accent-mid/50 bg-white p-4 text-left"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft">
                    <action.icon size={18} className="text-accent-strong" />
                  </span>
                  <span className="flex-1 text-base text-ink">
                    {action.text}
                  </span>
                  <span className="shrink-0 rounded-pill bg-accent-soft px-2 py-1 text-xs font-medium text-ink">
                    {action.badge}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section>
          <h3 className="mb-3 text-lg font-bold text-ink">
            {isActive ? 'Your next event' : 'Events near you'}
          </h3>

          {isActive && (
            <div className="rounded-lg border border-accent-mid bg-white p-5">
              <p className="font-semibold text-ink">Classic Circle · Lagos</p>
              <p className="mt-1 text-sm text-ink-muted">
                Fri 8:00 PM · 6 guests
              </p>
              <Link href="/events/waiting-room" className="btn-secondary mt-4">
                See who is coming
              </Link>
            </div>
          )}

          {previewMode === 'new-with-events' && (
            <div className="flex flex-col gap-3">
              {nearbyEvents.slice(0, 2).map((event) => (
                <EventCard key={event.id} {...event} />
              ))}
            </div>
          )}

          {previewMode === 'new-no-events' && (
            <div className="flex flex-col items-center rounded-lg border border-dashed border-accent-mid bg-white p-6 text-center">
              <CalendarPlus size={24} className="text-accent-strong" />
              <p className="mt-3 font-semibold text-ink">
                No events near you right now.
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                Be the first. Host one and invite the people you want
                there.
              </p>
              <Link href="/events/host" className="btn-secondary mt-4">
                Host an event
              </Link>
            </div>
          )}
        </section>

        <section>
          <h3 className="mb-3 text-lg font-bold text-ink">
            Your matches
          </h3>

          {isActive ? (
            <Link
              href="/matches"
              className="flex w-full items-center gap-3 rounded-lg border border-accent-mid bg-white p-4 text-left"
            >
              <Logo variant="icon" height={40} />
              <div>
                <p className="font-semibold text-ink">
                  Kwame, Tunde and Chidi
                </p>
                <p className="text-sm text-ink-muted">3 people you both chose</p>
              </div>
            </Link>
          ) : (
            <div className="rounded-lg border border-accent-mid bg-white p-5 text-center">
              <p className="text-sm text-ink-muted">
                No matches yet. Your next event could change that.
              </p>
            </div>
          )}
        </section>
      </main>
    </>
  )
}
'use client'

import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import { Heart, Menu, X } from 'lucide-react'
import Logo from '@/components/ui/Logo'
import Sidebar from '@/components/home/Sidebar'
import { people } from '@/data/people'
import { updateJourney, useJourney, useReady } from '@/lib/journey'
import DemoTools, { showDemoTools } from '@/components/dev/DemoTools'

const SUGGESTED_TIMES = ['Friday, 8:00 PM', 'Saturday, 5:00 PM', 'Sunday, 7:00 PM']

type ViewState = 'new-user' | 'no-mutual' | 'has-matches'

export default function MatchesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const ready = useReady()
  const me = useJourney()
  const [demoAs, setDemoAs] = useState<'woman' | 'man' | null>(null)
  const who = demoAs ?? me.who
  const them = people[who]

  const [demoView, setDemoView] = useState<ViewState | null>(showDemoTools ? 'new-user' : null)
  const viewState = demoView ?? (me.attended ? 'has-matches' : 'new-user')
  const ratedCount = viewState === 'no-mutual' ? 3 : 0

  const agreed = me.callTimes[them.suggested.name]
  const sent = me.sentTimes[them.chosen.name]
  const sentBack = me.sentTimes[them.suggested.name]

  return (
    <>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="app-header flex items-center gap-4 px-6 py-4">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open menu"
          className="-m-3 p-3"
        >
          <Menu size={22} className="text-ink" />
        </button>
        <h1 className="text-lg font-bold text-ink">Matches</h1>
      </div>

      <main className="mx-auto max-w-md px-6 pb-12 lg:max-w-6xl">
        <DemoTools>
          <div className="mb-3 flex gap-2 rounded-md bg-accent-soft/40 p-2 text-xs">
            <button
              type="button"
              onClick={() => setDemoAs('woman')}
              className={`flex-1 rounded-pill px-3 py-1 ${
                who === 'woman'
                  ? 'bg-accent-primary text-ink'
                  : 'text-ink-muted'
              }`}
            >
              Viewing as woman
            </button>
            <button
              type="button"
              onClick={() => setDemoAs('man')}
              className={`flex-1 rounded-pill px-3 py-1 ${
                who === 'man'
                  ? 'bg-accent-primary text-ink'
                  : 'text-ink-muted'
              }`}
            >
              Viewing as man
            </button>
          </div>
        </DemoTools>

        <DemoTools>
          <div className="mb-6 flex gap-2 rounded-md bg-accent-soft/40 p-2 text-xs">
            <button
              type="button"
              onClick={() => setDemoView('new-user')}
              className={`flex-1 rounded-pill px-3 py-1 ${
                viewState === 'new-user'
                  ? 'bg-accent-primary text-ink'
                  : 'text-ink-muted'
              }`}
            >
              New user (default)
            </button>
            <button
              type="button"
              onClick={() => setDemoView('no-mutual')}
              className={`flex-1 rounded-pill px-3 py-1 ${
                viewState === 'no-mutual'
                  ? 'bg-accent-primary text-ink'
                  : 'text-ink-muted'
              }`}
            >
              Attended, no mutual
            </button>
            <button
              type="button"
              onClick={() => setDemoView('has-matches')}
              className={`flex-1 rounded-pill px-3 py-1 ${
                viewState === 'has-matches'
                  ? 'bg-accent-primary text-ink'
                  : 'text-ink-muted'
              }`}
            >
              Has matches
            </button>
          </div>
        </DemoTools>

        {!ready ? null : viewState !== 'has-matches' ? (
          <div className="mt-16 text-center">
            <Heart size={40} className="mx-auto text-accent-mid" />
            <h2 className="mt-6 text-xl font-bold text-ink">
              {ratedCount > 0 ? 'No mutual choice this time.' : 'Your matches will show up here.'}
            </h2>
            <p className="mt-3 text-ink-muted">
              {ratedCount > 0
                ? `You rated ${ratedCount} people tonight. The right one is worth another evening.`
                : "Go to your first event, listen, and rate. If someone chooses you back, you'll find them here."}
            </p>
            <Link href="/events" className="btn-primary mt-8 inline-flex">
              Find my next event
            </Link>
          </div>
        ) : (
          <>
            {me.justEnded && (
              <div role="status" className="mb-4 flex items-start justify-between gap-3 rounded-lg bg-accent-soft p-5">
                <p>
                  That one ended there. Nobody is told who decided, and your
                  other matches are still here.
                </p>
                <button
                  type="button"
                  onClick={() => updateJourney({ justEnded: false })}
                  aria-label="Dismiss"
                  className="-m-2 p-2"
                >
                  <X size={20} />
                </button>
              </div>
            )}

            <div className="grid items-start gap-4 lg:grid-cols-3">
              <MatchCard
                who={who}
                name={them.suggested.name}
                note={
                  agreed
                    ? `Your call is ${agreed}`
                    : sentBack
                      ? `You sent ${sentBack.length === 1 ? 'a time' : `${sentBack.length} times`}. ${them.They} picks next.`
                      : `${them.They} is free at these times. Tap one.`
                }
                highlight={!agreed && !sentBack}
              >
                {agreed ? (
                  <button
                    type="button"
                    onClick={() => updateJourney({ callTimes: without(me.callTimes, them.suggested.name) })}
                    className="btn-secondary w-full"
                  >
                    Change the time
                  </button>
                ) : sentBack ? null : (
                  <>
                    {SUGGESTED_TIMES.map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() =>
                          updateJourney({ callTimes: { ...me.callTimes, [them.suggested.name]: time } })
                        }
                        className="btn-primary w-full"
                      >
                        {time}
                      </button>
                    ))}
                    <Link
                      href={`/matches/schedule?with=${them.suggested.name}`}
                      className="mx-auto p-2.5 font-bold text-accent-strong underline underline-offset-4"
                    >
                      None of these work
                    </Link>
                  </>
                )}
              </MatchCard>

              <MatchCard
                who={who}
                name={them.calling.name}
                note={me.photo ? 'Your call is Thursday, 6:00 PM' : 'Your call is Thursday, 6:00 PM. Add your photo first. It stays hidden until you say yes.'}
              >
                <Link href={me.photo ? '/matches/call' : '/onboarding/photo'} className="btn-primary w-full">
                  {me.photo ? 'Join call' : 'Add my photo'}
                </Link>
              </MatchCard>

              <MatchCard
                who={who}
                name={them.chosen.name}
                note={
                  sent
                    ? `You sent ${sent.length === 1 ? 'a time' : `${sent.length} times`}. ${them.They} picks next.`
                    : 'You both chose each other'
                }
              >
                <Link href={`/matches/schedule?with=${them.chosen.name}`} className="btn-secondary w-full">
                  {sent ? 'Change the times' : 'Suggest times'}
                </Link>
              </MatchCard>
            </div>
          </>
        )}
      </main>
    </>
  )
}

const without = (times: Record<string, string>, name: string) =>
  Object.fromEntries(Object.entries(times).filter(([key]) => key !== name))

function MatchCard({
  who,
  name,
  note,
  highlight,
  children,
}: {
  who: 'woman' | 'man'
  name: string
  note: string
  highlight?: boolean
  children: ReactNode
}) {
  return (
    <section
      className={`rounded-lg border-2 bg-white p-5 ${highlight ? 'border-accent-strong' : 'border-accent-mid'}`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-full ${
            who === 'man' ? 'bg-accent-primary' : 'bg-accent-mid'
          }`}
        >
          <Logo variant="icon" height={26} bare />
        </span>
        <div>
          <h2 className="text-xl font-bold">{name}</h2>
          <p className="text-ink-muted">{note}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-2.5 empty:hidden">{children}</div>
    </section>
  )
}

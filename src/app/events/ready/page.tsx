'use client'

import Link from 'next/link'
import { Camera, Check, ChevronRight, IdCard, Mic } from 'lucide-react'
import AuthHeader from '@/components/auth/AuthHeader'
import { findEvent } from '@/data/events'
import { checksDone, useJourney, useReady } from '@/lib/journey'

export default function GetReadyPage() {
  const ready = useReady()
  const me = useJourney()
  const event = findEvent(me.joining)
  const allDone = checksDone(me)

  const checks = [
    {
      href: '/onboarding/verify-id',
      icon: IdCard,
      title: 'Check your NIN',
      text: 'So we know everyone is real',
      done: me.nin,
    },
    {
      href: '/onboarding/voice-intro',
      icon: Mic,
      title: 'Record your voice',
      text: '15 seconds is enough',
      done: me.voiceSeconds > 0,
    },
  ]

  return (
    <>
      <AuthHeader title={event ? 'Save your place' : 'Get ready'} backHref="/events" />

      {ready && (
        <main className="mx-auto max-w-md px-6 py-6">
          {event && (
            <div className="mb-6 rounded-lg bg-accent-mid px-5 py-4">
              <p className="font-display text-xl font-bold">{event.name}</p>
              <p>{event.subtitle}</p>
            </div>
          )}

          <h2 className="text-3xl font-bold leading-tight text-ink">
            {allDone ? "You're ready." : 'Two things, once.'}
          </h2>
          <p className="mt-2 text-ink-muted">
            Everyone in the room does these, so you know who you&apos;re
            talking to. Your name, your NIN and your picture stay hidden.
          </p>

          <div className="mt-5 flex flex-col gap-3">
            {checks.map(({ href, icon: Icon, title, text, done }) => {
              const inside = (
                <>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-strong">
                    {done ? <Check size={24} strokeWidth={3} /> : <Icon size={24} />}
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-lg font-bold">{title}</span>
                    <span className="block text-ink-muted">{done ? 'Done' : text}</span>
                  </span>
                  {!done && <ChevronRight size={22} className="text-accent-strong" />}
                </>
              )
              const row = 'flex items-center gap-4 rounded-lg border-2 border-accent-mid bg-white p-4'
              return done ? (
                <div key={href} className={row}>
                  {inside}
                </div>
              ) : (
                <Link key={href} href={href} className={`${row} hover:border-accent-strong`}>
                  {inside}
                </Link>
              )
            })}

            {!me.photo && (
              <div className="flex items-center gap-4 rounded-lg border-2 border-dashed border-accent-mid p-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-mid/40 text-ink-muted">
                  <Camera size={24} />
                </span>
                <span>
                  <span className="block font-display text-lg font-bold">Add a photo</span>
                  <span className="block text-ink-muted">Later, before your first call</span>
                </span>
              </div>
            )}
          </div>

          {allDone ? (
            <Link href="/events" className="btn-primary mt-7 w-full">
              See the events
            </Link>
          ) : (
            <p className="mt-7 text-ink-muted">
              You can stop and come back. We keep what you&apos;ve done.
            </p>
          )}
        </main>
      )}
    </>
  )
}

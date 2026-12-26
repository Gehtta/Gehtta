'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Pencil,
  Mic,
  Camera,
  SlidersHorizontal,
  Wallet,
  ChevronRight,
  BadgeCheck,
  Sparkles,
} from 'lucide-react'
import Sidebar from '@/components/home/Sidebar'
import AuthHeader from '@/components/auth/AuthHeader'
import Logo from '@/components/ui/Logo'
import { quizQuestions } from '@/data/quiz-questions'
import { ageOf, useJourney, useReady } from '@/lib/journey'
import { styleFor } from '@/lib/style'

export default function YouPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const ready = useReady()
  const me = useJourney()

  const answered = Object.keys(me.answers).length === quizQuestions.length
  const voice = `${Math.floor(me.voiceSeconds / 60)}:${String(me.voiceSeconds % 60).padStart(2, '0')}`
  const missing = [
    !me.nin && 'NIN check',
    !me.voiceSeconds && 'voice intro',
    !me.photo && 'photo',
  ].filter(Boolean)
  const percent = Math.round(((3 - missing.length) / 3) * 60 + 40)

  const manageItems = [
    {
      href: '/you/profile',
      icon: Pencil,
      title: 'Profile details',
      subtitle: 'Secret name, work, city',
    },
    {
      href: '/you/style',
      icon: Sparkles,
      title: 'Your style',
      subtitle: answered ? styleFor(me.answers).tags.join(', ') : 'Answer ten quick questions',
    },
    {
      href: me.voiceSeconds ? '/you/voice' : '/onboarding/voice-intro',
      icon: Mic,
      title: 'Voice introduction',
      subtitle: me.voiceSeconds ? `${voice}, ready to play` : 'Not recorded yet',
    },
    {
      href: me.photo ? '/you/photo' : '/onboarding/photo',
      icon: Camera,
      title: 'Photo and reveal',
      subtitle: me.photo ? 'Hidden until you both say yes' : 'Not added yet',
    },
    {
      href: '/you/preferences',
      icon: SlidersHorizontal,
      title: 'Matching preferences',
      subtitle: 'Traits, age range, distance',
    },
    { href: '/you/wallet', icon: Wallet, title: 'Wallet', subtitle: 'Balance and top-up' },
  ]

  return (
    <>
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <AuthHeader title="My profile" onMenuClick={() => setSidebarOpen(true)} />

      {ready && (
        <main className="mx-auto max-w-md px-6 py-8 lg:max-w-4xl">
          <div className="card-glass">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent-soft">
                  <Logo variant="icon" height={30} bare />
                </span>
                <div>
                  <p className="text-lg font-bold text-ink">{me.secretName}</p>
                  <p className="text-sm text-ink-muted">
                    {ageOf(me)} · {me.work} · {me.city}
                  </p>
                </div>
              </div>
              {me.nin && (
                <span className="flex shrink-0 items-center gap-1 rounded-pill bg-white px-3 py-1.5 text-sm font-semibold text-ink shadow-sm">
                  <BadgeCheck size={16} className="text-accent-strong" />
                  Verified
                </span>
              )}
            </div>

            <div className="mt-5 border-t border-accent-mid/30 pt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-muted">Profile readiness</span>
                <span className="font-semibold text-ink">{percent}% complete</span>
              </div>
              <div className="mt-2 h-2 w-full rounded-pill bg-accent-mid/40">
                <div
                  className="h-2 rounded-pill bg-accent-strong"
                  style={{ width: `${percent}%` }}
                />
              </div>
              {missing.length > 0 && (
                <p className="mt-3 text-ink-muted">Still to do: {missing.join(', ')}.</p>
              )}
            </div>
          </div>

          <h2 className="mb-3 mt-7 text-xl font-bold">Manage</h2>
          <div className="grid gap-3 lg:grid-cols-2">
            {manageItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-lg border border-accent-mid bg-white p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft">
                  <item.icon size={18} className="text-accent-strong" />
                </span>
                <div className="flex-1">
                  <p className="font-semibold text-ink">{item.title}</p>
                  <p className="text-sm text-ink-muted">{item.subtitle}</p>
                </div>
                <ChevronRight size={18} className="text-ink-muted" />
              </Link>
            ))}
          </div>
        </main>
      )}
    </>
  )
}

'use client'

import Link from 'next/link'
import { Calendar, Heart, MessageCircle, Phone, Wallet } from 'lucide-react'
import AuthHeader from '@/components/auth/AuthHeader'
import { people } from '@/data/people'
import { useJourney, useReady } from '@/lib/journey'

export default function NotificationsPage() {
  const ready = useReady()
  const { attended, who } = useJourney()
  const them = people[who]

  // Example news until real notifications come from the backend
  const news = [
    { icon: Phone, title: `${them.suggested.name} sent you times for a call`, time: '2 hours ago', href: '/matches' },
    { icon: Heart, title: `You and ${them.chosen.name} chose each other`, time: '5 hours ago', href: '/matches' },
    { icon: Wallet, title: 'Your wallet was topped up with ₦5,000', time: 'Yesterday', href: '/you/wallet' },
    { icon: Calendar, title: 'A few places are left in Gehtta Classic', time: 'Yesterday', href: '/events' },
    { icon: MessageCircle, title: 'Someone replied to your Circle post', time: '2 days ago', href: '/circle' },
  ]

  return (
    <>
      <AuthHeader title="Notifications" backHref="/home" />

      {ready && (
        <main className="mx-auto max-w-md px-6 py-6">
          {attended ? (
            <div className="flex flex-col gap-3">
              {news.map(({ icon: Icon, title, time, href }) => (
                <Link
                  key={title}
                  href={href}
                  className="flex items-center gap-3 rounded-lg border-2 border-accent-mid bg-white p-4 hover:border-accent-strong"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft">
                    <Icon size={20} className="text-accent-strong" />
                  </span>
                  <span className="flex-1">
                    <span className="block">{title}</span>
                    <span className="block text-[15px] text-ink-muted">{time}</span>
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="pt-10 text-center">
              <h2 className="text-2xl font-bold">Nothing yet.</h2>
              <p className="mt-2 text-ink-muted">
                After your first evening, matches and call times show up here.
              </p>
              <Link href="/events" className="btn-primary mt-6">
                See the events
              </Link>
            </div>
          )}
        </main>
      )}
    </>
  )
}

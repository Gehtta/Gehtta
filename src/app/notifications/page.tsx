import Link from 'next/link'
import { Heart, Calendar, Wallet, Users, MessageCircle } from 'lucide-react'
import AuthHeader from '@/components/auth/AuthHeader'

// Example data standing in for a real notifications feed, which needs a
// backend to generate these events as they actually happen
const notifications = [
  {
    id: '1',
    icon: Heart,
    title: 'Your match wants to reveal — respond within 24h',
    time: '2h ago',
    href: '/matches',
  },
  {
    id: '2',
    icon: Calendar,
    title: 'Confirm your call time with Zainab',
    time: '5h ago',
    href: '/matches/schedule/review',
  },
  {
    id: '3',
    icon: Wallet,
    title: 'Your wallet top-up was successful (+₦5,000)',
    time: '1d ago',
    href: '/you/wallet',
  },
  {
    id: '4',
    icon: Users,
    title: '3 spots left in Gehtta Classic tonight',
    time: '1d ago',
    href: '/events',
  },
  {
    id: '5',
    icon: MessageCircle,
    title: 'New reply on your Circle post',
    time: '2d ago',
    href: '/circle',
  },
]

export default function NotificationsPage() {
  return (
    <>
      <AuthHeader title="Notifications" backHref="/home" />

      <main className="mx-auto max-w-md px-6 py-8">
        <div className="flex flex-col gap-3">
          {notifications.map((n) => (
            <Link
              key={n.id}
              href={n.href}
              className="flex items-center gap-3 rounded-lg border border-accent-mid bg-white p-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft">
                <n.icon size={18} className="text-accent-primary" />
              </span>
              <div className="flex-1">
                <p className="text-sm text-ink">{n.title}</p>
                <p className="mt-0.5 text-xs text-ink-muted">{n.time}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </>
  )
}
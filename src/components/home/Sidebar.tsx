'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { X, Home, Calendar, Heart, Users, User } from 'lucide-react'
import Logo from '@/components/ui/Logo'
import { useJourney } from '@/lib/journey'

const navItems = [
  { label: 'Home', href: '/home', icon: Home },
  { label: 'Events', href: '/events', icon: Calendar },
  { label: 'Matches', href: '/matches', icon: Heart },
  { label: 'Circle', href: '/circle', icon: Users },
  { label: 'You', href: '/you', icon: User },
]

type Props = {
  open: boolean
  onClose: () => void
}

/** Shared by the slide-out menu on phones and the fixed one on wide screens. */
export function SidebarContent({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname()
  const { secretName, city } = useJourney()

  return (
    <>
      <div className="flex items-center justify-between">
        <Logo variant="full" height={26} />
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="-m-3 p-3"
          >
            <X size={20} className="text-ink-muted" />
          </button>
        )}
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-lg bg-accent-soft/60 p-3">
        <Logo variant="icon" height={36} />
        <div>
          <p className="font-semibold text-ink">&ldquo;{secretName}&rdquo;</p>
          <p className="text-xs text-ink-muted">Anonymous · {city}</p>
        </div>
      </div>

      <nav aria-label="Main" className="mt-6 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              aria-current={isActive ? 'page' : undefined}
              className={`flex items-center gap-3 rounded-md px-3 py-3 text-base font-medium transition-colors ${
                isActive
                  ? 'bg-accent-primary/50 text-ink'
                  : 'text-ink-muted hover:bg-accent-soft/50'
              }`}
            >
              <Icon size={20} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <p className="mt-auto pt-6 text-xs text-ink-muted">
        Names stay hidden until you both choose to reveal.
      </p>
    </>
  )
}

export default function Sidebar({ open, onClose }: Props) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden">
      <div className="flex w-72 flex-col bg-white px-5 py-6 shadow-soft animate-slide-in-left">
        <SidebarContent onClose={onClose} />
      </div>

      {/* Tapping outside the menu closes it */}
      <div
        className="flex-1 bg-ink/30 animate-backdrop-fade-in"
        onClick={onClose}
      />
    </div>
  )
}

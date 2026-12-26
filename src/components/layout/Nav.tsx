'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import Logo from '@/components/ui/Logo'

const links = [
  { label: 'How it works', href: '#how' },
  { label: 'Why Gehtta', href: '#why' },
  { label: 'Host an event', href: '#host' },
  { label: 'Safety', href: '#safety' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav aria-label="Main" className="relative z-10 mx-auto max-w-[1536px] px-5 py-4 md:px-8 lg:px-12">
      <div className="flex items-center justify-between gap-4">
        <Link href="/" aria-label="Gehtta home">
          <Logo variant="full" height={34} priority />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="font-semibold text-ink hover:text-accent-strong">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <Link
            href="/signin"
            className="rounded-pill bg-bg px-5 py-2.5 font-bold text-ink hover:bg-white"
          >
            Sign in
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="p-2.5 text-ink md:hidden"
            aria-label={open ? 'Close menu' : 'Open the menu'}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="absolute inset-x-5 top-full flex flex-col rounded-lg bg-white p-3 shadow-soft md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-4 py-3 text-lg font-semibold text-ink hover:bg-accent-soft"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

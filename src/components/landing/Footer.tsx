import Link from 'next/link'
import Logo from '@/components/ui/Logo'

const links = [
  { label: 'How it works', href: '#how' },
  { label: 'Why Gehtta', href: '#why' },
  { label: 'Host an event', href: '#host' },
  { label: 'Safety', href: '#safety' },
]

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1536px] flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8 lg:px-12">
      <div>
        <Logo variant="full" height={28} />
        <p className="mt-2 text-sm text-ink-muted">© 2026 Gehtta</p>
      </div>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="py-2 hover:text-accent-strong">
            {link.label}
          </a>
        ))}
        <Link href="/signin" className="py-2 hover:text-accent-strong">
          Sign in
        </Link>
      </nav>
    </footer>
  )
}

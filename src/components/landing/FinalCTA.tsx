import Link from 'next/link'

export default function FinalCTA() {
  return (
    <section className="bg-accent-soft px-5 py-20 text-center md:py-32">
      <h2 className="mx-auto max-w-4xl text-[clamp(2.6rem,6.4vw,5rem)] font-bold leading-none tracking-tight text-balance">
        Somebody interesting is about to say hello.
      </h2>
      <p className="mt-6 text-xl">Come as your secret self.</p>
      <Link href="/signup" className="inline-flex items-center justify-center rounded-pill bg-ink px-8 py-4 text-lg font-bold text-bg transition-colors hover:bg-accent-strong mt-8">
        Join free
      </Link>
      <p className="mt-5 text-ink-muted">For women and men, 18 and over.</p>
    </section>
  )
}

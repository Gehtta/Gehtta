import Link from 'next/link'
import Nav from '@/components/layout/Nav'
import VoicePicker from '@/components/landing/VoicePicker'

export default function Hero() {
  return (
    <header className="relative bg-accent-mid pb-28 md:pb-36">
      <Nav />

      <div className="relative z-[1] mx-auto flex max-w-[1536px] flex-col gap-10 px-5 pt-6 md:px-8 lg:px-12 md:pt-6 lg:flex-row lg:items-center lg:gap-16">
        <div className="min-w-0 flex-1">
          <h1 className="text-[clamp(2.9rem,7vw,6.75rem)] font-bold leading-[0.98] tracking-tight text-balance">
            Hear him before you see him.
          </h1>
          <p className="mt-6 max-w-xl text-lg md:text-xl">
            Gehtta is blind speed dating for African women who want to get out,
            meet good men and end up somewhere real. You listen to a minute of
            his voice, rate who he is, and decide if he ever gets to see your
            face.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/signup" className="inline-flex items-center justify-center rounded-pill bg-ink px-8 py-4 text-lg font-bold text-bg transition-colors hover:bg-accent-strong">
              Join free
            </Link>
            <a href="#how" className="py-3 font-bold underline underline-offset-4 hover:text-accent-strong">
              See how an evening goes
            </a>
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <VoicePicker />
        </div>
      </div>

      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-24 w-full md:h-44"
      >
        <path
          d="M0 120C80 60 190 60 260 110 320 40 470 30 550 100 620 50 740 60 800 120 880 40 1040 40 1110 110 1180 60 1330 50 1440 120V220H0z"
          className="fill-accent-soft"
        />
        <path
          d="M0 170C110 110 230 120 310 165 400 110 530 115 610 170 700 115 860 110 940 170 1040 120 1180 120 1260 168 1330 130 1400 130 1440 150V220H0z"
          className="fill-bg"
        />
      </svg>
    </header>
  )
}

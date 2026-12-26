import Link from 'next/link'

const seats = ['Friend', 'Friend', 'Friend', 'Friend', 'Friend', 'Friend', 'Gehtta', 'Gehtta']

export default function HostSection() {
  return (
    <section
      id="host"
      className="mx-auto flex max-w-[1536px] scroll-mt-0 flex-col gap-12 px-5 py-16 md:px-8 lg:px-12 md:py-16 lg:flex-row lg:items-center lg:gap-16"
    >
      <div className="min-w-0 flex-1 rounded-[34px] bg-accent-soft p-6 md:p-10">
        <div
          role="img"
          aria-label="Eight places: six for your friends and two kept for Gehtta members"
          className="grid grid-cols-4 gap-3 md:gap-4"
        >
          {seats.map((seat, i) => (
            <span
              key={i}
              className={`flex aspect-square items-center justify-center rounded-full text-xs font-bold sm:text-base ${
                seat === 'Gehtta' ? 'bg-accent-strong text-bg' : 'bg-bg'
              }`}
            >
              {seat}
            </span>
          ))}
        </div>
      </div>

      <div className="min-w-0 flex-1 text-lg">
        <h2 className="text-4xl font-bold leading-[1.04] md:text-6xl">
          Host a night for your own people
        </h2>
        <p className="mt-5">
          Set the number of places, the time and the age range, then share your
          link. Only people with the link can ask to join.
        </p>
        <p className="mt-4">
          We keep two places for Gehtta members, so there is always someone new
          in the room. Prefer friends of friends only? Upgrade to a fully
          private night.
        </p>
        <Link href="/signup" className="inline-flex items-center justify-center rounded-pill bg-ink px-8 py-4 text-lg font-bold text-bg transition-colors hover:bg-accent-strong mt-7">
          Host an event
        </Link>
      </div>
    </section>
  )
}

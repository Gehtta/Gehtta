import MaskPortrait from '@/components/landing/MaskPortrait'

const points = [
  {
    title: "See more than one man. That's the idea.",
    text: "Go on one date or five. You don't owe anyone an exclusive after one good chat. When somebody is worth stopping for, tell Gehtta you're taken.",
  },
  {
    title: 'He speaks first.',
    text: "A man can't win you over with a car, a filter or a caption. He has a minute and his own words.",
  },
  {
    title: 'No is private.',
    text: 'If you pass on someone, he sees "not this time" and nothing more.',
  },
]

export default function NotOnDisplay() {
  return (
    <section className="bg-accent-primary">
      <div className="mx-auto flex max-w-[1536px] flex-col gap-12 px-5 py-16 md:px-8 lg:px-12 md:py-16 lg:flex-row lg:items-center lg:gap-16">
        <div className="min-w-0 flex-1">
          <h2 className="text-[clamp(2.4rem,5.6vw,4.4rem)] font-bold leading-none tracking-tight">
            You are not on display here.
          </h2>
          <p className="mt-5 font-display text-2xl font-medium leading-snug md:text-3xl">
            She&apos;ll take the mask off when she likes.
          </p>
          <div className="mt-8 flex flex-col gap-6 text-lg">
            {points.map((point) => (
              <div key={point.title}>
                <h3 className="text-xl font-bold">{point.title}</h3>
                <p className="mt-1">{point.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <MaskPortrait />
        </div>
      </div>
    </section>
  )
}

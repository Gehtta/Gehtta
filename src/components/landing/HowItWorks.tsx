const steps = [
  {
    title: 'Listen',
    text: 'Everyone in the room records one minute. You hear them one after another, by secret name.',
    tile: 'bg-accent-soft',
    art: (
      <svg width="150" height="90" viewBox="0 0 150 90" className="stroke-accent-strong" strokeWidth="8" strokeLinecap="round">
        <path d="M10 36v18M28 24v42M46 10v70M64 30v30M82 18v54M100 6v78M118 28v34M136 38v14" />
      </svg>
    ),
  },
  {
    title: 'Rate the person',
    text: 'Score what you heard and tag it: warm, funny, thoughtful, confident. There is nothing else to score.',
    tile: 'bg-accent-primary',
    art: (
      <span className="font-display text-[92px] font-bold leading-none">
        8<span className="ml-1.5 text-4xl">/10</span>
      </span>
    ),
  },
  {
    title: 'Talk, voice only',
    text: 'When you both choose each other, you get a private call. Still no faces, still no numbers.',
    tile: 'bg-accent-mid',
    art: (
      <svg width="150" height="110" viewBox="0 0 150 110">
        <path className="fill-bg" d="M12 14h78a12 12 0 0 1 12 12v30a12 12 0 0 1-12 12H42L22 86V68H12A12 12 0 0 1 0 56V26a12 12 0 0 1 12-12z" />
        <path className="fill-ink" d="M72 40h64a12 12 0 0 1 12 12v28a12 12 0 0 1-12 12h-4v14l-18-14H72a12 12 0 0 1-12-12V52a12 12 0 0 1 12-12z" />
      </svg>
    ),
  },
  {
    title: "Reveal, or don't",
    text: 'Faces appear only when both of you say yes. If either says no, nobody is told who.',
    tile: 'bg-ink',
    art: (
      <svg width="170" height="90" viewBox="0 0 170 90" fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path className="stroke-accent-primary" d="M32 16h22c12 0 22 5 30 12 8-7 18-12 30-12h22a10 10 0 0 1 10 10v18a26 26 0 0 1-26 26c-12 0-26 4-36 13-10-9-24-13-36-13A26 26 0 0 1 22 44V26a10 10 0 0 1 10-10z" />
        <path className="stroke-accent-soft" d="M44 42c10 0 16 4 19 14M124 42c-10 0-16 4-19 14" />
      </svg>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-[1536px] scroll-mt-6 px-5 pb-16 pt-6 md:px-8 lg:px-12 md:pb-16">
      <h2 className="max-w-3xl lg:max-w-none text-4xl font-bold leading-[1.04] md:text-6xl">
        One evening, four small decisions, all of them yours
      </h2>
      <ol className="mt-10 grid gap-x-7 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <li key={step.title}>
            <div
              aria-hidden="true"
              className={`flex h-44 lg:h-52 items-center justify-center rounded-[28px] ${step.tile}`}
            >
              {step.art}
            </div>
            <h3 className="mt-4 text-2xl font-bold">{step.title}</h3>
            <p className="mt-1.5 text-[17px]">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

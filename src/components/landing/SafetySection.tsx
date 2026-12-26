const items = [
  { title: 'Your face', text: 'Your photo stays locked until you both agree to reveal.' },
  { title: 'Your real name', text: 'Guests know your secret name only.' },
  { title: 'Your number', text: 'Every call happens inside Gehtta. Nobody gets your phone line.' },
  { title: 'Your answer', text: "If you say no, he isn't told it was you." },
]

export default function SafetySection() {
  return (
    <section id="safety" className="scroll-mt-0 bg-ink text-bg">
      <div className="mx-auto max-w-[1536px] px-5 py-16 md:px-8 lg:px-12 md:py-16">
        <h2 className="max-w-3xl text-4xl lg:max-w-none font-bold leading-[1.04] md:text-6xl">
          Some things are only yours to tell
        </h2>
        <p className="mt-5 text-lg md:text-xl">
          What he never sees unless you allow it:
        </p>
        <dl className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.title}>
              <dt className="font-display text-xl font-bold text-accent-primary">{item.title}</dt>
              <dd className="mt-1.5 text-[17px]">{item.text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-12 max-w-3xl border-t border-white/20 pt-7 text-[17px]">
          Everyone on Gehtta is 18 or over and checks in with their NIN slip
          before their first event. It&apos;s only for
          verification. We don&apos;t show anyone your full name or anything
          from your NIN, and the slip isn&apos;t kept.
        </p>
      </div>
    </section>
  )
}

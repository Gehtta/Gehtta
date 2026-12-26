// Each picture carries a stretch of the same road. Side by side they join up.
const stops = [
  {
    title: 'Get out of the chat',
    text: 'Pick an evening and turn up, from your sofa or with your friends. Several real conversations in one night, and no endless texting.',
    road: 'M-400 190H0C70 190 90 222 180 222S290 190 360 190',
    art: (
      <>
        <path className="fill-accent-primary" d="M112 40h120v160H112z" />
        <path className="fill-[#FFF6D6]" d="M126 54h92v146h-92z" />
        <path className="fill-accent-strong" d="M126 54l52 20v138l-52-12z" />
        <circle className="fill-accent-soft" cx="167" cy="142" r="5" />
      </>
    ),
  },
  {
    title: 'Find out who he is early',
    text: "You both answer ten questions about trust, care and how you handle disagreement. You learn what he's like before you learn what he looks like.",
    road: 'M0 190C80 190 100 160 180 160S280 190 360 190',
    art: (
      <>
        <path className="fill-bg" d="M82 26h110a16 16 0 0 1 16 16v44a16 16 0 0 1-16 16h-66l-26 22v-22H82a16 16 0 0 1-16-16V42a16 16 0 0 1 16-16z" />
        <path className="stroke-accent-strong" strokeWidth="7" strokeLinecap="round" fill="none" d="M94 58v12M110 48v32M126 54v20M142 44v40M158 52v24M174 59v10" />
        <path className="fill-accent-strong" d="M196 66h86a16 16 0 0 1 16 16v36a16 16 0 0 1-16 16h-8v18l-24-18h-54a16 16 0 0 1-16-16V82a16 16 0 0 1 16-16z" />
        <path className="stroke-bg" strokeWidth="6" strokeLinecap="round" d="M204 92h70M204 110h46" />
      </>
    ),
  },
  {
    title: 'Take it somewhere',
    text: 'When it is mutual, Gehtta keeps it moving: a call, a reveal, then a table for two. You decide every step, and you can stop at any of them.',
    road: 'M0 190C70 190 100 216 180 216S290 190 360 190H760',
    art: (
      <>
        <path className="fill-bg" d="M92 118h176l-12 16H104z" />
        <path className="fill-bg" d="M172 134h16v64h-16z" />
        <path className="fill-accent-primary" d="M124 54h40c0 24-8 40-20 40s-20-16-20-40zM196 54h40c0 24-8 40-20 40s-20-16-20-40z" />
        <path className="stroke-accent-primary" strokeWidth="6" strokeLinecap="round" d="M144 94v22M216 94v22M132 117h24M204 117h24" />
        <path className="fill-accent-strong" d="M180 28c-7-12-24-6-22 7 1 9 13 15 22 23 9-8 21-14 22-23 2-13-15-19-22-7z" />
      </>
    ),
  },
]

export default function GoingSomewhere() {
  return (
    <section id="why" className="scroll-mt-0 overflow-x-clip bg-accent-mid">
      <div className="mx-auto max-w-[1536px] py-16 md:py-16">
        <div className="px-5 md:px-8 lg:px-12 lg:flex lg:items-end lg:gap-16">
          <h2 className="text-[clamp(2.4rem,5.6vw,4.4rem)] font-bold leading-none tracking-tight lg:flex-1">
            Get out. Meet him. Go somewhere with it.
          </h2>
          <div className="mt-6 max-w-xl text-lg lg:mt-0 lg:flex-1">
            <p>
              You&apos;ve built the career, the friendships and the life. You
              don&apos;t need three more months of &ldquo;good morning
              dear&rdquo; from a man who never names a day.
            </p>
            <p className="mt-4 font-bold">
              Gehtta is for women who are ready to be out in the world, and in
              something that is actually heading somewhere.
            </p>
          </div>
        </div>

        <ol className="mt-12 grid gap-y-12 md:mt-6 md:grid-cols-3">
          {stops.map((stop) => (
            <li key={stop.title}>
              <svg viewBox="0 0 360 250" aria-hidden="true" className="block w-full overflow-visible">
                <path d={stop.road} fill="none" className="stroke-ink" strokeWidth="34" />
                <path d={stop.road} fill="none" className="stroke-bg" strokeWidth="3" strokeDasharray="16 14" />
                {stop.art}
              </svg>
              <div className="mt-3 px-5 md:px-8 lg:px-12">
                <h3 className="text-2xl font-bold">{stop.title}</h3>
                <p className="mt-1.5 text-[17px]">{stop.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/*
  Uses the theme variables set in App.jsx (--accent, --glow, --glow-soft),
  so it follows whichever hero style is active. Ink #14171c and muted #5b6068 are fixed.
*/

const technologyGroups = {
  frontend: {
    title: 'Frontend',
    note: 'My strongest area',
    technologies: ['React', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  backend: {
    title: 'Backend & data',
    note: 'Growing through projects',
    technologies: ['Node.js', 'Express.js', 'MongoDB'],
  },
  tools: {
    title: 'Tools & platforms',
    note: 'Part of my daily workflow',
    technologies: ['Git', 'GitHub', 'VS Code', 'Vite', 'Vercel', 'netlify'],
  },
  practice: {
    title: 'What I practise',
    note: 'Skills I use while building',
    technologies: [
      'REST APIs',
      'React Native',
      'Responsive design',
      'API integration',
      'Debugging',
      'App devlopment',
      'AI-implementation',
    ],
  },
}

const glass =
  'rounded-2xl border border-white/70 bg-white/55 p-6 shadow-[0_20px_60px_-30px_rgba(20,23,28,0.25),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-[#14171c]/5 backdrop-blur-xl max-sm:p-4'

const pill =
  'rounded-full border border-[#14171c]/10 bg-white/60 px-3.5 py-1.5 text-xs font-medium text-[#2b2f36] max-sm:px-2.5 max-sm:py-1 max-sm:text-[11px]'

function Pills({ items }) {
  return (
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0 max-sm:gap-1.5">
      {items.map((item) => (
        <li className={pill} key={item}>
          {item}
        </li>
      ))}
    </ul>
  )
}

function Technologies() {
  const { frontend, backend, tools, practice } = technologyGroups

  return (
    <section
      className="mx-auto max-w-[1240px] scroll-mt-8 border-t border-[#14171c]/10 py-20 max-sm:py-14"
      id="technologies"
      aria-labelledby="technologies-heading"
    >
      <div className="mb-10 flex items-end justify-between gap-8 max-sm:mb-8 max-sm:flex-col max-sm:items-start">
        <div>
          <p className="mb-5 flex items-center gap-2.5 text-xs font-semibold tracking-[0.06em] text-[#5b6068]">
            <span
              className="h-[7px] w-[7px] rounded-full bg-[color:var(--glow)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--glow)_20%,transparent)]"
              aria-hidden="true"
            />
            Tools in my toolkit
          </p>
          <h2
            className="m-0 font-serif text-[clamp(40px,5.5vw,68px)] font-medium leading-none tracking-[-0.06em] text-[#14171c]"
            id="technologies-heading"
          >
            What I work with.
          </h2>
        </div>
        <p className="mb-1 max-w-[340px] text-sm leading-7 text-[#5b6068]">
          A front-end foundation, with backend skills growing one project at a time.
        </p>
      </div>

      {/* bento: one dark tall card for the strongest area, glass for the rest */}
      <div className="grid grid-cols-[1.1fr_0.9fr] gap-4 max-md:grid-cols-1 max-sm:grid-cols-2 max-sm:gap-3">
        <article
          className="relative flex min-h-[440px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#14171c] p-6 text-white shadow-[0_30px_60px_-30px_rgba(20,23,28,0.6)] max-md:row-span-1 max-sm:col-span-2 max-sm:min-h-0 max-sm:p-4 row-span-2"
          style={{
            backgroundImage:
              'radial-gradient(90% 70% at 0% 0%, color-mix(in srgb, var(--glow) 30%, transparent), transparent 60%), radial-gradient(60% 50% at 100% 100%, color-mix(in srgb, var(--glow-soft) 10%, transparent), transparent 60%), linear-gradient(160deg, #14171c, #1e2229)',
          }}
        >
          <div className="mb-6 flex items-start justify-between gap-4 max-sm:mb-4 max-sm:gap-2">
            <h3 className="m-0 font-serif text-3xl font-medium tracking-[-0.04em] text-white max-sm:text-2xl">
              {frontend.title}
            </h3>
            <span className="shrink-0 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-[#d5d9e0] max-sm:px-2 max-sm:py-1 max-sm:text-[10px]">
              {frontend.note}
            </span>
          </div>

          {/* tiles: the first technology is the lead tile, the rest sit in a 2-column grid */}
          <ul className="m-0 grid flex-1 list-none grid-cols-2 grid-rows-[1.6fr_1fr_1fr] gap-3 p-0 max-sm:flex-none max-sm:auto-rows-[76px] max-sm:grid-rows-none max-sm:gap-2">
            {frontend.technologies.map((technology, index) => (
              <li
                key={technology}
                className={`relative flex items-end overflow-hidden rounded-xl border border-white/10 p-4 font-serif tracking-[-0.03em] text-white max-sm:p-3 ${
                  index === 0
                    ? 'col-span-2 text-[clamp(38px,4.6vw,58px)] leading-none max-sm:text-[30px]'
                    : 'bg-white/[0.06] text-[clamp(20px,2vw,26px)] leading-tight max-sm:text-[17px]'
                }`}
                style={
                  index === 0
                    ? {
                        backgroundImage:
                          'linear-gradient(135deg, color-mix(in srgb, var(--glow) 38%, transparent), rgba(255,255,255,0.04))',
                      }
                    : undefined
                }
              >
                {index === 0 && (
                  <>
                    <span aria-hidden="true" className="absolute -right-12 -top-12 h-44 w-44 rounded-full border border-white/15" />
                    <span aria-hidden="true" className="absolute -right-4 -top-4 h-28 w-28 rounded-full border border-dashed border-white/15" />
                  </>
                )}
                <span className="relative">{technology}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className={glass}>
          <h3 className="m-0 font-serif text-2xl font-medium tracking-[-0.04em] text-[#14171c] max-sm:text-xl">
            {backend.title}
          </h3>
          <p className="mb-6 mt-1.5 text-xs text-[#5b6068] max-sm:mb-4">{backend.note}</p>
          <Pills items={backend.technologies} />
        </article>

        <article className={glass}>
          <h3 className="m-0 font-serif text-2xl font-medium tracking-[-0.04em] text-[#14171c] max-sm:text-xl">
            {tools.title}
          </h3>
          <p className="mb-6 mt-1.5 text-xs text-[#5b6068] max-sm:mb-4">{tools.note}</p>
          <Pills items={tools.technologies} />
        </article>

        <article
          className={`${glass} col-span-2 grid grid-cols-[minmax(0,0.45fr)_minmax(0,1fr)] items-start gap-6 max-md:col-span-1 max-md:grid-cols-1 max-sm:col-span-2`}
        >
          <div>
            <h3 className="m-0 font-serif text-2xl font-medium tracking-[-0.04em] text-[#14171c]">
              {practice.title}
            </h3>
            <p className="mb-0 mt-1.5 text-xs text-[#5b6068]">{practice.note}</p>
          </div>
          <Pills items={practice.technologies} />
        </article>
      </div>
    </section>
  )
}

export default Technologies

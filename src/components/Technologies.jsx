import { useState } from 'react'
import ArrowUpRight from './ArrowUpRight.jsx'

/*
  Uses the theme variables set in App.jsx (--accent, --glow, --glow-soft),
  so it follows whichever hero style is active. Ink #14171c and muted #5b6068 are fixed.

  Three layouts, switched with the Switch button:
  1. The bento    (your original layout, unchanged)
  2. The marquee  (huge words scrolling sideways, one row per group)
  3. The orbit    (the stack as rings that slowly turn around the center)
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

const technologyLayouts = [
  { name: 'The bento' },
  { name: 'The marquee' },
  { name: 'The orbit' },
]

const glass =
  'rounded-2xl border border-white/70 bg-white/55 p-6 shadow-[0_20px_60px_-30px_rgba(20,23,28,0.25),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-[#14171c]/5 backdrop-blur-xl max-sm:p-4'

const pill =
  'rounded-full border border-[#14171c]/10 bg-white/60 px-3.5 py-1.5 text-xs font-medium text-[#2b2f36] max-sm:px-2.5 max-sm:py-1 max-sm:text-[11px]'

// the same dark card background used in the bento, reused by the new layouts
const darkGlow =
  'radial-gradient(90% 70% at 0% 0%, color-mix(in srgb, var(--glow) 30%, transparent), transparent 60%), radial-gradient(60% 50% at 100% 100%, color-mix(in srgb, var(--glow-soft) 10%, transparent), transparent 60%), linear-gradient(160deg, #14171c, #1e2229)'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--glow)]'

/*
  The two animations used by layouts 2 and 3.
  (You can move these two @keyframes into index.css if you prefer.)
  The global reduced-motion rule in index.css stops them for people who ask for less motion.
*/
const animationStyles = `
@keyframes tech-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@keyframes tech-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
`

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

/* the curved arrow that points at the Switch note (smaller on phones) */
function CurvedArrow() {
  return (
    <svg
      className="absolute bottom-0 right-[calc(100%+5px)] h-[43px] w-[66px] rotate-[-8deg] overflow-visible stroke-[#5b6068] stroke-2 [stroke-linecap:round] [stroke-linejoin:round] max-sm:right-[calc(100%+2px)] max-sm:h-[32px] max-sm:w-10"
      viewBox="0 0 76 48"
      fill="none"
      aria-hidden="true"
    >
      <path d="M3 7c22-8 45 0 47 17 1 9-8 14-18 11" />
      <path d="m37 28-7 7 9 4" />
    </svg>
  )
}

/* ================= Layout 2: the marquee ================= */

/*
  One row = one group. The words scroll sideways forever, and the row pauses when you hover it.
  Words alternate between solid and outline. Frontend is the biggest row, on a dark band,
  because it's the strongest area. The word list is written twice so the loop has no gap.
*/
const marqueeSizes = [
  'text-[clamp(52px,9vw,128px)]',
  'text-[clamp(40px,6.6vw,92px)]',
  'text-[clamp(40px,6.6vw,92px)]',
  'text-[clamp(32px,5vw,72px)]',
]

function MarqueeRow({ group, index }) {
  const isDark = index === 0
  const reverse = index % 2 === 1
  const duration = group.technologies.length * 6 + 10

  // one copy of the words. The second copy is hidden from screen readers.
  function wordSet(hidden) {
    return (
      <ul
        className="m-0 flex shrink-0 list-none items-center p-0"
        aria-hidden={hidden ? 'true' : undefined}
      >
        {group.technologies.map((technology, i) => {
          const isOutline = i % 2 === 1
          const solid = isDark ? 'text-white' : 'text-[#14171c]'
          const outline = isDark
            ? 'text-transparent [-webkit-text-stroke:1.5px_#ffffff] max-sm:[-webkit-text-stroke-width:1px]'
            : 'text-transparent [-webkit-text-stroke:1.5px_#14171c] max-sm:[-webkit-text-stroke-width:1px]'

          return (
            <li className={`flex shrink-0 items-center ${marqueeSizes[index]}`} key={technology}>
              <span
                className={`whitespace-nowrap pb-[0.1em] font-serif leading-none tracking-[-0.04em] ${
                  isOutline ? outline : solid
                }`}
              >
                {technology}
              </span>
              <span
                aria-hidden="true"
                className="mx-[0.35em] h-[0.12em] w-[0.12em] shrink-0 rounded-full bg-[color:var(--glow)]"
              />
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <div
      className={
        isDark
          ? 'relative overflow-hidden rounded-3xl border border-white/10 bg-[#14171c] py-6 text-white max-sm:py-5'
          : 'py-5 max-sm:py-4'
      }
      style={isDark ? { backgroundImage: darkGlow } : undefined}
    >
      <p
        className={`m-0 mb-3 flex items-center gap-2.5 text-xs font-semibold tracking-[0.06em] max-sm:mb-2 ${
          isDark ? 'px-6 text-[#d5d9e0] max-sm:px-4' : 'text-[#5b6068]'
        }`}
      >
        <span
          className="h-[7px] w-[7px] rounded-full bg-[color:var(--glow)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--glow)_20%,transparent)]"
          aria-hidden="true"
        />
        {group.title}
        <span className="font-normal opacity-70">/ {group.note}</span>
      </p>

      {/* the viewport: edges fade out so the words slide in and out softly */}
      <div className="group overflow-hidden [-webkit-mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div
          className="flex w-max group-hover:[animation-play-state:paused]"
          style={{
            animationName: 'tech-marquee',
            animationDuration: `${duration}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite',
            animationDirection: reverse ? 'reverse' : 'normal',
          }}
        >
          {wordSet(false)}
          {wordSet(true)}
        </div>
      </div>
    </div>
  )
}

function MarqueeLayout() {
  const groups = Object.values(technologyGroups)

  return (
    <div className="flex flex-col gap-2">
      {groups.map((group, index) => (
        <MarqueeRow group={group} index={index} key={group.title} />
      ))}
    </div>
  )
}

/* ================= Layout 3: the orbit ================= */

/*
  Four rings around a center. Frontend is the inner ring (the core), and the rest grow outward.
  Each ring turns slowly (alternating directions). The labels turn the opposite way,
  so the text always stays upright. Hover or tap a name on the right to highlight its ring.
  Everything is sized in % of the diagram, so it scales down to a phone.
*/
const orbitRings = [
  { size: 44, duration: 90 },
  { size: 60, duration: 120 },
  { size: 76, duration: 150 },
  { size: 92, duration: 180 },
]

function OrbitLayout() {
  const groups = Object.values(technologyGroups)
  const [active, setActive] = useState(null)

  return (
    <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] items-center gap-[clamp(24px,5vw,72px)] max-md:grid-cols-1">
      {/* the diagram */}
      <div className="relative mx-auto aspect-square w-full max-w-[600px]" aria-hidden="true">
        {/* soft glow behind everything */}
        <span
          className="absolute inset-[12%] rounded-full blur-3xl"
          style={{ background: 'color-mix(in srgb, var(--glow) 22%, transparent)' }}
        />

        {groups.map((group, ringIndex) => {
          const { size, duration } = orbitRings[ringIndex]
          const reverse = ringIndex % 2 === 1
          const isActive = active === ringIndex
          const isDimmed = active !== null && !isActive
          const isCore = ringIndex === 0

          return (
            <div
              key={group.title}
              className={`absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-500 ${
                isActive ? 'border-[color:var(--accent)]' : 'border-[#14171c]/15'
              } ${isDimmed ? 'opacity-25' : 'opacity-100'}`}
              style={{
                width: `${size}%`,
                animationName: 'tech-spin',
                animationDuration: `${duration}s`,
                animationTimingFunction: 'linear',
                animationIterationCount: 'infinite',
                animationDirection: reverse ? 'reverse' : 'normal',
              }}
            >
              {group.technologies.map((technology, i) => {
                // spread the labels evenly around the ring, with a different start angle per ring
                const angle = ((360 / group.technologies.length) * i + ringIndex * 37) * (Math.PI / 180)

                return (
                  <span
                    key={technology}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{
                      left: `${50 + 50 * Math.cos(angle)}%`,
                      top: `${50 + 50 * Math.sin(angle)}%`,
                    }}
                  >
                    <span
                      className={`block whitespace-nowrap rounded-full border px-2.5 py-1 text-[clamp(10px,1.4vw,13px)] font-medium max-sm:px-2 max-sm:py-0.5 ${
                        isCore
                          ? 'border-[#14171c] bg-[#14171c] text-white'
                          : 'border-[#14171c]/10 bg-white/85 text-[#2b2f36]'
                      }`}
                      style={{
                        animationName: 'tech-spin',
                        animationDuration: `${duration}s`,
                        animationTimingFunction: 'linear',
                        animationIterationCount: 'infinite',
                        animationDirection: reverse ? 'normal' : 'reverse',
                      }}
                    >
                      {technology}
                    </span>
                  </span>
                )
              })}
            </div>
          )
        })}

        {/* center */}
        <span
          className="absolute left-1/2 top-1/2 grid aspect-square w-[24%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-[#14171c] font-serif text-[clamp(16px,3vw,30px)] tracking-[-0.04em] text-white shadow-[0_20px_40px_-20px_rgba(20,23,28,0.6)]"
          style={{ backgroundImage: darkGlow }}
        >
          Stack
        </span>
      </div>

      {/* the key: one row per ring */}
      <ul className="m-0 list-none p-0">
        {groups.map((group, index) => {
          const isActive = active === index

          return (
            <li className="border-b border-[#14171c]/10 first:border-t" key={group.title}>
              <button
                type="button"
                aria-pressed={isActive}
                onMouseEnter={() => setActive(index)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(isActive ? null : index)}
                className={`flex w-full items-center gap-4 bg-transparent py-5 text-left max-sm:py-4 ${focusRing}`}
              >
                {/* a tiny ring, bigger for each outer ring, like the diagram */}
                <span className="grid h-9 w-9 shrink-0 place-items-center" aria-hidden="true">
                  <span
                    className={`rounded-full border-2 transition-colors ${
                      isActive ? 'border-[color:var(--accent)]' : 'border-[#14171c]/30'
                    }`}
                    style={{ width: 12 + index * 8, height: 12 + index * 8 }}
                  />
                </span>
                <span className="min-w-0">
                  <span
                    className={`block font-serif text-[clamp(24px,2.6vw,32px)] leading-none tracking-[-0.04em] transition-colors ${
                      isActive ? 'text-[color:var(--accent)]' : 'text-[#14171c]'
                    }`}
                  >
                    {group.title}
                  </span>
                  <span className="mt-1.5 block text-xs text-[#5b6068]">{group.note}</span>
                  <span className="sr-only">{group.technologies.join(', ')}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Technologies() {
  const { frontend, backend, tools, practice } = technologyGroups
  const [activeLayout, setActiveLayout] = useState(0)

  function showNextLayout() {
    setActiveLayout((current) => (current + 1) % technologyLayouts.length)
  }

  return (
    <section
      className="mx-auto max-w-[1240px] scroll-mt-8 border-t border-[#14171c]/10 py-20 max-sm:py-14"
      id="technologies"
      aria-labelledby="technologies-heading"
    >
      <style>{animationStyles}</style>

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

      {/* Switch note: curved arrow, text, button (smaller on phones), counter */}
      <div className="relative ml-auto mb-5 flex w-fit items-center gap-[13px] animate-note-arrive text-[#5b6068] max-sm:mb-4 max-sm:gap-[9px]">
        <CurvedArrow />
        <p className="m-0 font-sans text-xs leading-[1.45] max-sm:text-[11px]">
          <span className="font-bold text-[#14171c]">Don’t like this layout?</span>
          <br />
          Try another one.
        </p>
        <button
          className={`inline-flex items-center gap-[11px] rounded-full border border-[#14171c] bg-[#14171c] px-[15px] py-2.5 font-sans text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2b3038] max-sm:gap-2 max-sm:px-3 max-sm:py-2 max-sm:text-[11px] ${focusRing}`}
          type="button"
          onClick={showNextLayout}
          aria-label={`Switch tools layout. Current style: ${technologyLayouts[activeLayout].name}`}
        >
          Switch <ArrowUpRight />
        </button>
        <span className="ml-0.5 text-[10px] font-bold tracking-[0.08em] text-[#5b6068] max-sm:hidden">
          0{activeLayout + 1} / 03
        </span>
      </div>

      <div key={activeLayout} className="animate-hero-arrive" aria-live="polite">
        {/* Layout 1: your original bento, unchanged */}
        {activeLayout === 0 && (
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
        )}

        {/* Layout 2 */}
        {activeLayout === 1 && <MarqueeLayout />}

        {/* Layout 3 */}
        {activeLayout === 2 && <OrbitLayout />}
      </div>
    </section>
  )
}

export default Technologies
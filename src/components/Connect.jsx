import { useState } from 'react'
import ArrowUpRight from './ArrowUpRight.jsx'

/*
  Uses the theme variables set in App.jsx (--accent, --glow, --glow-soft),
  so it follows whichever hero style is active. Ink #14171c and muted #5b6068 are fixed.
*/

const contactLinks = [
  {
    label: 'Email',
    value: 'tkatkar1256@gmail.com',
    href: 'mailto:tkatkar1256@gmail.com',
  },
  {
    label: 'GitHub',
    value: 'TEJAS-KATKAR',
    href: 'https://github.com/TEJAS-KATKAR',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'tejas-katkar1016',
    href: 'https://www.linkedin.com/in/tejas-katkar1016/',
    external: true,
  },
]

const connectStyles = [
  {
    // 1: open. Big serif headline, intro on the right, three ruled link columns underneath.
    name: 'The open note',
    headingText: "Have a good idea? Let's talk.",
    intro: 'I am open to internships, entry-level opportunities, and thoughtful conversations about building for the web.',
    layout: 'flex flex-col gap-12 border-t border-[#14171c]/10 py-12 max-sm:gap-9 max-sm:py-9',
    copy: 'relative grid grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] items-end gap-x-10 max-md:grid-cols-1',
    eyebrow: 'col-span-2 text-[#5b6068] max-md:col-span-1',
    heading: 'font-serif font-medium tracking-[-0.07em] text-[clamp(44px,6.4vw,88px)] text-[#14171c]',
    intro_: 'mb-2 mt-0 max-w-[340px] text-sm leading-7 text-[#5b6068] max-md:mt-5',
    links: 'relative grid grid-cols-3 gap-6 max-md:grid-cols-1 max-md:gap-0',
    linkMode: 'column',
    linkShape: 'flex items-end justify-between gap-4 border-t pb-3 pt-4 transition-colors',
    linkClass: 'border-[#14171c]/15 text-[#14171c] hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]',
    labelClass: 'mb-1 block text-xs font-normal text-[#5b6068]',
    valueClass: 'block break-all text-base font-semibold max-sm:text-sm',
  },
  {
    // 2: dark centered closer. Email as the main button, the other two as outlined pills.
    name: 'The centered hello',
    headingText: 'Your next idea, Our next project.',
    intro: 'Have something interesting in mind? I would be happy to hear from you.',
    layout: 'relative flex flex-col items-center overflow-hidden rounded-[28px] border border-white/10 bg-[#14171c] px-8 py-14 text-center shadow-[0_30px_60px_-30px_rgba(20,23,28,0.6)] max-sm:px-5 max-sm:py-10',
    layoutStyle: {
      backgroundImage:
        'radial-gradient(70% 70% at 50% 0%, color-mix(in srgb, var(--glow) 30%, transparent), transparent 65%), radial-gradient(50% 50% at 100% 100%, color-mix(in srgb, var(--glow-soft) 10%, transparent), transparent 60%), linear-gradient(160deg, #14171c, #1e2229)',
    },
    dark: true,
    copy: 'relative z-10 max-w-[680px]',
    eyebrow: 'justify-center text-[#aab1bc]',
    heading: 'font-serif font-medium tracking-[-0.07em] text-[clamp(44px,6vw,80px)] text-white',
    intro_: 'mx-auto mb-0 mt-5 max-w-[480px] text-sm leading-7 text-[#c9ced6]',
    links: 'relative z-10 mt-9 flex flex-wrap justify-center gap-3',
    linkMode: 'pill',
    linkShape: 'inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors max-sm:text-xs',
    primaryClass: 'border-white bg-white text-[#14171c] hover:bg-white/90',
    linkClass: 'border-white/20 text-white hover:border-white/45',
  },
  {
    // 3: glass split. Headline on the left, big ruled rows on the right, theme-colored left edge.
    name: 'The contact index',
    headingText: 'Find me here.',
    intro: 'The best conversations start with a hello.',
    layout: 'relative grid grid-cols-[minmax(210px,0.8fr)_minmax(0,1.2fr)] items-center gap-10 overflow-hidden rounded-2xl border border-white/70 bg-white/55 px-8 py-10 shadow-[0_20px_60px_-30px_rgba(20,23,28,0.25),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-[#14171c]/5 backdrop-blur-xl before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-gradient-to-b before:from-[var(--glow)] before:to-[var(--accent)] max-sm:grid-cols-1 max-sm:gap-7 max-sm:px-5 max-sm:py-8',
    copy: 'relative z-10 max-w-[360px]',
    eyebrow: 'text-[#5b6068]',
    heading: 'font-serif font-medium italic tracking-[-0.07em] text-[clamp(44px,5.6vw,68px)] text-[#14171c]',
    intro_: 'mb-0 mt-5 max-w-[530px] text-sm leading-7 text-[#5b6068]',
    links: 'relative z-10 flex flex-col border-l border-[#14171c]/10 pl-8 max-sm:border-l-0 max-sm:border-t max-sm:pl-0 max-sm:pt-5',
    linkMode: 'row',
    linkShape: 'flex items-center justify-between gap-4 border-b border-[#14171c]/10 py-4 transition-all last:border-0 hover:pl-2',
    linkClass: 'text-[#14171c] hover:text-[color:var(--accent)]',
    labelClass: 'mb-1 block text-xs font-normal text-[#5b6068]',
    valueClass: 'block break-all text-base font-semibold max-sm:text-sm',
  },
]

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--glow)]'

function LinkItem({ link, index, style }) {
  const isPill = style.linkMode === 'pill'
  const isPrimary = isPill && index === 0
  const colors = isPrimary ? style.primaryClass : style.linkClass

  return (
    <a
      className={`group no-underline ${focusRing} ${style.linkShape} ${colors}`}
      href={link.href}
      {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {isPill ? (
        <span className={index === 0 ? 'break-all' : ''}>{index === 0 ? link.value : link.label}</span>
      ) : (
        <span className="min-w-0">
          <span className={style.labelClass}>{link.label}</span>
          <span className={style.valueClass}>{link.value}</span>
        </span>
      )}
      <ArrowUpRight />
    </a>
  )
}

function Connect() {
  const [activeStyle, setActiveStyle] = useState(0)
  const style = connectStyles[activeStyle]
  const nextStyle = (activeStyle + 1) % connectStyles.length

  function showNextStyle() {
    setActiveStyle(nextStyle)
  }

  return (
    <footer
      className="mx-auto max-w-[1240px] scroll-mt-8 pb-6 pt-10"
      id="contact"
      aria-labelledby="connect-heading"
    >
      <div
        key={activeStyle}
        className={`${style.layout} animate-hero-arrive`}
        style={style.layoutStyle}
      >
        {style.dark && (
          <>
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-28 h-72 w-72 rounded-full border border-white/10" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full border border-dashed border-white/10" />
          </>
        )}

        <div className={style.copy}>
          <p className={`mb-5 mt-0 flex items-center gap-2.5 text-xs font-semibold tracking-[0.06em] ${style.eyebrow}`}>
            <span
              className="h-[7px] w-[7px] rounded-full bg-[color:var(--glow)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--glow)_20%,transparent)]"
              aria-hidden="true"
            />
            Let’s connect
          </p>
          <h2 className={`m-0 leading-[0.98] ${style.heading}`} id="connect-heading">
            {style.headingText}
          </h2>
          <p className={style.intro_}>{style.intro}</p>
        </div>

        <div className={style.links}>
          {contactLinks.map((link, index) => (
            <LinkItem key={link.label} link={link} index={index} style={style} />
          ))}
        </div>
      </div>

      <div className="relative mr-auto mt-6 flex w-fit items-center gap-[10px] animate-note-arrive text-[#5b6068] max-sm:gap-[7px]">
        <p className="m-0 font-sans text-xs leading-[1.45] max-sm:text-[10px]">
          <span className="font-bold text-[#14171c]">Another way to say hello?</span>
          <br />
          Switch this section’s style.
        </p>
        <button
          className={`inline-flex items-center gap-[11px] rounded-full border border-[#14171c] bg-[#14171c] px-[15px] py-2.5 font-sans text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2b3038] max-sm:gap-2 max-sm:px-3 max-sm:py-2 max-sm:text-[10px] ${focusRing}`}
          type="button"
          onClick={showNextStyle}
          aria-label={`Switch connect section style. Current style: ${style.name}`}
        >
          Switch <ArrowUpRight />
        </button>
        <span className="ml-0.5 text-[10px] font-bold tracking-[0.08em] text-[#5b6068] max-sm:hidden">
          0{activeStyle + 1} / 03
        </span>
        <span aria-hidden="true" className="rotate-140 text-4xl max-sm:text-2xl">↶</span>
      </div>

      <div className="mt-10 flex justify-between border-t border-[#14171c]/10 pt-4 text-xs text-[#5b6068] max-sm:mt-8 max-sm:flex-col max-sm:gap-2">
        <span>Designed and built by Tejas Katkar</span>
        <a className="text-inherit underline-offset-4 hover:underline" href="#home">Back to top ↑</a>
      </div>
    </footer>
  )
}

export default Connect

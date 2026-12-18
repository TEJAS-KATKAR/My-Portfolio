import { useState } from 'react'
import ArrowUpRight from './ArrowUpRight.jsx'

/*
  Shared palette (reuse in every hero / section variant so combos always match):
  ink      #14171c   text, dark surfaces
  muted    #5b6068   secondary text
  line     ink at 10% opacity   borders / dividers
  accent   #0f766e   hover + focus on light surfaces
  glow     #14b8a6 / #5eead4    status dot, hover on dark surfaces
*/

const navbarStyles = [
  {
    // 1: open bar. Name left, links centered, availability pill right.
    //    No box, just a hairline that fades out at both ends.
    name: 'The open bar',
    mark: 'Tejas Katkar',
    availability: 'Available for work',
    links: ['Home', 'About', 'Stack', 'Work', 'Contact'],
    nav: 'relative grid grid-cols-[1fr_auto_1fr] items-center gap-x-8 px-1 py-4 text-[#14171c] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-[#14171c]/25 after:to-transparent max-sm:grid-cols-[1fr_auto] max-sm:gap-x-3 max-sm:gap-y-3 max-sm:py-3',
    brand: 'col-start-1 row-start-1 text-[22px] font-bold tracking-[-0.04em] text-[#14171c] max-sm:text-[19px]',
    linkWrap: 'col-start-2 row-start-1 flex items-center gap-8 max-sm:col-span-2 max-sm:col-start-1 max-sm:row-start-2 max-sm:justify-between max-sm:gap-0 max-sm:border-t max-sm:border-[#14171c]/10 max-sm:pt-3',
    link: 'relative text-[#14171c] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[#0f766e] after:transition-all after:duration-300 hover:text-[#0f766e] hover:after:w-full',
    statusLayout: 'col-start-3 row-start-1 justify-self-end rounded-full border border-[#14171c]/10 bg-white/50 px-3.5 py-2 text-[#14171c] backdrop-blur-sm max-sm:col-start-2 max-sm:px-2.5 max-sm:py-1.5',
    statusText: '',
  },
  {
    // 2: floating glass pill. Monogram, links, dark availability button, all in one capsule.
    name: 'The glass pill',
    mark: '',
    availability: 'Open to work',
    links: ['Home', 'About', 'Stack', 'Work', 'Contact'],
    nav: 'mx-auto mt-4 flex w-fit max-w-full items-center gap-1 rounded-full border border-white/70 bg-white/55 p-1.5 text-[#14171c] shadow-[0_12px_40px_-12px_rgba(20,23,28,0.2),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-[#14171c]/5 backdrop-blur-xl max-sm:mt-3 max-sm:gap-0 max-sm:p-1',
    brand: 'grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#14171c] to-[#3b414c] text-[17px] font-semibold text-white max-sm:hidden',
    linkWrap: 'flex items-center gap-0.5 px-1 max-sm:px-0',
    link: 'rounded-full px-3.5 py-2.5 text-[#2b2f36] hover:bg-[#14171c]/[0.06] hover:text-[#14171c] max-sm:px-2.5 max-sm:py-2',
    statusLayout: 'ml-1 rounded-full bg-[#14171c] px-4 py-2.5 text-white max-sm:ml-0 max-sm:p-2.5',
    statusText: 'max-sm:hidden',
  },
  {
    // 3: dark masthead. Centered serif name, role left, availability right,
    //    links as a ruled row underneath.
    name: 'The masthead',
    mark: 'Tejas Katkar',
    role: 'Frontend developer',
    availability: 'Available for work',
    links: ['Home', 'About', 'Stack', 'Work', 'Contact'],
    nav: 'relative grid grid-cols-[1fr_auto_1fr] items-center gap-x-6 overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(120%_160%_at_50%_-40%,rgba(20,184,166,0.18),transparent_60%),linear-gradient(135deg,#14171c,#1e2229)] px-7 pt-5 text-white shadow-[0_16px_40px_-16px_rgba(20,23,28,0.55)] max-sm:grid-cols-[1fr_auto] max-sm:px-4 max-sm:pt-4',
    brand: 'col-start-2 row-start-1 font-serif text-[26px] italic leading-none tracking-[-0.01em] text-white max-sm:col-start-1 max-sm:text-[20px]',
    roleLayout: 'col-start-1 row-start-1 text-[11px] text-[#9aa1ab] max-sm:hidden',
    linkWrap: 'col-span-3 row-start-2 mt-4 flex items-center justify-center gap-10 border-t border-white/10 max-sm:col-span-2 max-sm:mt-3 max-sm:justify-between max-sm:gap-0',
    link: 'py-3.5 text-[#c9ced6] hover:text-[#5eead4] max-sm:py-3',
    statusLayout: 'col-start-3 row-start-1 justify-self-end text-[#9aa1ab] max-sm:col-start-2',
    statusText: '',
  },
]

const sharedLinks =
  'flex items-center text-[13px] font-semibold transition-colors duration-200 max-sm:text-[11px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14b8a6]'
const sharedStatus =
  'inline-flex items-center gap-[9px] whitespace-nowrap text-[12px] max-sm:text-[10px]'

function CurvedArrow({ onRight }) {
  return (
    <svg
      className={`absolute bottom-0 h-[43px] w-[66px] rotate-[-8deg] overflow-visible stroke-[#5b6068] stroke-2 [stroke-linecap:round] [stroke-linejoin:round] max-sm:w-12 ${onRight ? 'left-[calc(100%+5px)] max-sm:left-[calc(100%+2px)]' : 'right-[calc(100%+5px)] max-sm:right-[calc(100%+2px)]'}`}
      viewBox="0 0 76 48"
      fill="none"
      aria-hidden="true"
    >
      <path d="M3 7c22-8 45 0 47 17 1 9-8 14-18 11" />
      <path d="m37 28-7 7 9 4" />
    </svg>
  )
}

function Navbar() {
  const [activeStyle, setActiveStyle] = useState(0)
  const currentStyle = navbarStyles[activeStyle]

  function showNextStyle() {
    setActiveStyle((currentIndex) => (currentIndex + 1) % navbarStyles.length)
  }

  return (
    <header className="mx-auto max-w-[1240px]">
      {/* fixed min height so the Switch button doesn't jump when the nav changes */}
      <div className="min-h-[128px]" aria-live="polite">
        <nav
          key={activeStyle}
          className={`${currentStyle.nav} animate-navbar-arrive`}
          aria-label="Main navigation"
        >
          <a
            className={`${currentStyle.brand} w-fit whitespace-nowrap no-underline`}
            href="#home"
            aria-label="Tejas Katkar home"
          >
            {currentStyle.mark}
          </a>

          {currentStyle.role && (
            <span className={currentStyle.roleLayout}>{currentStyle.role}</span>
          )}

          <div className={currentStyle.linkWrap}>
            {currentStyle.links.map((link, index) => (
              <a
                key={link}
                className={`${sharedLinks} ${currentStyle.link}`}
                href={`#${['home', 'about', 'technologies', 'work', 'contact'][index]}`}
              >
                {link}
              </a>
            ))}
          </div>

          <a
            className={`${currentStyle.statusLayout} ${sharedStatus} no-underline`}
            href="#contact"
            aria-label={currentStyle.availability}
          >
            <span
              className="h-[7px] w-[7px] shrink-0 rounded-full bg-[#14b8a6] shadow-[0_0_0_3px_rgba(20,184,166,0.2)]"
              aria-hidden="true"
            />
            <span className={currentStyle.statusText}>{currentStyle.availability}</span>
          </a>
        </nav>
      </div>

      <div className="relative ml-auto mt-[2px] flex w-fit items-center gap-[13px] animate-note-arrive text-[#5b6068] max-sm:gap-[7px]">
        <span aria-hidden="true" className="text-4xl rotate-200 -scale-x-100 max-sm:text-2xl">⤺</span>
        <p className="m-0 font-sans text-xs leading-[1.45] max-sm:text-[10px]">
          <span className="font-bold text-[#14171c]">Not your style?</span>
          <br />
          Try another one.
        </p>
        <button
          className="inline-flex items-center gap-[11px] rounded-full border border-[#14171c] bg-[#14171c] px-[15px] py-2.5 font-sans text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2b3038] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14b8a6] max-sm:gap-2 max-sm:px-3 max-sm:py-2 max-sm:text-[10px]"
          type="button"
          onClick={showNextStyle}
          aria-label={`Switch navbar style. Current style: ${currentStyle.name}`}
        >
          Switch <ArrowUpRight />
        </button>
        <span className="ml-0.5 text-[10px] font-bold tracking-[0.08em] text-[#5b6068] max-sm:hidden">
          0{activeStyle + 1} / 03
        </span>
      </div>
    </header>
  )
}

export default Navbar

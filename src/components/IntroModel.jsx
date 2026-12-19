import { useEffect, useRef, useState } from 'react'
import ArrowUpRight from './ArrowUpRight.jsx'

/*
  Welcome pop-up. Shows when the site loads, explains the Switch feature.

  Closes with: the button, the Escape key, or a click on the dark background.
  Colors come from the theme variables set in App.jsx (--accent, --glow).
  The fallbacks after the commas are used if this is rendered outside <main>.
*/

function IntroModal() {
  const [open, setOpen] = useState(true)
  const closeButton = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    // put focus on the close button and stop the page behind from scrolling
    closeButton.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKey(event) {
      if (event.key === 'Escape') setOpen(false)
      // the close button is the only thing to focus, so keep focus on it
      if (event.key === 'Tab') {
        event.preventDefault()
        closeButton.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKey)

    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-[#14171c]/40 p-5 backdrop-blur-sm"
      onMouseDown={(event) => {
        // only close when the dark background itself is clicked, not the card
        if (event.target === event.currentTarget) setOpen(false)
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="intro-heading"
        aria-describedby="intro-note"
        className="relative w-full max-w-[460px] animate-hero-arrive rounded-3xl border border-white/70 bg-white/80 p-8 shadow-[0_30px_80px_-30px_rgba(20,23,28,0.45),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-[#14171c]/5 backdrop-blur-xl max-sm:p-6"
      >
        {/* glowing top edge, same detail as the About card */}
        <span
          aria-hidden="true"
          className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--glow,#14b8a6)] to-transparent"
        />

        <span
          aria-hidden="true"
          className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#14171c] to-[#3b414c] font-serif text-[16px] tracking-[-0.04em] text-white"
        >
          TK
        </span>

        <h2
          id="intro-heading"
          className="mb-0 mt-5 font-serif text-[clamp(34px,6vw,46px)] font-medium leading-[0.98] tracking-[-0.06em]"
        >
          <span className="text-[#14171c]/45">Hi, it’s me,</span>
          <br />
          <span className="text-[#14171c]">Tejas.</span>
        </h2>

        <p id="intro-note" className="mb-0 mt-5 text-[15px] leading-[2] text-[#5b6068]">
          I’ve learned many different design styles as a developer, but one portfolio can only
          show one of them. So I built this one differently. Most sections have a
          {/* the same Switch button as on the site, just inline and not clickable */}
          <span className="mx-1.5 inline-flex items-center gap-[9px] rounded-full border border-[#14171c] bg-[#14171c] px-3 py-1.5 align-middle font-sans text-xs font-bold leading-none text-white">
            Switch <ArrowUpRight />
          </span>
          button. One click changes that section into a completely different layout and design.
          Try it on the navbar, hero, projects and contact.
        </p>

        <button
          ref={closeButton}
          type="button"
          onClick={() => setOpen(false)}
          className="mt-7 inline-flex items-center rounded-full border border-[#14171c]/15 bg-white/70 px-5 py-3 font-sans text-[13px] font-bold text-[#14171c] transition-colors hover:border-[color:var(--accent,#0f766e)]/40 hover:text-[color:var(--accent,#0f766e)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--glow,#14b8a6)]"
        >
          Got it, let me explore
        </button>
      </div>
    </div>
  )
}

export default IntroModal
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Technologies from './components/Technologies.jsx'
import Projects from './components/Projects.jsx'
import Connect from './components/Connect.jsx'
import IntroModal from './components/IntroModel.jsx'

import { useState } from 'react'

// One theme per hero style: a base color (fades) + a soft teal glow (cross-fades).
const pageThemes = [
  {
    // Teal + sky: sage page, strong teal top-right, faint sky on the left
    bg: 'bg-[#e6eeea]',
    vars: { '--accent': '#0f766e', '--glow': '#14b8a6', '--glow-soft': '#5eead4' },
    glow: 'radial-gradient(60% 55% at 88% 0%, rgba(20,184,166,0.30), transparent 70%), radial-gradient(45% 40% at 6% 35%, rgba(56,189,248,0.16), transparent 70%)',
  },
  {
    // Indigo + violet: lavender page, indigo top-left, violet on the right edge
    bg: 'bg-[#e9eaf6]',
    vars: { '--accent': '#4338ca', '--glow': '#6366f1', '--glow-soft': '#a5b4fc' },
    glow: 'radial-gradient(55% 55% at 6% 0%, rgba(99,102,241,0.28), transparent 70%), radial-gradient(45% 45% at 96% 30%, rgba(167,139,250,0.22), transparent 70%)',
  },
  {
    // Amber + rose: warm sand page, amber top-center, rose on the right edge
    bg: 'bg-[#f1e9df]',
    vars: { '--accent': '#b45309', '--glow': '#f59e0b', '--glow-soft': '#fcd34d' },
    glow: 'radial-gradient(60% 55% at 50% 0%, rgba(245,158,11,0.26), transparent 70%), radial-gradient(45% 45% at 100% 40%, rgba(244,114,182,0.18), transparent 70%)',
  },
]

function App() {
  const [heroStyle, setHeroStyle] = useState(0)

  return (
    <main
      className={`relative isolate min-h-screen px-[clamp(20px,6vw,88px)] py-[22px] text-[#14171c] transition-colors duration-700 max-sm:pt-[18px] ${pageThemes[heroStyle].bg}`}
    >
      <IntroModal/>
      {/* glow layers: all mounted, only the active one is visible */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[900px]">
        {pageThemes.map((theme, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ${heroStyle === index ? 'opacity-100' : 'opacity-0'}`}
            style={{ backgroundImage: theme.glow }}
          />
        ))}
      </div>

      <Navbar />
      <Hero activeStyle={heroStyle} onStyleChange={setHeroStyle} />
      <About />
      <Technologies />
      <Projects />
      <Connect />
    </main>
  )
}

export default App
import { useState } from 'react'
import ArrowUpRight from './ArrowUpRight.jsx'
import sideQuestPreview from '../assets/sidequest-preview.svg'
import foodHubPreview from '../assets/foodhub-preview.svg'
import nexDocPreview from '../assets/nexdoc-preview.svg'

/*
  Uses the theme variables set in App.jsx (--accent, --glow, --glow-soft),
  so it follows whichever hero style is active. Ink #14171c and muted #5b6068 are fixed.

  Three views, switched with the Switch button:
  1. The editorial view   (your original, unchanged)
  2. The panels view      (three tall panels; click one and it opens to show the project)
  3. The coverflow view   (previews in a 3D row on the left, project info on the right)
*/

const projects = [
  {
    name: 'SideQuest',
    kind: 'Open-source discovery',
    description: 'A React platform for finding open-source repositories and beginner-friendly contribution opportunities. It uses the GitHub API to help people explore projects and keep track of contributions.',
    technologies: ['React', 'Tailwind', 'GitHub API', 'Fully responsive', 'JavaScript'],
    preview: sideQuestPreview,
    alt: 'Illustrative SideQuest repository discovery interface',
    liveUrl: 'https://sidequest1016.vercel.app/',
    githubUrl: 'https://github.com/TEJAS-KATKAR/SideQuest',
  },
  {
    name: 'FoodHub',
    kind: 'Food discovery',
    description: 'A React app for discovering recipes, saving favourites, and finding ideas for what to cook. It brings API integration and user authentication into one food-focused experience.',
    technologies: ['React.js', 'Tailwind', 'JavaScript', 'API integration', 'AI implementation', 'Fully responsive'],
    preview: foodHubPreview,
    alt: 'Illustrative FoodHub recipe discovery interface',
    liveUrl: 'https://foodhub1016.netlify.app/',
    githubUrl: 'https://github.com/TEJAS-KATKAR/FoodHub',
  },
  {
    name: 'NexDoc',
    kind: 'In progress / mobile app concept',
    description: 'A React Native PDF app concept for managing documents and notes, with an interface exploring how AI could help people work with their files.',
    technologies: ['React Native', 'JavaScript', 'Cross-platform', 'App development'],
    preview: nexDocPreview,
    alt: 'Illustrative NexDoc PDF reader and notes interface',
    status: 'In progress',
  },
]

const projectViews = [
  { name: 'The editorial view', intro: "A few things I've been building" },
  { name: 'The panels view', intro: 'Tap a panel to open it up' },
  { name: 'The coverflow view', intro: "Flip through the things I've built" },
]

const lightFrame =
  'rounded-xl border border-white/70 bg-white/55 p-1.5 shadow-[0_20px_50px_-24px_rgba(20,23,28,0.3),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-[#14171c]/5 backdrop-blur-xl'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--glow)]'

function CurvedArrow({ onRight }) {
  const arrowPosition = onRight
    ? 'left-[calc(100%+5px)] max-sm:left-[calc(100%+2px)]'
    : 'right-[calc(100%+5px)] max-sm:right-[calc(100%+2px)]'

  return (
    <svg
      className={`absolute bottom-0 h-[43px] w-[66px] rotate-[-8deg] overflow-visible stroke-[#5b6068] stroke-2 [stroke-linecap:round] [stroke-linejoin:round] max-sm:w-12 ${arrowPosition}`}
      viewBox="0 0 76 48"
      fill="none"
      aria-hidden="true"
    >
      <path d="M3 7c22-8 45 0 47 17 1 9-8 14-18 11" />
      <path d="m37 28-7 7 9 4" />
    </svg>
  )
}

function Preview({ project }) {
  const image = (
    <img
      className="block aspect-[1.65] w-full rounded-lg object-cover"
      src={project.preview}
      alt={project.alt}
      loading="lazy"
      width="760"
      height="520"
    />
  )

  if (!project.liveUrl) return image

  return (
    <a
      className={`block rounded-lg ${focusRing}`}
      href={project.liveUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${project.name} live project in a new tab`}
    >
      {image}
    </a>
  )
}

function Kind({ children, dark = false, compact = false }) {
  return (
    <p className={`mt-0 flex items-center gap-2.5 font-semibold ${compact ? 'mb-2 text-[11px]' : 'mb-4 text-xs'} ${dark ? 'text-[#aab1bc]' : 'text-[#5b6068]'}`}>
      <span
        className="h-[7px] w-[7px] rounded-full bg-[color:var(--glow)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--glow)_20%,transparent)]"
        aria-hidden="true"
      />
      {children}
    </p>
  )
}

function TechPills({ items, dark = false, compact = false }) {
  const pill = dark
    ? 'border-white/15 bg-white/5 text-[#d5d9e0]'
    : 'border-[#14171c]/10 bg-white/60 text-[#2b2f36]'
  const size = compact ? 'px-2.5 py-1 text-[10px]' : 'px-3 py-1.5 text-[11px]'

  return (
    <ul className={`m-0 flex list-none flex-wrap p-0 ${compact ? 'gap-1.5' : 'gap-2'}`}>
      {items.map((item) => (
        <li className={`rounded-full border font-medium ${size} ${pill}`} key={item}>
          {item}
        </li>
      ))}
    </ul>
  )
}

function ProjectLinks({ project, dark = false, compact = false }) {
  const size = compact ? 'px-3.5 py-2 text-[11px]' : 'px-4 py-2.5 text-xs'
  const base = `inline-flex items-center gap-2 rounded-full border font-semibold no-underline transition-colors ${size} ${focusRing}`
  const primary = dark
    ? 'border-white bg-white text-[#14171c] hover:bg-white/90'
    : 'border-[#14171c] bg-[#14171c] text-white hover:bg-[#2b3038]'
  const secondary = dark
    ? 'border-white/20 text-white hover:border-white/45'
    : 'border-[#14171c]/15 bg-white/60 text-[#14171c] hover:border-[color:var(--accent)]/40 hover:text-[color:var(--accent)]'
  const status = dark
    ? 'border-white/20 text-[#d5d9e0]'
    : 'border-[#14171c]/10 bg-white/60 text-[#5b6068]'

  return (
    <div className={`flex flex-wrap items-center ${compact ? 'mt-4 gap-2' : 'mt-6 gap-2.5'}`}>
      {project.liveUrl && (
        <a className={`${base} ${primary}`} href={project.liveUrl} target="_blank" rel="noreferrer">
          Live <ArrowUpRight />
        </a>
      )}
      {project.githubUrl && (
        <a className={`${base} ${secondary}`} href={project.githubUrl} target="_blank" rel="noreferrer">
          GitHub <ArrowUpRight />
        </a>
      )}
      {project.status && (
        <span className={`rounded-full border font-semibold ${compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3 py-2 text-xs'} ${status}`}>{project.status}</span>
      )}
    </div>
  )
}

/* View 1: alternating rows, framed preview with a soft theme glow behind it */
function EditorialView() {
  return (
    <div>
      {projects.map((project, index) => {
        const imageOnLeft = index % 2 === 0

        return (
          <article
            className="grid grid-cols-1 items-center gap-[clamp(24px,5vw,64px)] border-b border-[#14171c]/10 py-10 last:border-0 md:grid-cols-[0.95fr_1.05fr] max-sm:py-8"
            key={project.name}
          >
            <div
              className={`relative isolate w-full max-w-[460px] justify-self-start ${
                imageOnLeft ? 'md:order-1 md:justify-self-start' : 'md:order-2 md:justify-self-end'
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-6 -z-10 rounded-full blur-3xl"
                style={{ background: 'color-mix(in srgb, var(--glow) 32%, transparent)' }}
              />
              <div className={lightFrame}>
                <Preview project={project} />
              </div>
            </div>

            <div className={imageOnLeft ? 'md:order-2' : 'md:order-1'}>
              <Kind>{project.kind}</Kind>
              <h3 className="mb-4 mt-0 font-serif text-[clamp(34px,4vw,52px)] font-medium leading-none tracking-[-0.06em] text-[#14171c]">
                {project.name}
              </h3>
              <p className="mb-6 mt-0 max-w-[510px] text-[15px] leading-[1.8] text-[#5b6068]">
                {project.description}
              </p>
              <TechPills items={project.technologies} />
              <ProjectLinks project={project} />
            </div>
          </article>
        )
      })}
    </div>
  )
}

/* ================= View 2: the panels ================= */

/*
  Three tall panels side by side (stacked on phones). Click one and it grows to fill the row,
  showing the project preview with the name, description, tags and links on top of it.
  The other two shrink to thin strips with the name written sideways.
  The whole thing has a fixed height, so everything stays on one screen.
*/
function PanelsView() {
  const [open, setOpen] = useState(0)

  return (
    <div className="flex h-[clamp(360px,52vh,460px)] gap-3 max-md:h-[min(80vh,560px)] max-md:flex-col max-md:gap-2">
      {projects.map((project, index) => {
        const isOpen = open === index

        return (
          <article
            key={project.name}
            className={`relative min-h-0 min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#14171c] text-white transition-[flex-grow] duration-700 ease-out ${
              isOpen ? 'flex-[5]' : 'flex-[1]'
            }`}
          >
            {/* the preview fills the panel */}
            <img
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                isOpen ? 'scale-100 opacity-100' : 'scale-110 opacity-35'
              }`}
              src={project.preview}
              alt={isOpen ? project.alt : ''}
              loading="lazy"
            />

            {/* dark fade from the bottom, so the text is always readable */}
            <span
              aria-hidden="true"
              className={`absolute inset-0 transition-opacity duration-700 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
              style={{
                backgroundImage:
                  'linear-gradient(to top, rgba(20,23,28,0.97) 0%, rgba(20,23,28,0.88) 40%, rgba(20,23,28,0) 78%)',
              }}
            />

            {/* closed panel: the name (sideways on desktop) and a plus. The whole strip is the button. */}
            <button
              type="button"
              onClick={() => setOpen(index)}
              aria-label={`Open ${project.name}`}
              aria-expanded={isOpen}
              className={`absolute inset-0 flex items-center justify-between p-4 text-left md:flex-col-reverse md:items-center ${focusRing} ${
                isOpen ? 'pointer-events-none invisible' : 'visible'
              }`}
            >
              <span className="font-serif text-[22px] tracking-[-0.04em] text-white md:rotate-180 md:[writing-mode:vertical-rl]">
                {project.name}
              </span>
              <span
                aria-hidden="true"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/25 text-lg leading-none text-white"
              >
                +
              </span>
            </button>

            {/* open panel: the info */}
            <div
              className={`absolute inset-x-0 bottom-0 flex flex-col p-6 transition-[opacity,visibility] duration-500 max-sm:p-4 ${
                isOpen ? 'visible opacity-100 delay-300' : 'invisible opacity-0'
              }`}
            >
              <Kind dark compact>{project.kind}</Kind>
              <h3 className="m-0 font-serif text-[clamp(26px,2.6vw,34px)] font-medium leading-none tracking-[-0.05em] text-white">
                {project.name}
              </h3>
              <p className="mb-4 mt-3 max-w-[520px] text-[13px] leading-[1.65] text-[#d5d9e0] max-sm:mb-3 max-sm:mt-2 max-sm:line-clamp-5 max-sm:text-[12px] max-sm:leading-[1.55]">
                {project.description}
              </p>
              <TechPills items={project.technologies} dark compact />
              <ProjectLinks project={project} dark compact />
            </div>
          </article>
        )
      })}
    </div>
  )
}

/* ================= View 3: the coverflow ================= */

/*
  Left (60% of the width): the previews in a 3D row. The selected one is big and in front,
  the others are tilted back on each side. Click a side one, or use the arrows / dots, to flip.
  Right (the rest): the selected project's info. It changes when you pick another project.
  On phones the info goes underneath. Text and tags are kept small so it all fits on one screen.
*/
function CoverflowView() {
  const [active, setActive] = useState(0)
  const count = projects.length
  const project = projects[active]

  function go(step) {
    setActive((current) => (current + step + count) % count)
  }

  return (
    <div className="grid grid-cols-[minmax(0,60%)_minmax(0,1fr)] items-center gap-[clamp(24px,4vw,56px)] py-4 max-md:grid-cols-1 max-md:gap-5">
      {/* left: stage + controls */}
      <div>
        {/* stage: perspective gives the 3D tilt. overflow-hidden keeps the tilted edges inside */}
        <div
          className="relative aspect-[2/1] w-full overflow-hidden"
          style={{ perspective: '1400px' }}
        >
          {/* soft glow behind the front card */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[70%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{ background: 'color-mix(in srgb, var(--glow) 30%, transparent)' }}
          />

          {projects.map((item, index) => {
            // -1 = left, 0 = front, 1 = right
            let offset = (index - active + count) % count
            if (offset > count / 2) offset -= count

            const isFront = offset === 0
            const isHidden = Math.abs(offset) > 1

            return (
              <div
                key={item.name}
                className="absolute left-1/2 top-1/2 w-[58%] -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ease-out max-sm:w-[66%]"
                style={{
                  transform: `translateX(${offset * 68}%) rotateY(${offset * -40}deg) scale(${isFront ? 1 : 0.76})`,
                  zIndex: isFront ? 20 : 10,
                  opacity: isHidden ? 0 : isFront ? 1 : 0.5,
                  pointerEvents: isHidden ? 'none' : 'auto',
                }}
              >
                {isFront ? (
                  // the front card opens the live project
                  <div className={lightFrame}>
                    <Preview project={item} />
                  </div>
                ) : (
                  // side cards just bring that project to the front
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Show ${item.name}`}
                    className={`block w-full rounded-xl bg-transparent p-0 ${focusRing}`}
                  >
                    <div className={lightFrame}>
                      <img
                        className="block aspect-[1.65] w-full rounded-lg object-cover"
                        src={item.preview}
                        alt=""
                      />
                    </div>
                  </button>
                )}
              </div>
            )
          })}
        </div>

        {/* controls */}
        <div className="mt-4 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous project"
            className={`grid h-9 w-9 place-items-center rounded-full border border-[#14171c]/15 bg-white/60 text-[#14171c] transition-colors hover:border-[color:var(--accent)]/40 hover:text-[color:var(--accent)] ${focusRing}`}
          >
            ←
          </button>

          <div className="flex items-center gap-2">
            {projects.map((item, index) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show ${item.name}`}
                aria-current={index === active}
                className={`h-2 rounded-full transition-all duration-500 ${focusRing} ${
                  index === active ? 'w-8 bg-[color:var(--glow)]' : 'w-2 bg-[#14171c]/20'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next project"
            className={`grid h-9 w-9 place-items-center rounded-full border border-[#14171c]/15 bg-white/60 text-[#14171c] transition-colors hover:border-[color:var(--accent)]/40 hover:text-[color:var(--accent)] ${focusRing}`}
          >
            →
          </button>
        </div>
      </div>

      {/* right: the selected project (smaller text, so it all fits on screen) */}
      <div key={project.name} className="animate-hero-arrive">
        <Kind compact>{project.kind}</Kind>
        <h3 className="m-0 font-serif text-[clamp(26px,3vw,40px)] font-medium leading-none tracking-[-0.05em] text-[#14171c]">
          {project.name}
        </h3>
        <p className="mb-4 mt-3 max-w-[440px] text-[13px] leading-[1.7] text-[#5b6068] max-sm:mt-2 max-sm:text-[12px] max-sm:leading-[1.6]">
          {project.description}
        </p>
        <TechPills items={project.technologies} compact />
        <ProjectLinks project={project} compact />
      </div>
    </div>
  )
}

function Projects() {
  const [activeView, setActiveView] = useState(0)
  const view = projectViews[activeView]

  function showNextView() {
    setActiveView((currentView) => (currentView + 1) % projectViews.length)
  }

  return (
    <section
      className="mx-auto max-w-[1240px] scroll-mt-8 border-t border-[#14171c]/10 py-14 max-sm:py-10"
      id="work"
      aria-labelledby="projects-heading"
    >
      <div>
        <p className="mb-5 flex items-center gap-2.5 text-xs font-semibold tracking-[0.06em] text-[#5b6068]">
          <span
            className="h-[7px] w-[7px] rounded-full bg-[color:var(--glow)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--glow)_20%,transparent)]"
            aria-hidden="true"
          />
          Selected work
        </p>
        <h2
          className="m-0 font-serif text-[clamp(42px,5.8vw,72px)] font-medium leading-none tracking-[-0.065em] text-[#14171c]"
          id="projects-heading"
        >
          Projects & experiments.
        </h2>
        <p className="mb-0 mt-4 max-w-[530px] text-sm leading-7 text-[#5b6068]">
          {view.intro}. Each one has taught me something new about building useful digital products.
        </p>
      </div>

      <div className="relative ml-auto mt-5 flex w-fit items-center gap-[13px] animate-note-arrive text-[#5b6068] max-sm:gap-[7px]">
        <CurvedArrow onRight={false} />
        <p className="m-0 font-sans text-xs leading-[1.45] max-sm:text-[10px]">
          <span className="font-bold text-[#14171c]">Want a different view?</span>
          <br />
          Switch the project layout.
        </p>
        <button
          className={`inline-flex items-center gap-[11px] rounded-full border border-[#14171c] bg-[#14171c] px-[15px] py-2.5 font-sans text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2b3038] max-sm:gap-2 max-sm:px-3 max-sm:py-2 max-sm:text-[10px] ${focusRing}`}
          type="button"
          onClick={showNextView}
          aria-label={`Switch project layout. Current style: ${view.name}`}
        >
          Switch <ArrowUpRight />
        </button>
        <span className="ml-0.5 text-[10px] font-bold tracking-[0.08em] text-[#5b6068] max-sm:hidden">
          0{activeView + 1} / 03
        </span>
      </div>

      <div className="mt-4" aria-live="polite">
        <div key={activeView} className="animate-hero-arrive">
          {activeView === 0 && <EditorialView />}
          {activeView === 1 && <PanelsView />}
          {activeView === 2 && <CoverflowView />}
        </div>
      </div>
    </section>
  )
}

export default Projects
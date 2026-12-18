import { useState } from 'react'
import ArrowUpRight from './ArrowUpRight.jsx'
import sideQuestPreview from '../assets/sidequest-preview.svg'
import foodHubPreview from '../assets/foodhub-preview.svg'
import nexDocPreview from '../assets/nexdoc-preview.svg'

/*
  Uses the theme variables set in App.jsx (--accent, --glow, --glow-soft),
  so it follows whichever hero style is active. Ink #14171c and muted #5b6068 are fixed.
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
  { name: 'The gallery view', intro: 'A closer look at my projects' },
  { name: 'The field-notes view', intro: 'Ideas, experiments, and useful things' },
]

const lightFrame =
  'rounded-xl border border-white/70 bg-white/55 p-1.5 shadow-[0_20px_50px_-24px_rgba(20,23,28,0.3),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-[#14171c]/5 backdrop-blur-xl'
const darkFrame = 'rounded-xl border border-white/10 bg-white/5 p-1.5'

const lightCard =
  'rounded-2xl border border-white/70 bg-white/55 shadow-[0_20px_60px_-30px_rgba(20,23,28,0.25),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-[#14171c]/5 backdrop-blur-xl'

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

function Kind({ children, dark = false }) {
  return (
    <p className={`mb-4 mt-0 flex items-center gap-2.5 text-xs font-semibold ${dark ? 'text-[#aab1bc]' : 'text-[#5b6068]'}`}>
      <span
        className="h-[7px] w-[7px] rounded-full bg-[color:var(--glow)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--glow)_20%,transparent)]"
        aria-hidden="true"
      />
      {children}
    </p>
  )
}

function TechPills({ items, dark = false }) {
  const pill = dark
    ? 'border-white/15 bg-white/5 text-[#d5d9e0]'
    : 'border-[#14171c]/10 bg-white/60 text-[#2b2f36]'

  return (
    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
      {items.map((item) => (
        <li className={`rounded-full border px-3 py-1.5 text-[11px] font-medium ${pill}`} key={item}>
          {item}
        </li>
      ))}
    </ul>
  )
}

function ProjectLinks({ project, dark = false }) {
  const base = `inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold no-underline transition-colors ${focusRing}`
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
    <div className="mt-6 flex flex-wrap items-center gap-2.5">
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
        <span className={`rounded-full border px-3 py-2 text-xs font-semibold ${status}`}>{project.status}</span>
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

/* View 2: three glass cards side by side, preview on top */
function GalleryView() {
  return (
    <div className="grid grid-cols-1 gap-5 py-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <article className={`flex flex-col p-3 ${lightCard}`} key={project.name}>
          <div className="overflow-hidden rounded-xl border border-[#14171c]/10">
            <Preview project={project} />
          </div>

          <div className="flex flex-1 flex-col px-3 pb-3 pt-6">
            <Kind>{project.kind}</Kind>
            <h3 className="mb-3 mt-0 font-sans text-[clamp(26px,2.6vw,34px)] font-semibold leading-none tracking-[-0.055em] text-[#14171c]">
              {project.name}
            </h3>
            <p className="mb-5 mt-0 text-sm leading-[1.75] text-[#5b6068]">{project.description}</p>
            <TechPills items={project.technologies} />
            <div className="mt-auto">
              <ProjectLinks project={project} />
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

/* View 3: dark showcase. Pick a project from the list, see it on the right */
function ShowcaseView() {
  const [activeProject, setActiveProject] = useState(0)
  const project = projects[activeProject]

  return (
    <div
      className="relative my-6 overflow-hidden rounded-3xl border border-white/10 bg-[#14171c] p-8 text-white shadow-[0_30px_60px_-30px_rgba(20,23,28,0.6)] max-sm:p-5"
      style={{
        backgroundImage:
          'radial-gradient(70% 60% at 0% 0%, color-mix(in srgb, var(--glow) 28%, transparent), transparent 60%), radial-gradient(55% 50% at 100% 100%, color-mix(in srgb, var(--glow-soft) 10%, transparent), transparent 60%), linear-gradient(160deg, #14171c, #1e2229)',
      }}
    >
      <div className="grid grid-cols-[minmax(190px,0.34fr)_minmax(0,1fr)] gap-[clamp(24px,5vw,64px)] max-md:grid-cols-1">
        <ul className="m-0 flex list-none flex-col gap-2 p-0 max-md:flex-row max-md:flex-wrap" aria-label="Choose a project">
          {projects.map((item, index) => {
            const isActive = index === activeProject

            return (
              <li key={item.name}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveProject(index)}
                  className={`w-full border-l-2 bg-transparent py-1 pl-4 text-left font-serif text-[clamp(32px,3.4vw,46px)] leading-tight tracking-[-0.05em] transition-colors max-md:w-auto max-md:rounded-full max-md:border max-md:px-4 max-md:text-[20px] ${focusRing} ${
                    isActive
                      ? 'border-[color:var(--glow)] text-white max-md:bg-white/10'
                      : 'border-transparent text-white/35 hover:text-white/70 max-md:border-white/15'
                  }`}
                >
                  {item.name}
                </button>
              </li>
            )
          })}
        </ul>

        <article key={project.name} className="animate-hero-arrive">
          <h3 className="sr-only">{project.name}</h3>
          <div className={darkFrame}>
            <Preview project={project} />
          </div>
          <div className="mt-6">
            <Kind dark>{project.kind}</Kind>
            <p className="mb-6 mt-0 max-w-[560px] text-[15px] leading-[1.8] text-[#c9ced6]">{project.description}</p>
            <TechPills items={project.technologies} dark />
            <ProjectLinks project={project} dark />
          </div>
        </article>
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
          {activeView === 1 && <GalleryView />}
          {activeView === 2 && <ShowcaseView />}
        </div>
      </div>
    </section>
  )
}

export default Projects

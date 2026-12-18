import ArrowUpRight from './ArrowUpRight.jsx'
import birdImage from '../assets/bird.webp'
import paperPlaneImage from '../assets/paperplane.webp'

/*
  Same palette as the Navbar, so any nav x hero combo matches:
  ink #14171c | muted #5b6068 | line = ink at 10% | accent #0f766e | glow #14b8a6 / #5eead4
*/

const heroStyles = [
  {
    // 1: split. Copy left, bird on a branch at the right wall of the screen.
    name: 'The introduction',
    eyebrowText: 'Front-end developer / India',
    greeting: "Hello, I'm",
    nameLine: 'Tejas Katkar.',
    descriptionText: 'I build thoughtful, welcoming websites with a little personality.',
    actionLabel: 'See my work',
    detail: 'Currently learning, building, and making the web a little better.',
    layout: 'grid min-h-[430px] grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] items-center gap-[clamp(38px,7vw,100px)] max-sm:min-h-0 max-sm:grid-cols-1 max-sm:gap-[34px]',
    copy: 'relative z-10 max-w-[690px]',
    heading: 'font-serif font-medium leading-[0.92] tracking-[-0.06em] text-[clamp(54px,7.2vw,98px)] max-sm:text-[clamp(52px,13vw,76px)]',
    line1: 'text-[#14171c]/45',
    line2: 'text-[#14171c]',
    body: 'flex flex-col',
    description: 'my-7 max-w-[420px]',
    actions: 'flex flex-wrap items-center gap-x-10 gap-y-5',
    action: 'border-b border-[#14171c] py-3 hover:border-[#0f766e] hover:text-[#0f766e]',
    art: 'card',
  },
  {
    // 2: split (same layout and sizing as style 1). Copy left, paper plane at the right wall of the screen.
    name: 'The big type',
    eyebrowText: 'A little about what I do',
    greeting: 'Ideas into',
    nameLine: 'interfaces.',
    descriptionText: "I'm Tejas Katkar, a front-end developer who enjoys turning a good idea into a clear, useful experience.",
    actionLabel: 'Explore projects',
    detail: 'Design minded. Code curious. Always improving.',
    layout: 'grid min-h-[430px] grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)] items-center gap-[clamp(38px,7vw,100px)] max-sm:min-h-0 max-sm:grid-cols-1 max-sm:gap-[34px]',
    copy: 'relative z-10 max-w-[690px]',
    heading: 'font-sans font-bold leading-[0.9] tracking-[-0.065em] text-[clamp(54px,7.2vw,98px)] max-sm:text-[clamp(52px,13vw,76px)]',
    line1: 'text-[#14171c]',
    line2: 'inline-block bg-gradient-to-r from-[#0f766e] to-[#14b8a6] bg-clip-text pb-[0.06em] text-transparent',
    body: 'flex flex-col',
    description: 'my-7 max-w-[420px]',
    actions: 'flex flex-wrap items-center gap-x-10 gap-y-5',
    action: 'rounded-full border border-[#14171c]/15 bg-white/60 px-5 py-3 backdrop-blur-sm hover:border-[#0f766e]/40 hover:text-[#0f766e]',
    art: 'plane',
  },
  {
    // 3: centered glass panel with soft concentric rings rising from the bottom edge.
    name: 'The personal note',
    eyebrowText: 'A note from Tejas',
    greeting: 'Good design',
    nameLine: 'feels like you.',
    descriptionText: "I'm Tejas Katkar. I make friendly digital experiences and care about the small details that make them feel right.",
    actionLabel: 'Take a look around',
    detail: 'Front-end development / thoughtful details / good energy',
    layout: 'relative flex min-h-[430px] justify-center overflow-hidden rounded-3xl border border-white/70 bg-white/50 text-center shadow-[0_20px_60px_-30px_rgba(20,23,28,0.25),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-[#14171c]/5 max-sm:min-h-0',
    copy: 'relative z-10 flex max-w-[690px] flex-col items-center px-6 py-14 max-sm:px-[18px] max-sm:py-12',
    eyebrowLayout: 'justify-center',
    heading: 'font-serif font-medium leading-[0.95] tracking-[-0.05em] text-[clamp(44px,6.4vw,80px)] max-sm:text-[clamp(42px,11vw,64px)]',
    line1: 'text-[#14171c]',
    line2: 'italic text-[#0f766e]',
    body: 'flex flex-col items-center',
    description: 'mx-auto my-6 max-w-[440px]',
    actions: 'flex flex-col items-center gap-6',
    action: 'rounded-full border border-[#14171c]/15 bg-white/70 px-5 py-3 hover:border-[#0f766e]/40 hover:text-[#0f766e]',
    detailLayout: 'mt-8 text-[11px] text-[#5b6068]',
    art: 'rings',
  },
]

/*
  Style 1 art: a light bordered frame with the bird sitting in front of it,
  and the branch running out to the right wall of the screen.

  How it stays in place:
  - It is a child of the full-width <section> (not of the grid), so `right-0` is the screen's right wall.
  - Its size is `clamp(300px, 41vw, 640px)` and everything inside is positioned in % of that box,
    so the frame, the bird and the branch scale together and never drift apart.
  - It is centered vertically on the hero (top-1/2), so it stays beside the text, not under it.
  - Hidden on phones (max-sm:hidden). It only exists for hero style 1.
*/
function BirdArt() {
  return (
    <div
      className="pointer-events-none absolute right-0 top-8/12 aspect-[1344/756] w-[clamp(300px,58vw,940px)] -translate-y-1/2 animate-hero-arrive max-sm:hidden"
      aria-hidden="true"
    >
      {/* frame, behind the bird */}
      {/*
        <span className="absolute left-[26%] top-[-2%] h-[82%] w-[52%] rounded-3xl border border-[#14171c]/10 bg-white/40 bg-[radial-gradient(80%_80%_at_20%_0%,rgba(20,184,166,0.16),transparent_70%)] shadow-[0_20px_50px_-30px_rgba(20,23,28,0.25),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md" />
      */}

      {/* bird + branch, in front */}
      <img
        src={birdImage}
        alt=""
        width="1344"
        height="756"
        draggable="false"
        className="absolute inset-0 h-full w-full select-none"
      />
    </div>
  )
}

/*
  Style 2 art: the paper plane, placed the same way as the bird.
  - Child of the full-width <section>, so `right-0` is the screen's right wall.
  - Same position and size values as BirdArt (top-8/12, clamp(300px,58vw,940px)).
  - No fixed aspect ratio here, because I don't know the plane image's shape.
    The image just fills the width and its height follows.
  - Hidden on phones (max-sm:hidden). It only exists for hero style 2.
  To resize it: change the w-[clamp(...)] below.
  To move it up/down: change top-8/12.
*/
function PlaneArt() {
  return (
    <div
      className="pointer-events-none absolute left-6/12 top-8/12 w-[clamp(300px,50vw,940px)] -translate-y-1/2 animate-hero-arrive max-sm:hidden"
      aria-hidden="true"
    >
      <img
        src={paperPlaneImage}
        alt=""
        draggable="false"
        className="block h-auto w-full select-none"
      />
    </div>
  )
}

/* Style 3 art: glow plus concentric rings centered on the bottom edge */
function RingsArt() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <span className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_100%,rgba(20,184,166,0.2),transparent_70%)]" />
      {[520, 760, 1000].map((size) => (
        <span
          key={size}
          style={{ width: size, height: size }}
          className="absolute left-1/2 top-full -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#14171c]/10"
        />
      ))}
    </div>
  )
}

function Hero({ activeStyle, onStyleChange }) {
  const content = heroStyles[activeStyle]
  const nextStyle = (activeStyle + 1) % heroStyles.length

  return (
    /*
      The section is full-bleed: negative margins cancel the page's side padding
      (same clamp as <main> in App.jsx), so its edges are the screen edges.
      The inner div puts the content back at the normal 1240px width.
    */
    <section
      className="relative mx-[calc(var(--hero-pad)*-1)] mt-[clamp(8px,0vh,76px)] scroll-mt-8 overflow-x-clip"
      style={{ '--hero-pad': 'clamp(20px,6vw,88px)' }}
      id="home"
      aria-label="Introduction"
    >
      <div className="mx-auto max-w-[calc(1240px_+_var(--hero-pad)_*_2)] px-[var(--hero-pad)]">
        <div className="min-h-[430px] max-sm:min-h-0" aria-live="polite">
          <div key={activeStyle} className={`${content.layout} animate-hero-arrive`}>
            {content.art === 'rings' && <RingsArt />}

            <div className={content.copy}>
              <p className={`mb-[22px] flex items-center gap-2.5 text-xs font-semibold tracking-[0.06em] text-[#5b6068] ${content.eyebrowLayout || ''}`}>
                <span
                  className="h-[7px] w-[7px] rounded-full bg-[#14b8a6] shadow-[0_0_0_3px_rgba(20,184,166,0.2)]"
                  aria-hidden="true"
                />
                {content.eyebrowText}
              </p>

              <h1 className={`m-0 ${content.heading}`}>
                <span className={content.line1}>{content.greeting}</span>
                <br />
                <span className={content.line2}>{content.nameLine}</span>
              </h1>

              <div className={content.body}>
                <p className={`text-[clamp(15px,1.5vw,17px)] leading-[1.75] text-[#5b6068] ${content.description}`}>
                  {content.descriptionText}
                </p>

                <div className={content.actions}>
                  <a
                    className={`inline-flex items-center gap-[18px] text-[13px] font-bold text-[#14171c] no-underline transition-all hover:gap-[25px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14b8a6] ${content.action}`}
                    href="#work"
                  >
                    {content.actionLabel}
                    <ArrowUpRight />
                  </a>

                  <div className="relative mr-auto flex w-fit items-center gap-[10px] animate-note-arrive text-[#5b6068] max-sm:gap-[7px]">
                    <p className="m-0 font-sans text-xs leading-[1.45] max-sm:text-[10px]">
                      <span className="font-bold text-[#14171c]">Want another introduction?</span>
                      <br />
                      This one can change too.
                    </p>
                    <button
                      className="inline-flex items-center gap-[11px] rounded-full border border-[#14171c] bg-[#14171c] px-[15px] py-2.5 font-sans text-xs font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#2b3038] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14b8a6] max-sm:gap-2 max-sm:px-3 max-sm:py-2 max-sm:text-[10px]"
                      type="button"
                      onClick={() => onStyleChange(nextStyle)}
                      aria-label={`Switch hero style. Current style: ${content.name}`}
                    >
                      Switch <ArrowUpRight />
                    </button>
                    <span className="ml-0.5 text-[10px] font-bold tracking-[0.08em] text-[#5b6068] max-sm:hidden">
                      0{activeStyle + 1} / 03
                    </span>
                    <span aria-hidden="true" className="text-5xl rotate-125 max-sm:text-3xl">↶</span>
                  </div>
                </div>
              </div>

              {content.detailLayout && <p className={content.detailLayout}>{content.detail}</p>}
            </div>
          </div>
        </div>
      </div>

      {content.art === 'card' && <BirdArt />}
      {content.art === 'plane' && <PlaneArt />}
    </section>
  )
}

export default Hero

/*
  Uses the same theme variables set in App.jsx (--accent, --glow), so it follows
  whichever hero style is active. Ink #14171c and muted #5b6068 are fixed.
*/

const skillGroups = [
  {
    title: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    title: 'Backend & data',
    skills: ['Node.js', 'Express', 'MongoDB', 'REST APIs'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Vite', 'VS Code', 'Vercel'],
  },
  {
    title: 'In practice',
    skills: ['Responsive design', 'API integration', 'Debugging', 'AI tools'],
  },
]

// Where I am now: a short path, from what I'm doing to what I'm aiming for.
const chapters = [
  {
    label: 'Studying',
    title: 'B.Sc. Information Technology',
    note: 'Third year',
  },
  {
    label: 'Certificate',
    title: 'Meta Front-End Developer Professional Certificate',
    note: 'Completed through Coursera',
  },
  {
    label: 'Internships',
    title: 'Net Tech India',
    note: '2 Months , Thane',
  },
]

const projects = ['SideQuest', 'FoodHub', 'NexDoc']

function About() {
  return (
    <section
      className="mx-auto mt-[clamp(90px,14vh,160px)] max-w-[1240px] scroll-mt-8 pb-20"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)] gap-x-[clamp(30px,1vw,100px)] gap-y-12 max-lg:grid-cols-1">
        {/* story */}
        <div>
          <p className="mb-5 flex items-center gap-2.5 text-xs font-semibold tracking-[0.06em] text-[#5b6068]">
            <span
              className="h-[7px] w-[7px] rounded-full bg-[color:var(--glow)] shadow-[0_0_0_3px_color-mix(in_srgb,var(--glow)_20%,transparent)]"
              aria-hidden="true"
            />
            A little about me
          </p>

          <h2
            className="m-0 max-w-[700px] font-serif text-[clamp(38px,5.6vw,68px)] font-medium leading-[1] tracking-[-0.06em] text-[#14171c]"
            id="about-heading"
          >
            Curious by nature.
            <br />
            <span className="italic text-[#14171c]/45">Building by practice.</span>
          </h2>

          <p className="mb-0 mt-9 max-w-[640px] text-[clamp(17px,2vw,21px)] leading-[1.7] text-[#2b2f36]">
            I’m Tejas Katkar, a third-year B.Sc. Information Technology student
            and a front-end focused developer. I enjoy turning ideas into
            practical, responsive web experiences that are clear and pleasant
            to use.
          </p>
          <p className="mb-0 mt-5 max-w-[640px] text-[15px] leading-[1.8] text-[#5b6068]">
            I’m growing my backend skills with Node.js, Express, and MongoDB as
            I work toward becoming a full-stack MERN developer. Personal
            projects give me a place to practise, learn from real problems, and
            keep improving one feature at a time.
          </p>

          <div className="mt-5">
            <p className="mb-3 mt-0 text-xs text-[#5b6068]">Selected projects</p>
            <div className="flex flex-wrap gap-2" aria-label="Selected projects">
              {projects.map((project) => (
                <a
                  key={project}
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full border border-[#14171c]/10 bg-white/60 px-3.5 py-2 text-xs font-semibold text-[#2b2f36] no-underline transition-colors hover:border-[color:var(--accent)]/40 hover:text-[color:var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--glow)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--glow)]" aria-hidden="true" />
                  {project}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* current chapter: glass card with a glowing top edge and a path line */}
        <aside className="relative self-start rounded-2xl border mt-30 mr-10 border-white/70 bg-white/55 p-7 shadow-[0_20px_60px_-30px_rgba(20,23,28,0.25),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-[#14171c]/5 backdrop-blur-xl max-sm:mt-0 max-sm:mb-0 max-sm:p-5">
          <span
            aria-hidden="true"
            className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--glow)] to-transparent"
          />
          <h3 className="mb-6 mt-0 text-sm font-semibold text-[#14171c]">Current chapter</h3>

          <ol className="relative m-0 list-none space-y-7 p-0 pl-7 before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-px before:bg-gradient-to-b before:from-[var(--glow)] before:to-transparent">
            {chapters.map((item) => (
              <li className="relative" key={item.label}>
                <span
                  aria-hidden="true"
                  className={`absolute -left-7 top-1.5 h-[11px] w-[11px] rounded-full ${
                    item.next
                      ? 'border-2 border-[color:var(--glow)] bg-transparent'
                      : 'bg-[color:var(--glow)] shadow-[0_0_0_4px_color-mix(in_srgb,var(--glow)_20%,transparent)]'
                  }`}
                />
                <p className="mb-1 mt-0 text-xs text-[#5b6068]">{item.label}</p>
                <p className="m-0 text-sm font-semibold leading-6 text-[#14171c]">{item.title}</p>
                {item.note && <p className="mb-0 mt-1 text-xs text-[#5b6068]">{item.note}</p>}
              </li>
            ))}
          </ol>
        </aside>
      </div>

      
    </section>
  )
}

export default About

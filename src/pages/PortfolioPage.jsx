
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { Icon, SectionLabel, SkillsList } from '../components/Shared'
import ContactCards from '../components/ContactCards'
import TemplateArtwork from '../components/TemplateArtwork'
import { emailHref } from '../safeLinks'
import Credentials from '../components/Credentials'
import Education from '../components/Education'
import { certifications, profile, projects, recognitions } from '../portfolioData'

const filters = ['All Projects', 'Web Apps', 'UI Concepts']

const projectLinks = {
  'Study-Verse': 'https://studyverse-app.netlify.app/',
  'Code Hub': 'https://github.com/VikasL-2004/code-hub',
  'Habit-Tracker': 'https://github.com/VikasL-2004/Habit-Tracker',
  'ChatBot with Multiple PDFs': 'https://github.com/VikasL-2004/ChatBot-with-Multiple-PDFs',
  'MY-Portfolio': 'https://vikasl-2004.github.io/-Vikas-Portfolio/',
}

const achievements = [
  {
    value: '1st',
    label: 'Hackathon Winner',
    description: 'Innovate X Hackathon 2025',
    icon: 'trophy',
  },
  {
    value: '4',
    label: 'Oracle and IBM Certifications',
    description: 'Developer, DevOps, and Application Integration',
    icon: 'award',
  },
  {
    value: 'Published',
    label: 'Published Researcher',
    description: 'StudyVerse research publication',
    icon: 'file',
  },
  {
    value: '3+',
    label: 'Deployed Projects',
    description: 'Real-world applications',
    icon: 'code',
  },
]


const skillCategories = [
  {
    name: 'Frontend',
    icon: 'monitor',
    skills: [
      { name: 'React.js', level: 'Advanced', color: 'bg-blue-500' },
      { name: 'JavaScript', level: 'Advanced', color: 'bg-yellow-500' },
      { name: 'HTML5', level: 'Strong', color: 'bg-orange-500' },
      { name: 'CSS3', level: 'Strong', color: 'bg-blue-400' },
      { name: 'Tailwind CSS', level: 'Strong', color: 'bg-cyan-500' },
      { name: 'TypeScript', level: 'Familiar', color: 'bg-blue-600' },
    ],
  },
  {
    name: 'Backend',
    icon: 'server',
    skills: [
      { name: 'Java', level: 'Strong', color: 'bg-orange-500' },
      { name: 'Node.js', level: 'Familiar', color: 'bg-green-600' },
      { name: 'Express.js', level: 'Familiar', color: 'bg-gray-500' },
      { name: 'REST APIs', level: 'Strong', color: 'bg-purple-500' },
    ],
  },
  {
    name: 'Database',
    icon: 'database',
    skills: [
      { name: 'SQL', level: 'Strong', color: 'bg-blue-500' },
      { name: 'MongoDB', level: 'Strong', color: 'bg-green-600' },
      { name: 'Firebase', level: 'Familiar', color: 'bg-yellow-500' },
    ],
  },
  {
    name: 'Tools & Others',
    icon: 'wrench',
    skills: [
      { name: 'Git', level: 'Strong', color: 'bg-orange-500' },
      { name: 'GitHub', level: 'Strong', color: 'bg-gray-700' },
      { name: 'Postman', level: 'Strong', color: 'bg-orange-500' },
      { name: 'Linux', level: 'Familiar', color: 'bg-yellow-500' },
      { name: 'Figma', level: 'Familiar', color: 'bg-pink-500' },
    ],
  },
]

function Portrait() {
  const [failed, setFailed] = useState(false)

  return (
    <div className="group relative mx-auto w-full max-w-101.5 px-4 sm:px-0 lg:mr-8.25">
      <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-[#bcdcff]/55 blur-[70px]" />

      <div aria-hidden="true" className="absolute inset-y-0 right-4 left-4 translate-x-2.5 translate-y-2.5 rounded-[25px] border border-[#bca2e9] bg-[#e9ddfb] transition-transform duration-300 group-hover:translate-x-4 group-hover:translate-y-4 sm:right-0 sm:left-0" />

      <div className="relative aspect-[1.045] overflow-hidden rounded-[25px] border border-[#c1a8df] bg-soft">
        {!profile.portrait || failed ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 bg-red-blue text-accent">
            <span className="font-display text-[clamp(4rem,12vw,7rem)] leading-none font-bold tracking-[-.09em]">{profile.initials}<span aria-hidden="true">.</span></span>
            <span className="font-mono text-sm font-semibold">{profile.location}</span>
           <img
src={`${import.meta.env.BASE_URL}Port3.jpeg`}
  alt="Profile portrait"
  className="peer absolute inset-0 size-full object-cover object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.045]"
/>
          </div>
        ) : (
          <img
            src={profile.portrait}
            alt="Portfolio portrait"
            onError={() => setFailed(true)}
            className="size-full object-cover object-[50%_34%] transition-transform duration-500 group-hover:scale-[1.045]"
          />
        )}

        {profile.portrait && !failed && <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#180e29]/25 to-transparent" />}
      </div>

      <div className="absolute -top-4 right-1 grid size-10 rotate-12 place-items-center rounded-xl border border-line bg-white text-accent transition-transform duration-300 group-hover:rotate-45 sm:-right-4">
        <Icon name="spark" />
      </div>

      <div className="absolute bottom-5 left-0 flex items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 py-2.5 font-mono text-sm text-accent shadow-lg shadow-[#3d1d68]/10 sm:-left-5">
        <Icon name="code" className="size-4.25" />
        Built with React
      </div>
    </div>
  )
}

function ProjectArtwork({ id }) {
  if (!['orbit', 'studio', 'focus'].includes(id)) return <TemplateArtwork id={id} />

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 198"
      className="block aspect-360/198 w-full transition-transform duration-500 group-hover:scale-[1.045]"
      preserveAspectRatio="xMidYMid slice"
    >
      {id === 'orbit' ? (
        <>
          <rect width="360" height="198" fill="#e9ddfc" />
          <circle cx="185" cy="130" r="145" fill="#d9c7f4" />
          <rect x="32" y="30" width="296" height="177" rx="9" fill="#131123" stroke="#66538c" />
          <path d="M97 30v168" stroke="#302741" />
          <circle cx="46" cy="47" r="4" fill="#a789ff" />
          <text x="55" y="50" fill="#f7f1ff" fontSize="8" fontWeight="700">Study</text>

          {[66, 83, 100, 117].map((y, i) => (
            <g key={y}>
              <rect x="40" y={y - 4} width="48" height="12" rx="3" fill={i === 0 ? '#322450' : 'transparent'} />
              <circle cx="46" cy={y + 2} r="2" fill="#a789ff" />
              <path d={`M53 ${y + 2}h${[24, 18, 21, 13][i]}`} stroke="#827593" strokeWidth="2" strokeLinecap="round" />
            </g>
          ))}

          <text x="110" y="53" fill="#f7f1ff" fontSize="11" fontWeight="700">Overview</text>
          <text x="110" y="65" fill="#aca1bd" fontSize="7">Application overview information</text>

          {['', '', ''].map((label, i) => (
            <g key={label} transform={`translate(${110 + 69 * i} 75)`}>
              <rect width="63" height="34" rx="4" fill="#211a33" />
              <text x="6" y="10" fill="#bdb0cd" fontSize="5.5">{label}</text>
              <text x="6" y="24" fill="#f0e8ff" fontSize="10" fontWeight="700">
            {['Home', 'Study', 'Progress'][i]}  
              </text>
            </g>
          ))}

          <rect x="110" y="117" width="201" height="77" rx="5" fill="#211a33" />
          <text x="118" y="129" fill="#d9cdef" fontSize="6.5" fontWeight="700">Performance overview</text>
          <path d="M121 141h178m-178 13h178m-178 13h178m-178 13h178" stroke="#362b49" />
          <path d="M122 176c12 0 18-15 31-13s18 5 26 0 16-13 28-12 18 6 28 3 19-13 31-12 22-2 33-9v49H122Z" fill="#8e6afa" fillOpacity=".19" />
          <path d="M122 176c12 0 18-15 31-13s18 5 26 0 16-13 28-12 18 6 28 3 19-13 31-12 22-2 33-9" stroke="#a789ff" strokeWidth="2" fill="none" />
        </>
      ) : id === 'studio' ? (
        <>
          <rect width="360" height="198" fill="#fae3d5" />
          <circle cx="294" cy="5" r="126" fill="#f7d3c0" />
          <rect x="32" y="30" width="296" height="177" rx="9" fill="#f5ccad" stroke="#e7a781" />
          <path d="M44 57h272" stroke="#ae7865" strokeWidth=".6" />
          <text x="44" y="48" fill="#38201d" fontSize="8" fontWeight="800">STUDIO NORTH.</text>
          <text x="257" y="48" fill="#513029" fontSize="5.5">WORK ABOUT CONTACT</text>
          <text x="47" y="82" fill="#64392e" fontSize="5.5">INDEPENDENT DESIGN STUDIO</text>
          <text x="45" y="111" fill="#3a201b" fontSize="23" fontWeight="700">Good design.</text>
          <text x="45" y="138" fill="#3a201b" fontSize="23" fontWeight="700" fontStyle="italic">Better stories.</text>
          <rect x="47" y="153" width="63" height="15" rx="7.5" fill="#492921" />
          <text x="58" y="163" fill="#ffe2ca" fontSize="5.5">EXPLORE WORK</text>
          <rect x="201" y="72" width="114" height="114" rx="2" fill="#e7a57d" />
          <path d="M258 74c0 29 27 55 55 55-28 0-55 27-55 55 0-28-27-55-55-55 28 0 55-26 55-55Z" fill="#a74f3b" />
          <circle cx="258" cy="129" r="24" fill="#f6c9a5" />
          <circle cx="258" cy="129" r="12" fill="#603126" />
        </>
      ) : (
        <>
          <rect width="360" height="198" fill="#deeee4" />
          <circle cx="127" cy="105" r="133" fill="#c9e5d5" />
          <rect x="32" y="30" width="296" height="177" rx="9" fill="#10231e" stroke="#527965" />
          <circle cx="47" cy="47" r="4" fill="#a1e8ad" />
          <text x="56" y="50" fill="#effbf0" fontSize="8" fontWeight="700">PDF Summarizer</text>
          <path d="M43 59h274" stroke="#315343" />
          <rect x="45" y="68" width="146" height="113" rx="6" fill="#19352a" />
          <circle cx="118" cy="115" r="32" stroke="#345c48" strokeWidth="3" fill="none" />
          <path d="M118 83a32 32 0 1 1-30 43" stroke="#a1e8ad" strokeWidth="3" fill="none" />
          <text x="118" y="117" textAnchor="middle" fill="#f5fff5" fontSize="16" fontWeight="700">75% </text>
          <text x="118" y="128" textAnchor="middle" fill="#b0d2bc" fontSize="5.5">In progress</text>
          <rect x="95" y="155" width="46" height="13" rx="6.5" fill="#a1e8ad" />
          <text x="118" y="164" textAnchor="middle" fill="#183025" fontSize="5.5" fontWeight="700">Loading</text>
          <text x="207" y="81" fill="#e9f8eb" fontSize="9" fontWeight="700">Steps Will</text>
          {['ADD PDF', 'Click Summarize ', 'ask questions'].map((label, i) => (
            <g key={label} transform={`translate(205 ${90 + i * 23})`}>
              <rect width="108" height="18" rx="4" fill="#1c382e" />
              <circle cx="9" cy="9" r="2.5" fill={i === 0 ? '#a1e8ad' : 'none'} stroke="#a1e8ad" />
              <text x="17" y="11.5" fill="#d4e9dc" fontSize="6">{label}</text>
            </g>
          ))}
        </>
      )}
    </svg>
  )
}

function ProjectCard({ project, onOpen }) {
  const projectLink = projectLinks[project.name] || project.link

  return (
    <article className="group overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-[#9063cd] hover:shadow-[0_12px_35px_#8c51e322] focus-within:border-[#9063cd]">
      <div className="overflow-hidden border-b border-line">
        <ProjectArtwork id={project.id} />
      </div>

      <div className="p-5">
        <p className="font-mono text-sm" style={{ color: project.accent }}>{project.category}</p>

        <div className="flex items-center justify-between gap-2">
          {projectLink ? (
            <a
              href={projectLink}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-[23px] font-bold"
            >
              {project.name}
            </a>
          ) : (
            <h3 className="font-display text-[23px] font-bold">{project.name}</h3>
          )}

          <button
            type="button"
            aria-label={`Open ${project.name} preview`}
            aria-haspopup="dialog"
            onClick={() => onOpen(project)}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-accent transition-colors hover:bg-soft"
          >
            <Icon name="upRight" className="size-5" />
          </button>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map(tag => (
            <span key={tag} className="rounded-md bg-soft px-2 py-1 text-xs text-accent">{tag}</span>
          ))}
        </div>
      </div>
    </article>
  )
}

function Hero() {
  return (
    <section id="home" aria-labelledby="intro" className="border-b border-white/15 bg-night bg-night-wash text-white">
      <div className="mx-auto grid max-w-312.5 items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:gap-10 lg:px-10 lg:py-20">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 font-mono text-sm text-night-muted">
            <span className="size-2 rounded-full bg-night-accent" />
            {profile.status} · Class of {profile.graduationYear}
          </div>

          <h1 id="intro" className="mt-6 font-display text-[clamp(2.65rem,5.7vw,4.85rem)] leading-[1.02] font-bold tracking-[-.05em] static">
            Hi, I’m {profile.name}<span className="text-night-accent">.</span>
          </h1>

          <p className="mt-4 font-display text-[clamp(1.55rem,3.45vw,2.9rem)] leading-[1.12] font-semibold italic tracking-[-.035em] text-night-accent">
            {profile.role}
          </p>

          <p className="mt-5 max-w-118.75 text-base leading-[1.75] text-night-muted sm:text-[17px]">
            {profile.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link to="/work" className="inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-night-accent px-5 text-sm font-bold text-night hover:bg-white">
              View My Work <Icon name="upRight" />
            </Link>

            <Link to="/resume" className="inline-flex min-h-12 items-center gap-2.5 rounded-lg border border-white/30 bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white/20">
              View Résumé <Icon name="upRight" />
            </Link>
          </div>
        </div>

        <Portrait />
      </div>
    </section>
  )
}

function AchievementSection() {
  return (
    <section className="mx-auto max-w-312.5 px-5 py-14 sm:px-8 lg:px-10">
      <div className="mb-7">
        <SectionLabel number="01">BY THE NUMBERS</SectionLabel>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
          Achievements<span className="text-accent">.</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {achievements.map(item => (
          <article
            key={item.label}
            className="group rounded-2xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#b494e5] hover:shadow-lg hover:shadow-purple-100 sm:p-6"
          >
            <div className="grid size-11 place-items-center rounded-xl bg-soft text-accent transition-transform group-hover:scale-110">
              <Icon name={item.icon} className="size-5" />
            </div>

            <p className="mt-5 font-display text-3xl font-bold text-accent sm:text-4xl">
              {item.value}
            </p>

            <h3 className="mt-2 font-bold">{item.label}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function WorkSection({ standalone = false }) {
  const [filter, setFilter] = useState(filters[0])
  const [project, setProject] = useState(null)
  const dialog = useRef(null)
  const trigger = useRef(null)
  const Heading = standalone ? 'h1' : 'h2'

  useEffect(() => {
    if (project && dialog.current && !dialog.current.open) {
      dialog.current.showModal()
    }
  }, [project])

  function openProject(item) {
    trigger.current = document.activeElement
    setProject(item)
  }

  function onClose() {
    setProject(null)
    trigger.current?.focus()
  }

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-312.5 scroll-mt-8 px-5 pt-8 pb-20 sm:px-8 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <SectionLabel number={standalone ? undefined : '02'}>THE PORTFOLIO</SectionLabel>
          <Heading id="work-title" className="mt-2 font-display text-4xl font-bold tracking-tight">
            Selected Work<span className="text-accent">.</span>
          </Heading>
          <p className="mt-2 text-base text-muted">Explore website templates and interface concepts.</p>
        </div>

        <div aria-label="Filter projects" role="group" className="flex flex-wrap gap-2">
          {filters.map(item => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={`min-h-11 rounded-lg border px-3.5 text-sm font-semibold transition-colors ${
                filter === item
                  ? 'border-[#b494e5] bg-soft text-accent'
                  : 'border-line bg-white text-muted hover:border-[#b494e5] hover:text-accent'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.filter(item => filter === filters[0] || item.category === filter).map(item => (
          <ProjectCard key={item.id} project={item} onOpen={openProject} />
        ))}
      </div>

      <dialog
        ref={dialog}
        onClose={onClose}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        aria-labelledby="project-title"
        className="group/preview m-auto max-h-[90dvh] w-[min(92vw,575px)] overflow-auto rounded-2xl border border-line bg-white text-ink shadow-2xl backdrop:bg-[#211335]/55 motion-safe:open:animate-preview"
      >
        {project && (
          <div>
            <div className="relative">
              <ProjectArtwork id={project.id} />
              <button
                type="button"
                autoFocus
                aria-label="Close project details"
                onClick={() => dialog.current?.close()}
                className="absolute top-3 right-3 grid size-11 place-items-center rounded-full border border-line bg-white text-accent hover:bg-soft"
              >
                <Icon name="close" />
              </button>
            </div>

            <div className="p-6">
              <p className="font-mono text-sm text-accent">{project.category} · Template preview</p>
              <h2 id="project-title" className="mt-2 font-display text-3xl font-bold">{project.name}</h2>
              <p className="mt-3 text-base leading-relaxed text-muted">{project.detail}</p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}

function TimelineSection() {
  return (
    <section id="journey" className="border-y border-line bg-[#edf6ff]">
      <div className="mx-auto max-w-312.5 px-5 py-16 sm:px-8 lg:px-10">
        <SectionLabel number="03">MY JOURNEY</SectionLabel>

        <div className="mt-3"><Education /></div>
        <div className="mt-12"><Credentials /></div>
      </div>
    </section>
  )
}

function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('Frontend')

  const selectedCategory = skillCategories.find(
    category => category.name === activeCategory
  )

  return (
    <section id="skills" className="mx-auto max-w-312.5 px-5 py-16 sm:px-8 lg:px-10">
      <SectionLabel number="04">WHAT I WORK WITH</SectionLabel>

      <h2 className="mt-3 font-display text-4xl font-bold tracking-tight">
        My Tech Stack<span className="text-accent">.</span>
      </h2>

      <p className="mt-3 max-w-xl text-muted">
        Technologies and tools I use to build responsive applications and solve problems.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[240px_1fr]">
        <div role="tablist" aria-label="Technology categories" className="flex flex-wrap gap-2 lg:flex-col">
          {skillCategories.map(category => (
            <button
              key={category.name}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.name}
              onClick={() => setActiveCategory(category.name)}
              className={`flex min-h-12 items-center gap-3 rounded-xl border px-4 text-sm font-semibold transition-all ${
                activeCategory === category.name
                  ? 'border-[#b494e5] bg-soft text-accent shadow-sm'
                  : 'border-line bg-white text-muted hover:border-[#b494e5] hover:text-accent'
              }`}
            >
              <Icon name={category.icon} className="size-5" />
              {category.name}
              {activeCategory === category.name && (
                <span className="ml-auto text-accent">→</span>
              )}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          className="min-h-62.5 rounded-2xl border border-line bg-white p-5 sm:p-7"
        >
          <div className="flex items-center gap-3">
            <div className="grid size-11 place-items-center rounded-xl bg-soft text-accent">
              <Icon name={selectedCategory.icon} className="size-5" />
            </div>

            <div>
              <h3 className="font-display text-xl font-bold">{selectedCategory.name}</h3>
              <p className="text-xs text-muted">{selectedCategory.skills.length} technologies</p>
            </div>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {selectedCategory.skills.map(skill => (
              <div
                key={skill.name}
                className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-[#fcfbff] p-4 transition-all hover:-translate-y-1 hover:border-[#b494e5] hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <span className={`size-2.5 rounded-full ${skill.color}`} />
                  <span className="font-semibold">{skill.name}</span>
                </div>

                <span className="rounded-md bg-soft px-2 py-1 text-[11px] font-medium text-accent">
                  {skill.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-8 border-y border-line bg-[#fff0f0]">
      <div className="mx-auto grid max-w-312.5 gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:px-10">
        <div>
          <SectionLabel number="05">ABOUT ME</SectionLabel>

          <h2 id="about-title" className="mt-3 font-display text-[clamp(2.25rem,4vw,3.2rem)] leading-tight font-bold tracking-[-.055em]">
            Design-minded.<br />
            Code curious<span className="text-accent">.</span>
          </h2>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">{profile.bio}</p>

          <Link to="/about" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-white px-4 text-sm font-bold text-accent hover:bg-soft">
            More about me <Icon name="upRight" className="size-4" />
          </Link>
        </div>

        <div className="self-center rounded-2xl border border-line bg-white p-6">
          <Icon name="code" className="size-7 text-accent" />
          <h3 className="mt-3 font-display text-2xl font-bold">My toolkit</h3>
          <SkillsList />
        </div>
      </div>
    </section>
  )
}

export function ContactSection({ standalone = false }) {
  const [copied, setCopied] = useState(false)
  const Heading = standalone ? 'h1' : 'h2'

  const email = profile.email
  const emailLink = emailHref(email)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      if (emailLink) window.location.href = emailLink
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-312.5 scroll-mt-8 px-5 py-16 sm:px-8 lg:px-10">
      <div className="relative overflow-hidden rounded-3xl border border-line bg-red-blue p-6 sm:p-10 lg:p-12">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-28 size-72 rounded-full border-35 border-white/30" />

        <div className="relative max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d8c4f2] bg-white/70 px-3 py-1.5 text-xs font-semibold text-accent">
            <span className="size-2 animate-pulse rounded-full bg-green-500" />
            Open to opportunities
          </div>

          <SectionLabel number={standalone ? undefined : '06'}>GET IN TOUCH</SectionLabel>

          <Heading id="contact-title" className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-tight font-bold tracking-[-.055em]">
            Let’s build something<br />
            meaningful<span className="text-accent">.</span>
          </Heading>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
            I’m interested in frontend development, React.js and software engineering opportunities.
            Have an opportunity or a project in mind? Let’s connect.
          </p>

          {emailLink && <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`${emailLink}?subject=${encodeURIComponent('Opportunity / Collaboration')}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-accent px-5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-accent-hover"
            >
              <Icon name="mail" />
              Email Me
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-[#d8c4f2] bg-white px-5 text-sm font-bold text-accent transition-all hover:-translate-y-0.5 hover:bg-soft"
            >
              <Icon name={copied ? 'check' : 'copy'} />
              {copied ? 'Copied!' : 'Copy Email'}
            </button>
          </div>}

          <div className="mt-9 border-t border-[#d8c4f2] pt-7">
            <h3 className="mb-4 text-sm font-bold text-accent">Contact details · {profile.location}</h3>
            <ContactCards />
          </div>
        </div>
      </div>
    </section>
  )
}

function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 500)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed right-5 bottom-5 z-40 grid size-12 place-items-center rounded-full border border-line bg-white text-accent shadow-lg transition-all hover:-translate-y-1 hover:bg-soft"
    >
      <Icon name="up" className="size-5" />
    </button>
  )
}

export default function PortfolioPage() {
  return (
    <>
      <Hero />
      <AchievementSection />
      <WorkSection />
      <TimelineSection />
      <SkillsSection />
      <AboutSection />
      <ContactSection />
      <BackToTop />
    </>
  )
}

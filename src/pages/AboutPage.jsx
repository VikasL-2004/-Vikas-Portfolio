
import { Link } from 'react-router'
import ContactCards from '../components/ContactCards'
import Credentials from '../components/Credentials'
import Education from '../components/Education'
import { Icon, SectionLabel, SkillsList } from '../components/Shared'
import { profile, profileFacts, projects } from '../portfolioData'

export default function AboutPage() {
  return (
    <section
      id="about-top"
      aria-labelledby="about-page-title"
      className="mx-auto max-w-[1140px] px-5 pt-7 pb-16 sm:px-8 lg:px-10"
    >
      <Link
        to="/"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted hover:text-accent"
      >
        <Icon name="left" className="size-4" />
        Back to portfolio
      </Link>

      <div className="mt-4 grid items-start gap-6 rounded-[28px] border border-line bg-red-blue p-6 motion-safe:animate-rise sm:p-10 md:grid-cols-[1fr_auto]">
        <div>
          <SectionLabel>
            <Icon name="spark" className="size-4" />
            ABOUT ME
          </SectionLabel>

          <h1
            id="about-page-title"
            className="mt-3 font-display text-[clamp(2.65rem,6vw,4.7rem)] leading-none font-bold tracking-[-.055em]"
          >
            {profile.name}
            <span className="text-accent">.</span>
          </h1>

          <p className="mt-3 font-display text-2xl font-semibold text-accent italic">
            {profile.role}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            {profile.summary}
          </p>

          <dl className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
            {profileFacts.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="text-sm font-bold text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Link
          to="/resume"
          className="inline-flex min-h-11 w-fit items-center gap-2 rounded-lg bg-accent px-4 text-sm font-bold text-white hover:bg-accent-hover"
        >
          <Icon name="file" className="size-4" />
          View résumé
        </Link>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-[1.15fr_1fr]">
        <section
          aria-labelledby="approach-title"
          className="rounded-[24px] border border-line bg-white p-6 sm:p-8"
        >
          <h2 id="approach-title" className="font-display text-2xl font-bold">
            How I work
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            {profile.bio}
          </p>
        </section>

        <section
          aria-labelledby="toolkit-title"
          className="rounded-[24px] border border-line bg-white p-6 sm:p-8"
        >
          <h2 id="toolkit-title" className="font-display text-2xl font-bold">
            My toolkit
          </h2>
          <SkillsList />
        </section>
      </div>

      <div className="mt-8">
        <Education />
      </div>

      <div className="mt-8">
        <Credentials />
      </div>

      <section
        aria-labelledby="about-work-title"
        className="mt-6 rounded-[24px] border border-line bg-white p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <h2 id="about-work-title" className="font-display text-2xl font-bold">
            Selected projects
          </h2>

          <Link
            to="/work"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-accent hover:underline"
          >
            Open project gallery
            <Icon name="upRight" className="size-4" />
          </Link>
        </div>

        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {projects.map(project => (
            <li
              key={project.id}
              className="rounded-xl border border-line bg-soft/45 p-4"
            >
              <h3 className="font-display text-lg font-bold">
                {project.name}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="about-connect-title"
        className="mt-6 w-full min-w-0 rounded-[24px] border border-line bg-soft/55 p-6 sm:p-8"
      >
        <h2
          id="about-connect-title"
          className="font-display text-2xl font-bold"
        >
          Let’s connect
        </h2>

        <ContactCards />
      </section>
    </section>
  )
}

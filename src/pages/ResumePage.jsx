
import { Link } from 'react-router'
import { Icon, SectionLabel, SkillsList } from '../components/Shared'
import Credentials from '../components/Credentials'
import Education from '../components/Education'
import { profile, profileFacts, projects } from '../portfolioData'
import { emailHref, localPdfHref, phoneHref } from '../safeLinks'

const resumeHref = localPdfHref(profile.resumePdf)
const contactHref = emailHref(profile.email)
const callHref = phoneHref(profile.phone)

function ResumeDownload() {
  // Both buttons open the résumé PDF.
  if (!resumeHref) {
    return (
      <p className="text-sm text-red-600">
        Résumé PDF is not configured. Please add the PDF to the public folder.
      </p>
    )
  }

  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={resumeHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-bold text-white transition-colors hover:bg-accent-hover"
      >
        <Icon name="download" className="size-[18px]" />
        Download PDF
      </a>

      <a
        href={resumeHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 text-sm font-bold text-accent transition-colors hover:bg-soft"
      >
        <Icon name="file" className="size-[18px]" />
        Request PDF by email
      </a>
    </div>
  )
}

export default function ResumePage() {
  return (
    <section
      id="resume-top"
      aria-labelledby="resume-title"
      className="mx-auto max-w-[1140px] px-5 pt-7 pb-16 sm:px-8 lg:px-10"
    >
      <Link
        to="/"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-accent"
      >
        <Icon name="left" className="size-4" />
        Back to portfolio
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-6 rounded-[28px] border border-line bg-red-blue p-6 sm:p-10">
        <div>
          <SectionLabel>
            <Icon name="file" className="size-[17px]" />
            PROFESSIONAL PROFILE
          </SectionLabel>

          <h1
            id="resume-title"
            className="mt-3 font-display text-[clamp(3rem,7vw,5rem)] leading-none font-bold tracking-[-.065em]"
          >
            Résumé<span className="text-accent">.</span>
          </h1>

          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            An overview of my education, projects, front-end skills, and professional credentials.
          </p>
        </div>

        <ResumeDownload />
      </div>

      <article className="mt-7 overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_10px_35px_#56348c0a]">
        <header className="flex flex-wrap items-center gap-4 border-b border-line p-5 sm:p-8">
          <span
            aria-hidden="true"
            className="grid size-14 shrink-0 place-items-center rounded-2xl bg-soft font-display text-xl font-bold text-accent"
          >
            {profile.initials}
          </span>

          <div>
            <h2 className="font-display text-[clamp(1.75rem,4vw,2.4rem)] leading-tight font-bold tracking-[-.045em]">
              {profile.name}
            </h2>
            <p className="mt-1 text-base font-semibold text-accent">
              {profile.role}
            </p>
          </div>
        </header>

        <div className="grid md:grid-cols-[1fr_minmax(235px,.46fr)]">
          <div className="space-y-8 p-5 sm:p-8">
            <section aria-labelledby="summary-title">
              <h3 id="summary-title" className="font-display text-2xl font-bold tracking-tight">
                Profile
              </h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
                {profile.summary}
              </p>
            </section>

            <Education compact />

            <section aria-labelledby="resume-projects">
              <h3 id="resume-projects" className="font-display text-2xl font-bold tracking-tight">
                Selected projects
              </h3>

              <ul className="mt-2 divide-y divide-line">
                {projects.map(project => (
                  <li key={project.id} className="py-4">
                    <p className="font-display text-lg font-bold">
                      {project.name}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {project.description}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-8 border-t border-line bg-soft/45 p-5 sm:p-8 md:border-t-0 md:border-l">
            <section aria-labelledby="resume-facts">
              <h3 id="resume-facts" className="font-display text-2xl font-bold tracking-tight">
                Details
              </h3>

              <dl className="mt-3 space-y-2">
                {profileFacts.map(({ label, value }) => (
                  <div key={label}>
                    <dt className="text-sm text-muted">{label}</dt>
                    <dd className="text-sm font-bold">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="resume-skills">
              <h3 id="resume-skills" className="font-display text-2xl font-bold tracking-tight">
                Technical skills
              </h3>
              <SkillsList />
            </section>

            <section aria-labelledby="resume-contact">
              <h3 id="resume-contact" className="font-display text-2xl font-bold tracking-tight">
                Contact
              </h3>

              {contactHref ? (
                <a
                  href={contactHref}
                  className="mt-1 inline-flex min-h-11 max-w-full items-center gap-2 text-sm font-semibold text-accent hover:underline"
                >
                  <Icon name="mail" className="size-4 shrink-0" />
                  <span className="break-all">{profile.email}</span>
                </a>
              ) : (
                <p className="mt-3 text-sm text-muted">
                  Email address not added.
                </p>
              )}

              {callHref && (
                <div>
                  <a
                    href={callHref}
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline"
                  >
                    <Icon name="phone" className="size-4" />
                    {profile.phone}
                  </a>
                </div>
              )}
            </section>
          </aside>
        </div>
      </article>

      <div className="mt-8">
        <Credentials />
      </div>
    </section>
  )
}

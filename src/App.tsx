import type { ReactNode } from 'react';
import {
  profile,
  highlights,
  experience,
  projects,
  skills,
  education,
  recognition,
  RESUME_URL,
} from './data/profile';
import { ArrowIcon, GitHubIcon, LinkedInIcon, MailIcon } from './components/Icons';

const nav = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

function Section({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-14 md:py-20">
      <div className="grid gap-6 md:grid-cols-[10rem_1fr] md:gap-10">
        <h2 id={`${id}-title`} className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-faint md:pt-1">
          {label}
        </h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
      {items.map((t) => (
        <li key={t} className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

function ExtLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1 text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent ${className}`}
    >
      {children}
    </a>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line/70 bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="whitespace-nowrap text-sm font-semibold tracking-tight text-ink">
          <span className="hidden sm:inline">Narasimha </span>Sai <span className="text-faint">Chilmakuri</span>
        </a>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-4 text-sm text-muted sm:gap-6">
            {nav.map((n) => (
              <li key={n.id} className={n.id === 'skills' ? 'hidden sm:block' : ''}>
                <a href={`#${n.id}`} className="transition-colors hover:text-ink">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="pb-14 pt-16 md:pb-20 md:pt-24">
      <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted">
        <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
        {profile.openTo}
      </p>
      <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
        {profile.name}
      </h1>
      <p className="mt-3 text-lg text-muted">
        {profile.role} at {profile.company} · {profile.location}
      </p>
      <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink sm:text-2xl sm:leading-snug">
        {profile.headline}
      </p>
      <p className="mt-5 max-w-2xl leading-relaxed text-muted">{profile.intro}</p>

      <div className="mt-9 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
        >
          <MailIcon /> Email me
        </a>
        {RESUME_URL && (
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-faint"
          >
            Resume <ArrowIcon />
          </a>
        )}
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="rounded-lg border border-line bg-surface p-2.5 text-muted transition-colors hover:border-faint hover:text-ink"
        >
          <LinkedInIcon />
        </a>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="rounded-lg border border-line bg-surface p-2.5 text-muted transition-colors hover:border-faint hover:text-ink"
        >
          <GitHubIcon />
        </a>
      </div>

      <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-4">
        {highlights.map((h) => (
          <div key={h.label} className="bg-surface p-4 sm:p-5">
            <dt className="sr-only">{h.label}</dt>
            <dd className="font-mono text-xl font-medium tracking-tight text-accent sm:text-2xl">{h.value}</dd>
            <dd className="mt-1.5 text-xs leading-snug text-muted">{h.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Experience() {
  return (
    <Section id="experience" label="Experience">
      <ol className="space-y-12">
        {experience.map((r) => (
          <li key={r.title + r.period}>
            <article>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold text-ink">
                  {r.title} <span className="font-normal text-muted">· {r.company}</span>
                </h3>
                <p className="font-mono text-xs text-faint">{r.period}</p>
              </div>
              <p className="mt-2 leading-relaxed text-muted">{r.summary}</p>
              <ul className="mt-4 space-y-2">
                {r.points.map((p) => (
                  <li key={p} className="relative pl-4 text-[15px] leading-relaxed text-ink/90 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-faint">
                    {p}
                  </li>
                ))}
              </ul>
              <Tags items={r.stack} />
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Projects() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);
  return (
    <Section id="projects" label="Projects">
      <div className="space-y-4">
        {featured.map((p) => (
          <article key={p.name} className="group rounded-xl border border-line bg-surface p-5 transition-colors hover:border-faint sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-semibold text-ink">{p.name}</h3>
              <a
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.name} source code on GitHub`}
                className="inline-flex shrink-0 items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
              >
                <GitHubIcon className="size-3.5" /> Code <ArrowIcon />
              </a>
            </div>
            <p className="mt-1 text-ink/90">{p.description}</p>
            {p.details && <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.details}</p>}
            <Tags items={p.stack} />
          </article>
        ))}
      </div>

      <h3 className="mb-2 mt-12 text-sm font-semibold text-ink">More on GitHub</h3>
      <ul className="divide-y divide-line">
        {more.map((p) => (
          <li key={p.name} className="py-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <ExtLink href={p.repo} className="font-medium">
                {p.name} <ArrowIcon />
              </ExtLink>
              <span className="font-mono text-[11px] text-faint">{p.stack.join(' · ')}</span>
            </div>
            <p className="mt-1 text-[15px] text-muted">{p.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" label="Skills">
      <dl className="space-y-5">
        {skills.map((s) => (
          <div key={s.group} className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6">
            <dt className="text-sm font-medium text-ink">{s.group}</dt>
            <dd className="text-[15px] leading-relaxed text-muted">{s.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" label="Education">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-semibold text-ink">{education.degree}</h3>
        <p className="font-mono text-xs text-faint">{education.period}</p>
      </div>
      <p className="mt-1 text-muted">
        {education.school} · {education.note}
      </p>
      <h3 className="mb-3 mt-10 text-sm font-semibold text-ink">Recognition</h3>
      <ul className="space-y-2">
        {recognition.map((r) => (
          <li key={r} className="relative pl-4 text-[15px] text-muted before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-faint">
            {r}
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" label="Contact">
      <p className="max-w-xl text-xl leading-snug text-ink sm:text-2xl">
        Hiring for backend or distributed systems work? I'd like to hear about it.
      </p>
      <p className="mt-6">
        <a
          href={`mailto:${profile.email}`}
          className="text-lg font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
        >
          {profile.email}
        </a>
      </p>
      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <li><ExtLink href={profile.links.linkedin}>LinkedIn <ArrowIcon /></ExtLink></li>
        <li><ExtLink href={profile.links.github}>GitHub <ArrowIcon /></ExtLink></li>
        <li><ExtLink href={profile.links.codolio}>Codolio <ArrowIcon /></ExtLink></li>
      </ul>
    </Section>
  );
}

export default function App() {
  return (
    <>
      <a href="#experience" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-surface focus:px-3 focus:py-2">
        Skip to content
      </a>
      <Header />
      <main className="mx-auto max-w-4xl px-5 sm:px-8">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="mx-auto max-w-4xl px-5 sm:px-8">
        <p className="border-t border-line py-8 text-xs text-faint">
          © {profile.name} · Built with React, TypeScript and Tailwind CSS
        </p>
      </footer>
    </>
  );
}

import { journey, projects, site, skills } from "@/content/site";

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-8 font-mono text-xs uppercase tracking-[0.18em] text-muted">
      {children}
    </h2>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
    >
      {children}
    </a>
  );
}

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <div className="mx-auto max-w-2xl px-6">
      {/* Nav */}
      <header className="flex items-center justify-between py-8 text-sm">
        <a href="#" className="font-medium">
          {site.name}
        </a>
        <nav className="flex gap-6 text-muted">
          <a href="#work" className="hover:text-foreground">Work</a>
          <a href="#journey" className="hover:text-foreground">Journey</a>
          <a href="#contact" className="hover:text-foreground">Contact</a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="fade-up pb-24 pt-16 sm:pt-24">
          {site.available && (
            <p className="mb-8 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Open to new opportunities
            </p>
          )}
          <h1 className="font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">
            {site.name}
            <span className="block italic text-muted">{site.role}</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{site.intro}</p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {site.socials.map((s) => (
              <ExternalLink key={s.label} href={s.href}>
                {s.label}
              </ExternalLink>
            ))}
            {site.resumeUrl && <ExternalLink href={site.resumeUrl}>Résumé</ExternalLink>}
          </div>
        </section>

        {/* Projects */}
        <section id="work" className="scroll-mt-8 border-t border-line py-20">
          <SectionLabel>Selected work</SectionLabel>
          <ul className="space-y-14">
            {projects.map((p) => (
              <li key={p.title} className="group">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-medium tracking-tight transition-colors group-hover:text-accent">
                    {p.title}
                  </h3>
                  <span className="font-mono text-xs text-muted">{p.year}</span>
                </div>
                <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <ul className="flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <li
                        key={t}
                        className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-4 text-sm">
                    {p.live && <ExternalLink href={p.live}>Live ↗</ExternalLink>}
                    {p.source && <ExternalLink href={p.source}>Code ↗</ExternalLink>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Learning journey */}
        <section id="journey" className="scroll-mt-8 border-t border-line py-20">
          <SectionLabel>Learning journey</SectionLabel>
          <ol className="relative space-y-10 border-l border-line pl-6 sm:border-0 sm:pl-0">
            {journey.map((m) => (
              <li
                key={m.title + m.period}
                className="relative grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6"
              >
                <span className="absolute -left-[1.6rem] top-1.5 h-2 w-2 rounded-full bg-accent sm:hidden" />
                <span className="pt-0.5 font-mono text-xs text-muted">{m.period}</span>
                <div>
                  <h3 className="font-medium">
                    {m.title} <span className="text-muted">· {m.source}</span>
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">{m.summary}</p>
                  {m.link && (
                    <p className="mt-2 text-sm">
                      <ExternalLink href={m.link}>View certificate ↗</ExternalLink>
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Skills */}
        <section className="border-t border-line py-20">
          <SectionLabel>Toolkit</SectionLabel>
          <dl className="grid gap-6 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.group}>
                <dt className="text-sm font-medium">{s.group}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-8 border-t border-line py-24">
          <SectionLabel>Contact</SectionLabel>
          <p className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
            Have a project in mind?
            <br />
            <a
              href={`mailto:${site.email}`}
              className="italic text-accent underline decoration-1 underline-offset-[6px] hover:decoration-2"
            >
              Let&apos;s talk.
            </a>
          </p>
          <p className="mt-6 text-sm text-muted">{site.email}</p>
        </section>
      </main>

      <footer className="flex justify-between border-t border-line py-8 text-xs text-muted">
        <span>
          © {year} {site.name}
        </span>
        <span>{site.location}</span>
      </footer>
    </div>
  );
}

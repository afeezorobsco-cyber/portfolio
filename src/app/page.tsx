import { journey, openSource, projects, services, site, skills } from "@/content/site";
import Image from "next/image";
import { CopyEmail } from "./copy-email";

function SectionHeading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">{title}</h2>
      {lead && <p className="mt-3 text-lg leading-relaxed text-quiet">{lead}</p>}
    </div>
  );
}

function listToSentence(items: string[]) {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/* A short profile summary, built from the real content. */
function ProfileCard() {
  const stack = projects[0]?.stack.filter((t) => t !== "Render").slice(0, 3) ?? [];
  const rows: { label: string; value: React.ReactNode }[] = [
    { label: "Role", value: site.role },
    { label: "Based in", value: site.location },
    ...(site.training ? [{ label: "Training", value: site.training }] : []),
    {
      label: "Core stack",
      value: (
        <span className="flex flex-wrap justify-end gap-1.5">
          {stack.map((t) => (
            <span key={t} className="rounded-full border border-edge bg-white/[0.04] px-2.5 py-0.5 text-[13px]">
              {t}
            </span>
          ))}
        </span>
      ),
    },
    {
      label: "Open source",
      value: `${openSource.summary.prs} merged PRs, ${openSource.summary.projects} projects`,
    },
    {
      label: "Availability",
      value: (
        <span className="inline-flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${site.available ? "bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.6)]" : "bg-quiet"}`} />
          {site.available ? "Open to opportunities" : "Not available"}
        </span>
      ),
    },
  ];

  return (
    <div className="glow-border rounded-2xl border border-edge bg-[#0b0d18]/80 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl sm:p-7">
      <h2 className="text-lg font-medium">At a glance</h2>
      <dl className="mt-4">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-6 border-b border-edge py-3.5 last:border-0">
            <dt className="shrink-0 text-sm text-quiet">{r.label}</dt>
            <dd className="text-right text-[15px]">{r.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
        <a
          href={`mailto:${site.email}`}
          className="btn-primary rounded-full py-3 text-center text-sm font-semibold"
        >
          Email me
        </a>
        {site.resumeUrl && (
          <a
            href={site.resumeUrl}
            download
            className="rounded-full border border-edge py-3 text-center text-sm font-medium transition-colors hover:border-violet/60"
          >
            Download CV
          </a>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const year = new Date().getFullYear();
  const github = site.socials.find((s) => s.label === "GitHub");
  const allTools = Array.from(new Set(skills.flatMap((s) => s.items)));

  return (
    <>
      {/* Floating nav */}
      <header className="sticky top-4 z-20 mx-auto mt-4 w-[calc(100%-2rem)] max-w-6xl">
        <div className="glass flex items-center justify-between rounded-full py-2.5 pl-5 pr-2.5">
          <a href="#top" className="font-medium tracking-tight">
            {site.name}
          </a>
          <nav aria-label="Sections" className="flex items-center gap-1 text-sm text-quiet">
            <a href="#work" className="hidden rounded-full px-3 py-1.5 hover:text-ink sm:block">Work</a>
            <a href="#open-source" className="hidden rounded-full px-3 py-1.5 hover:text-ink sm:block">Open source</a>
            <a href="#journey" className="hidden rounded-full px-3 py-1.5 hover:text-ink md:block">Background</a>
            <a href="#contact" className="btn-primary rounded-full px-4 py-1.5 font-medium">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Hero */}
        <section className="grid items-center gap-12 pb-20 pt-20 sm:pt-28 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="rise flex items-center gap-4">
              {site.photo && (
                <div className="relative shrink-0 rounded-full bg-gradient-to-br from-violet to-cyan p-[2px] shadow-[0_0_24px_-4px_rgba(167,139,250,0.7)]">
                  <Image
                    src={site.photo}
                    alt={`Portrait of ${site.name}`}
                    width={600}
                    height={600}
                    priority
                    sizes="72px"
                    className="h-16 w-16 rounded-full border-2 border-void object-cover sm:h-[72px] sm:w-[72px]"
                  />
                </div>
              )}
              {site.available && (
                <p className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm text-quiet">
                  <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_12px_2px_rgba(34,211,238,0.7)]" />
                  Open to new opportunities
                </p>
              )}
            </div>
            <h1 className="rise rise-2 gradient-text mt-6 pb-1 text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              {site.name}
            </h1>
            <p className="rise rise-3 mt-5 text-xl text-ink sm:text-2xl">
              {site.role} in {site.location}
            </p>
            <p className="rise rise-3 mt-4 max-w-[56ch] text-lg leading-relaxed text-quiet">
              {site.intro}
            </p>
            <div className="rise rise-4 mt-8 flex flex-wrap gap-3">
              <a href="#work" className="btn-primary rounded-full px-6 py-3 text-sm font-semibold">
                See my work
              </a>
              {github && (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass rounded-full px-6 py-3 text-sm font-medium hover:border-violet/60"
                >
                  GitHub profile
                </a>
              )}
              {site.resumeUrl && (
                <a
                  href={site.resumeUrl}
                  download
                  className="glass rounded-full px-6 py-3 text-sm font-medium hover:border-violet/60"
                >
                  Download CV
                </a>
              )}
            </div>
          </div>
          <div className="rise rise-4 lg:col-span-5">
            <ProfileCard />
          </div>
        </section>

        {/* Tech marquee */}
        <section aria-label="Technologies I use" className="marquee relative -mx-5 overflow-hidden border-y border-edge py-5 sm:-mx-8 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <ul className="marquee-track flex w-max gap-10 text-lg text-quiet">
            {[...allTools, ...allTools].map((t, i) => (
              <li key={t + i} aria-hidden={i >= allTools.length} className="flex items-center gap-10 whitespace-nowrap">
                {t}
                <span className="h-1 w-1 rounded-full bg-violet/70" />
              </li>
            ))}
          </ul>
        </section>

        {/* What I do */}
        <section className="py-24">
          <SectionHeading
            title="What I do"
            lead="I work across the whole stack, from the interfaces people use to the APIs and data behind them."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="glass rounded-2xl p-6 transition-colors hover:border-violet/40">
                <h3 className="text-xl font-medium">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-quiet">{s.detail}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.tools.map((t) => (
                    <li key={t} className="rounded-full border border-edge px-3 py-1 text-xs text-ink/80">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Work */}
        <section id="work" className="scroll-mt-28 pb-24">
          <SectionHeading title="Featured project" />
          <div className="space-y-8">
            {projects.map((p) => (
              <article key={p.title} className="glass glow-border relative overflow-hidden rounded-3xl p-6 sm:p-10">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet/20 blur-3xl"
                />
                <div className="relative">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-3xl font-medium tracking-tight sm:text-4xl">{p.title}</h3>
                      {p.role && <p className="mt-1 text-cyan">{p.role}</p>}
                    </div>
                    <span className="rounded-full border border-edge px-3 py-1 text-xs text-quiet">{p.year}</span>
                  </div>
                  <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-quiet">{p.description}</p>

                  {p.stats && (
                    <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                      {p.stats.map((st) => (
                        <div key={st.label}>
                          <dt className="sr-only">{st.label}</dt>
                          <dd>
                            <span className="gradient-text text-3xl font-medium tabular-nums">{st.value}</span>
                            <span className="ml-2 text-sm text-quiet">{st.label}</span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {p.flow && (
                    <ol aria-label={`How ${p.title} works`} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
                      {p.flow.map((f, i) => (
                        <li key={f.step} className="relative lg:pr-6">
                          {/* connector line between nodes on wide screens */}
                          {i < p.flow!.length - 1 && (
                            <span
                              aria-hidden
                              className="absolute left-10 right-0 top-5 hidden h-px bg-gradient-to-r from-violet/70 to-cyan/40 lg:block"
                            />
                          )}
                          <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-violet/50 bg-void text-sm font-medium text-violet shadow-[0_0_20px_-4px_rgba(167,139,250,0.8)]">
                            {i + 1}
                          </span>
                          <p className="mt-4 text-lg font-medium">{f.step}</p>
                          <p className="mt-1 text-[15px] leading-snug text-quiet">{f.detail}</p>
                        </li>
                      ))}
                    </ol>
                  )}

                  {p.parts && (
                    <div className="mt-12">
                      <h4 className="text-lg font-medium">What I built</h4>
                      <ul className="mt-4 grid gap-3 md:grid-cols-3">
                        {p.parts.map((part) => (
                          <li key={part.name}>
                            <a
                              href={part.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block h-full rounded-2xl border border-edge bg-white/[0.02] p-5 transition-colors hover:border-violet/50"
                            >
                              <span className="font-medium">{part.name}</span>
                              <span className="mt-1.5 block text-[15px] leading-snug text-quiet">{part.detail}</span>
                              <span className="mt-3 block text-sm text-violet">View repository</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {p.challenge && (
                    <div className="mt-8 rounded-2xl border-l-2 border-cyan bg-cyan/[0.04] p-5 sm:p-6">
                      <h4 className="font-medium">A technical challenge</h4>
                      <p className="mt-2 max-w-[75ch] leading-relaxed text-quiet">{p.challenge}</p>
                    </div>
                  )}

                  <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
                    <ul aria-label="Built with" className="flex flex-wrap gap-2">
                      {p.stack.map((t) => (
                        <li key={t} className="rounded-full border border-edge bg-white/[0.03] px-3 py-1 text-xs text-ink/80">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-3">
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-primary rounded-full px-5 py-2.5 text-sm font-semibold">
                          Visit live site
                        </a>
                      )}
                      {p.source && (
                        <a href={p.source} target="_blank" rel="noopener noreferrer" className="glass rounded-full px-5 py-2.5 text-sm font-medium hover:border-violet/60">
                          View code
                        </a>
                      )}
                    </div>
                  </div>
                  {p.note && <p className="mt-6 text-sm text-quiet">{p.note}</p>}
                  <p className="sr-only">Built with {listToSentence(p.stack)}.</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Open source */}
        <section id="open-source" className="scroll-mt-28 pb-24">
          <SectionHeading
            title="Open source"
            lead={`${openSource.summary.prs} merged pull requests across ${openSource.summary.projects} projects in the ${openSource.summary.ecosystem} ecosystem, in Rust, Go, TypeScript and Python.`}
          />
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {openSource.highlights.map((h) => (
              <li key={h.name}>
                <a
                  href={h.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass flex h-full flex-col rounded-2xl p-6 transition-colors hover:border-violet/40"
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="text-lg font-medium">{h.name}</span>
                    <span className="shrink-0 text-sm text-quiet">{h.language}</span>
                  </span>
                  <span className="mt-2 flex-1 leading-relaxed text-quiet">{h.detail}</span>
                  <span className="mt-4 text-sm text-cyan">
                    {h.prs} merged {h.prs === 1 ? "PR" : "PRs"}
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a
                href={openSource.allHref}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-border flex h-full min-h-40 flex-col items-start justify-end rounded-2xl bg-gradient-to-br from-violet/15 to-cyan/10 p-6"
              >
                <span className="gradient-text text-4xl font-medium tabular-nums">{openSource.summary.prs}</span>
                <span className="mt-1 text-lg font-medium">See all merged pull requests</span>
                <span className="text-sm text-quiet">on GitHub</span>
              </a>
            </li>
          </ul>
        </section>

        {/* Background + Toolkit */}
        <section id="journey" className="grid scroll-mt-28 gap-16 pb-24 lg:grid-cols-2 lg:gap-12">
          <div>
            <SectionHeading title="Experience & education" />
            <ol className="relative space-y-8 border-l border-edge pl-8">
              {journey.map((m) => (
                <li key={m.title + m.period} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[37px] top-1.5 h-[9px] w-[9px] rounded-full bg-cyan shadow-[0_0_14px_3px_rgba(34,211,238,0.55)]"
                  />
                  <p className="text-sm text-cyan">{m.period}</p>
                  <h3 className="mt-1 text-xl font-medium">{m.title}</h3>
                  <p className="text-sm text-quiet">{m.source}</p>
                  <p className="mt-3 leading-relaxed text-quiet">{m.summary}</p>
                  {m.link && (
                    <a href={m.link} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-violet hover:underline">
                      View certificate
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div>
            <SectionHeading title="Toolkit" />
            <div className="glass rounded-2xl p-2">
              <dl>
                {skills.map((s) => (
                  <div key={s.group} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-edge px-4 py-4 last:border-0">
                    <dt className="text-sm text-quiet">{s.group}</dt>
                    <dd className="flex flex-wrap gap-2">
                      {s.items.map((t) => (
                        <span key={t} className="rounded-full border border-edge px-3 py-0.5 text-sm">
                          {t}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-28 pb-20">
          <div className="glass glow-border relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-20">
            <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/25 blur-3xl" />
            <div className="relative">
              <h2 className="gradient-text mx-auto max-w-xl pb-1 text-4xl font-medium tracking-tight sm:text-5xl">
                Let&apos;s work together
              </h2>
              <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-quiet">
                I&apos;m open to entry-level developer roles, internships and freelance projects. If you have
                an opportunity in mind or would like to connect, I&apos;d be glad to hear from you.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href={`mailto:${site.email}`} className="btn-primary rounded-full px-6 py-3 text-sm font-semibold">
                  Send me an email
                </a>
                <CopyEmail email={site.email} />
              </div>
              <p className="mt-6 text-sm text-quiet">{site.email}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 border-t border-edge px-5 py-8 text-sm text-quiet sm:px-8">
        <span>
          © {year} {site.name}
        </span>
        <span>{site.location}</span>
      </footer>
    </>
  );
}

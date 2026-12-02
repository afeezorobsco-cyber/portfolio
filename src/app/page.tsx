import { journey, projects, services, site, skills } from "@/content/site";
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

/* A profile written as code, built from the real content. */
function CodeCard() {
  const variable = site.name.split(" ").at(-1)!.toLowerCase();
  const stack = projects[0]?.stack.slice(0, 3) ?? [];
  const learning = journey[0]?.source;
  const str = (v: string) => <span className="text-cyan">&quot;{v}&quot;</span>;
  const key = (k: string) => <span className="text-violet">{k}</span>;

  return (
    <div className="glow-border rounded-2xl border border-edge bg-[#0b0d18]/90 text-[13px] leading-7 shadow-2xl shadow-black/60 backdrop-blur-xl sm:text-sm">
      <div className="flex items-center gap-2 border-b border-edge px-5 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 text-xs text-quiet">profile.ts</span>
      </div>
      <pre className="overflow-x-auto px-5 py-5 font-mono">
        <code>
          <span className="text-quiet">const</span> {variable} = {"{"}
          {"\n  "}
          {key("role")}: {str(site.role.replace(/^Aspiring /, ""))},{"\n  "}
          {key("location")}: {str(site.location)},{"\n"}
          {learning && (
            <>
              {"  "}
              {key("learning")}: {str(learning)},{"\n"}
            </>
          )}
          {"  "}
          {key("stack")}: [{stack.map((s, i) => (
            <span key={s}>
              {str(s)}
              {i < stack.length - 1 ? ", " : ""}
            </span>
          ))}],{"\n  "}
          {key("openToWork")}: <span className="text-white">{String(site.available)}</span>,{"\n"}
          {"}"};
        </code>
      </pre>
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
            <a href="#journey" className="hidden rounded-full px-3 py-1.5 hover:text-ink sm:block">Journey</a>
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
            </div>
          </div>
          <div className="rise rise-4 lg:col-span-5">
            <CodeCard />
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
            lead="I work across the whole stack, from the screen people use to the data behind it."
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
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-3xl font-medium tracking-tight sm:text-4xl">{p.title}</h3>
                    <span className="rounded-full border border-edge px-3 py-1 text-xs text-quiet">{p.year}</span>
                  </div>
                  <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-quiet">{p.description}</p>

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
                  <p className="sr-only">Built with {listToSentence(p.stack)}.</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Journey + Toolkit */}
        <section id="journey" className="grid scroll-mt-28 gap-16 pb-24 lg:grid-cols-2 lg:gap-12">
          <div>
            <SectionHeading title="Learning journey" />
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
                Let&apos;s build something together
              </h2>
              <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-quiet">
                I&apos;m looking for opportunities to learn and contribute on a real team. Email is the
                quickest way to reach me.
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

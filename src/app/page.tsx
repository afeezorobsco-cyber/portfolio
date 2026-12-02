import { journey, projects, site, skills } from "@/content/site";

function Row({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="grid scroll-mt-6 gap-6 border-t border-ink py-14 md:grid-cols-12 md:gap-8 md:py-20"
    >
      <h2 className="text-base font-semibold md:col-span-3">{title}</h2>
      <div className="md:col-span-9">{children}</div>
    </section>
  );
}

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="underline decoration-rule decoration-2 underline-offset-[5px] hover:text-cobalt hover:decoration-cobalt"
    >
      {children}
    </a>
  );
}

function listToSentence(items: string[]) {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export default function Home() {
  const year = new Date().getFullYear();
  const [first, ...rest] = site.name.split(" ");
  const github = site.socials.find((s) => s.label === "GitHub");

  return (
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <header className="flex items-center justify-between py-6 text-sm">
        <a href="#top" className="font-semibold">
          {site.name}
        </a>
        <nav aria-label="Sections" className="flex gap-5 text-quiet sm:gap-7">
          <a href="#work" className="hover:text-ink">Work</a>
          <a href="#journey" className="hover:text-ink">Journey</a>
          <a href="#contact" className="hover:text-ink">Contact</a>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="pb-16 pt-14 sm:pt-24 md:pb-24">
          <h1 className="display text-[clamp(2.4rem,10.2vw,8.25rem)]">
            <span className="reveal block">{first}</span>
            <span className="reveal reveal-2 block">{rest.join(" ")}</span>
          </h1>
          <div aria-hidden className="reveal-bar mt-8 h-1.5 w-24 bg-cobalt" />

          <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-7">
              <p className="text-2xl font-medium leading-snug sm:text-[1.75rem]">
                {site.role}, based in {site.location}.
              </p>
              <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-quiet">
                {site.intro}
              </p>
            </div>
            <ul className="space-y-2 text-[15px] md:col-span-4 md:col-start-9 md:pt-2">
              {site.available && (
                <li className="flex items-center gap-2.5">
                  <span aria-hidden className="h-2 w-2 bg-cobalt" />
                  Open to new opportunities
                </li>
              )}
              <li>
                <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>
              </li>
              {site.socials.map((s) => (
                <li key={s.label}>
                  <TextLink href={s.href}>{s.label}</TextLink>
                </li>
              ))}
              {site.resumeUrl && (
                <li>
                  <TextLink href={site.resumeUrl}>Résumé</TextLink>
                </li>
              )}
            </ul>
          </div>
        </section>

        {/* Work */}
        <Row id="work" title="Work">
          <div className="space-y-20">
            {projects.map((p) => (
              <article key={p.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-4xl font-bold tracking-tight [font-stretch:112%] sm:text-5xl">
                    {p.title}
                  </h3>
                  <span className="text-sm tabular-nums text-quiet">{p.year}</span>
                </div>
                <p className="mt-5 max-w-[62ch] text-lg leading-relaxed">{p.description}</p>

                {p.flow && (
                  <ol
                    aria-label={`How ${p.title} works`}
                    className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0"
                  >
                    {p.flow.map((f, i) => (
                      <li
                        key={f.step}
                        className={`border-t-2 pt-4 lg:pr-6 ${i === 0 ? "border-cobalt" : "border-ink"}`}
                      >
                        <span className="text-sm font-semibold tabular-nums text-cobalt">
                          {i + 1}
                        </span>
                        <p className="mt-1 text-lg font-semibold">{f.step}</p>
                        <p className="mt-1 text-[15px] leading-snug text-quiet">{f.detail}</p>
                      </li>
                    ))}
                  </ol>
                )}

                <p className="mt-8 text-[15px] text-quiet">
                  Built with {listToSentence(p.stack)}.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-ink px-5 py-3 text-sm font-semibold text-paper hover:bg-cobalt hover:text-white"
                    >
                      Visit live site
                    </a>
                  )}
                  {p.source && (
                    <a
                      href={p.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-2 border-ink px-5 py-[10px] text-sm font-semibold hover:border-cobalt hover:text-cobalt"
                    >
                      View code
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Row>

        {/* Learning journey */}
        <Row id="journey" title="Learning journey">
          <ol>
            {journey.map((m) => (
              <li
                key={m.title + m.period}
                className="grid gap-1 border-b border-rule py-6 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-9 sm:gap-8"
              >
                <span className="text-[15px] text-quiet sm:col-span-2">{m.period}</span>
                <div className="sm:col-span-7">
                  <h3 className="text-lg font-semibold">{m.title}</h3>
                  <p className="text-[15px] text-quiet">{m.source}</p>
                  <p className="mt-3 max-w-[60ch] leading-relaxed">{m.summary}</p>
                  {m.link && (
                    <p className="mt-2 text-[15px]">
                      <TextLink href={m.link}>View certificate</TextLink>
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Row>

        {/* Toolkit */}
        <Row title="Toolkit">
          <dl>
            {skills.map((s) => (
              <div
                key={s.group}
                className="grid gap-1 border-b border-rule py-4 first:pt-0 last:border-0 sm:grid-cols-9 sm:gap-8"
              >
                <dt className="text-[15px] text-quiet sm:col-span-2">{s.group}</dt>
                <dd className="text-lg sm:col-span-7">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Row>

        {/* Contact */}
        <Row id="contact" title="Contact">
          <p className="max-w-[40ch] text-lg leading-relaxed text-quiet">
            I&apos;m looking for opportunities to learn and contribute on a real team. The
            quickest way to reach me is email.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-6 inline-block break-all text-[clamp(1.5rem,4.6vw,3.25rem)] font-bold leading-tight tracking-tight [font-stretch:112%] hover:text-cobalt"
          >
            {site.email}
          </a>
          {github && (
            <p className="mt-6 text-[15px]">
              Or see what I&apos;m building on <TextLink href={github.href}>GitHub</TextLink>.
            </p>
          )}
        </Row>
      </main>

      <footer className="flex flex-wrap justify-between gap-2 border-t border-rule py-6 text-sm text-quiet">
        <span>
          © {year} {site.name}
        </span>
        <span>{site.location}</span>
      </footer>
    </div>
  );
}

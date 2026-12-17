import { Award, GraduationCap, Languages, Users } from "lucide-react";
import { certifications, education, languages, leadership } from "@/data/site";
import { AuditNote } from "./audit";
import { Section, SectionHeading } from "./section";
import { Reveal } from "./ui/reveal";

export function Journey() {
  return (
    <Section id="journey">
      <SectionHeading
        index="04"
        eyebrow="Journey"
        title="The route so far."
        description="Diploma to B.Tech, certifications alongside — and a habit of learning by building."
      />

      <AuditNote id="04" className="mb-8">
        Education and certification details match my resume exactly. Nothing
        inflated, nothing hidden.
      </AuditNote>

      <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <h3 className="mb-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            <GraduationCap className="size-4 text-accent" aria-hidden="true" />
            Education
          </h3>
          <ol className="relative ml-1.5 space-y-9 border-l border-border pl-8">
            {education.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <li className="relative">
                  <span
                    className="absolute -left-[38.5px] top-1.5 flex size-3.5 items-center justify-center rounded-full border-2 border-accent bg-bg"
                    aria-hidden="true"
                  />
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    {item.period}
                  </p>
                  <h4 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-fg">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm text-muted">{item.org}</p>
                  <p className="mt-2.5 inline-flex rounded-md border border-accent/30 bg-accent-soft px-2.5 py-1 font-mono text-[11px] text-accent">
                    {item.score}
                  </p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="mb-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              <Award className="size-4 text-accent" aria-hidden="true" />
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <Reveal key={cert.name} delay={index * 0.06}>
                  <article className="card-surface flex gap-4 rounded-2xl p-5">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-panel-2/70 text-accent">
                      <Award className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="font-display text-base font-semibold text-fg">
                        {cert.name}
                      </h4>
                      <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">
                        {cert.issuer} · {cert.period}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {cert.note}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.12}>
            <div className="rounded-2xl border border-border bg-panel/60 px-5 py-4">
              <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                <Languages className="size-4 text-accent" aria-hidden="true" />
                Languages
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {languages.map((language) => (
                  <li
                    key={language}
                    className="rounded-md border border-border bg-panel-2/60 px-2 py-1 font-mono text-[11px] text-fg/80"
                  >
                    {language}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal className="mt-14">
        <aside className="card-surface relative overflow-hidden rounded-3xl p-6 md:p-8">
          <div
            className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-accent/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-fg">
                <Users className="size-4.5 text-accent" aria-hidden="true" />
                Beyond the code
              </h3>
              <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
                Leadership & activities
              </p>
              <p className="mt-4 max-w-sm font-mono text-[11px] leading-relaxed text-muted">
                Coordinating national-level events taught me the same thing as
                shipping software: clear ownership and good checklists beat
                heroics.
              </p>
            </div>

            <ul className="grid gap-5 sm:grid-cols-2">
              {leadership.map((item) => (
                <li key={`${item.role}-${item.org}`} className="flex gap-3">
                  <span
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-medium text-fg">{item.role}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted">
                      {item.org}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </Reveal>
    </Section>
  );
}

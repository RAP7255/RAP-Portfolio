import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experience } from "@/data/site";
import { AuditNote } from "./audit";
import { Section, SectionHeading } from "./section";
import { Reveal } from "./ui/reveal";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading
        index="02"
        eyebrow="Experience"
        title="Forward-deployed, end to end."
        description="One role, full exposure: shipping features, testing what breaks, and keeping a live product moving."
      />

      <AuditNote id="02" className="mb-8">
        No client data here. Ufeus and Zuluprops are described at capability
        level only — nothing confidential is reproduced on this page.
      </AuditNote>

      <div className="space-y-6">
        {experience.map((job) => (
            <Reveal key={job.company}>
              <article className="card-surface relative overflow-hidden rounded-3xl p-6 md:p-8">
                <div
                  className="pointer-events-none absolute -left-20 -top-20 size-56 rounded-full bg-accent/10 blur-3xl"
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                      <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                      {job.mark} {"//"} Deployed
                    </p>
                    <span className="rounded-full border border-accent/35 bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] text-accent">
                      Internship
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-fg md:text-[1.7rem]">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-base font-medium text-fg/90">
                    {job.company}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11.5px] text-muted">
                    <li className="inline-flex items-center gap-1.5">
                      <Calendar className="size-3.5 text-accent" aria-hidden="true" />
                      {job.period}
                    </li>
                    <li className="inline-flex items-center gap-1.5">
                      <MapPin className="size-3.5 text-accent" aria-hidden="true" />
                      {job.mode}
                    </li>
                    <li className="inline-flex items-center gap-1.5">
                      <Briefcase className="size-3.5 text-accent" aria-hidden="true" />
                      <a
                        href={job.productHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-border-strong underline-offset-2 transition hover:text-accent hover:decoration-accent/60"
                      >
                        {job.product}
                      </a>
                    </li>
                  </ul>

                  <p className="mt-2 font-mono text-[11px] leading-relaxed text-muted">
                    {job.productNote}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-border pt-6">
                    {job.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-3 text-sm leading-relaxed text-muted md:text-[15px]"
                      >
                        <span className="mt-[0.55rem] size-1.5 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Stack and practices">
                    {job.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-border bg-panel-2/60 px-2 py-1 font-mono text-[11px] text-fg/80"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
        ))}
      </div>
    </Section>
  );
}

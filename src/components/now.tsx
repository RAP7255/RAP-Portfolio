import {
  ArrowUpRight,
  Blocks,
  Construction,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { now } from "@/data/site";
import { AuditNote } from "./audit";
import { Section, SectionHeading } from "./section";
import { GithubIcon } from "./ui/brand-icons";
import { Reveal } from "./ui/reveal";

export function Now() {
  return (
    <Section id="now">
      <SectionHeading
        index="04"
        eyebrow="Now"
        title="Currently building & upgrading."
        description={now.intro}
      />

      <AuditNote id="04" className="mb-8">
        Real project status, not inflated metrics. Clarity is live; the new
        project is genuinely in progress and will be shown when it&apos;s ready.
      </AuditNote>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <Reveal>
            <article className="card-surface relative overflow-hidden rounded-3xl p-6 md:p-8">
              <div
                className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-accent/10 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    <Blocks className="size-3.5" aria-hidden="true" />
                    Building
                  </p>
                  <span className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] text-accent">
                    <span className="relative flex size-1.5" aria-hidden="true">
                      <span className="absolute inline-flex size-full animate-ping-soft rounded-full bg-accent" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
                    </span>
                    {now.building[0].status}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-fg">
                  {now.building[0].name}
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted md:text-[15px]">
                  {now.building[0].text}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={now.building[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-accent-contrast transition hover:bg-accent-strong active:scale-[0.98]"
                  >
                    Live demo
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                  <a
                    href={now.building[0].repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-border-strong bg-panel/60 px-4 text-sm font-medium text-fg transition hover:border-accent/50 hover:bg-panel active:scale-[0.98]"
                  >
                    <GithubIcon className="size-4" />
                    Source
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="relative overflow-hidden rounded-3xl border border-dashed border-border-strong bg-panel/40 p-6 md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-amber">
                  <Construction className="size-3.5" aria-hidden="true" />
                  On the workbench
                </p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/35 bg-amber-soft px-2.5 py-0.5 font-mono text-[10px] text-amber">
                  <Sparkles className="size-3" aria-hidden="true" />
                  {now.building[1].status}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-fg">
                {now.building[1].name}
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted md:text-[15px]">
                {now.building[1].text}
              </p>

              <p className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] text-muted">
                <span className="text-accent" aria-hidden="true">
                  $
                </span>
                shipping soon
                <span className="inline-block h-3.5 w-1.5 animate-blink bg-accent" aria-hidden="true" />
              </p>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <aside className="card-surface flex h-full flex-col rounded-3xl p-6 md:p-8">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-fg">
              <TrendingUp className="size-4.5 text-accent" aria-hidden="true" />
              Currently upgrading
            </h3>
            <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
              Full-stack, end to end
            </p>

            <ul className="mt-6 space-y-5">
              {now.upgrading.map((item, index) => (
                <li key={item.title} className="flex gap-3">
                  <span className="mt-0.5 font-mono text-[10px] tracking-[0.16em] text-accent">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-fg">{item.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="mt-auto inline-flex items-center gap-1.5 border-t border-border pt-5 font-mono text-[11px] text-muted transition hover:text-accent"
            >
              Open to full-stack roles · 2026
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </aside>
        </Reveal>
      </div>
    </Section>
  );
}

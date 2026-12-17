"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Blocks,
  CheckCircle2,
  Code2,
  Construction,
  ExternalLink,
  Hotel,
  LockKeyhole,
  RadioTower,
  Sparkles,
  TrendingUp,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { clarity, now, projects, type Project } from "@/data/site";
import { cn } from "@/lib/utils";
import { AuditNote } from "./audit";
import { Section, SectionHeading } from "./section";
import { GithubIcon } from "./ui/brand-icons";
import { Reveal } from "./ui/reveal";

const projectIcons: Record<Project["icon"], LucideIcon> = {
  radio: RadioTower,
  wallet: Wallet,
  hotel: Hotel,
  lock: LockKeyhole,
};

const crmNav = ["Leads", "Pipeline", "Contacts", "Activities", "Chat", "Reports"];

const crmKpis = [
  { label: "Open leads", value: "24" },
  { label: "Hot leads", value: "6" },
  { label: "Follow-ups", value: "5" },
];

const crmColumns = [
  {
    name: "New",
    cards: [
      { name: "Meridian Corp", score: "Warm · 64", tone: "border-amber/30 bg-amber-soft text-amber" },
    ],
  },
  {
    name: "Qualified",
    cards: [
      { name: "Bluewave Ltd", score: "Hot · 82", tone: "border-accent/30 bg-accent-soft text-accent" },
    ],
  },
  {
    name: "Won",
    cards: [
      { name: "Northstar Co", score: "Cold · 31", tone: "border-border bg-panel-2 text-muted" },
    ],
  },
];

function CrmMockup() {
  return (
    <div className="relative">
      <div
        className="absolute -inset-4 -z-10 rounded-[1.75rem] bg-accent/10 blur-2xl"
        aria-hidden="true"
      />
      <div className="overflow-hidden rounded-xl border border-border-strong bg-bg-elevated shadow-2xl">
        <div className="flex items-center gap-3 border-b border-border bg-panel px-3 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-border-strong" />
            <span className="size-2 rounded-full bg-border-strong" />
            <span className="size-2 rounded-full bg-accent/60" />
          </div>
          <div className="mx-auto flex min-w-0 items-center gap-1.5 rounded-md border border-border bg-bg px-2.5 py-1 font-mono text-[9.5px] text-muted">
            <LockKeyhole className="size-2.5 shrink-0 text-accent" aria-hidden="true" />
            <span className="truncate">claritycrmai.vercel.app</span>
          </div>
          <span className="hidden shrink-0 rounded border border-border bg-panel-2 px-1.5 py-0.5 font-mono text-[8.5px] text-muted sm:block">
            HTTPS
          </span>
        </div>

        <div className="flex h-[300px] text-[10px] sm:h-[332px]" aria-hidden="true">
          <div className="hidden w-[108px] shrink-0 flex-col gap-0.5 border-r border-border bg-panel/70 p-2.5 sm:flex">
            <div className="mb-2 flex items-center gap-1.5 px-1">
              <span className="inline-flex size-4 items-center justify-center rounded bg-accent font-mono text-[8px] font-bold text-accent-contrast">
                C
              </span>
              <span className="font-display text-[11px] font-semibold text-fg">
                Clarity
              </span>
            </div>
            {crmNav.map((item, index) => (
              <span
                key={item}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[9.5px]",
                  index === 0
                    ? "bg-accent-soft font-medium text-accent"
                    : "text-muted",
                )}
              >
                <span
                  className={cn(
                    "size-1 rounded-full",
                    index === 0 ? "bg-accent" : "bg-border-strong",
                  )}
                />
                {item}
              </span>
            ))}
            <div className="mt-auto flex items-center gap-1.5 rounded-lg border border-border bg-bg p-1.5">
              <span className="inline-flex size-5 items-center justify-center rounded-full bg-accent-soft font-mono text-[8px] font-semibold text-accent">
                SA
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[8.5px] font-medium text-fg">
                  Sales Agent
                </span>
                <span className="block truncate font-mono text-[7.5px] text-muted">
                  own data only
                </span>
              </span>
            </div>
          </div>

          <div className="min-w-0 flex-1 bg-bg p-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-display text-[11.5px] font-semibold text-fg">
                  Leads workspace
                </p>
                <p className="font-mono text-[8px] text-muted">
                  Today&apos;s queue · 5 follow-ups
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-accent/30 bg-accent-soft px-2 py-0.5 font-mono text-[8px] text-accent">
                <Sparkles className="size-2.5" />
                Rules-first AI
              </span>
            </div>

            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              {crmKpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-lg border border-border bg-panel px-2 py-1.5"
                >
                  <p className="font-mono text-[7.5px] uppercase tracking-wide text-muted">
                    {kpi.label}
                  </p>
                  <p className="font-display text-[15px] font-semibold leading-tight text-fg">
                    {kpi.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              {crmColumns.map((column) => (
                <div key={column.name} className="min-w-0">
                  <p className="mb-1 flex items-center justify-between px-0.5 font-mono text-[7.5px] uppercase tracking-wide text-muted">
                    {column.name}
                    <span>{column.cards.length}</span>
                  </p>
                  <div className="space-y-1.5">
                    {column.cards.map((card) => (
                      <div
                        key={card.name}
                        className="rounded-lg border border-border bg-panel p-1.5 shadow-sm"
                      >
                        <p className="truncate text-[8.5px] font-medium text-fg">
                          {card.name}
                        </p>
                        <span
                          className={cn(
                            "mt-1 inline-block rounded border px-1 py-0.5 font-mono text-[7px]",
                            card.tone,
                          )}
                        >
                          {card.score}
                        </span>
                      </div>
                    ))}
                    <div className="h-5 rounded-lg border border-dashed border-border" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-3 right-4 inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-panel px-3 py-1.5 font-mono text-[10px] text-fg shadow-lg">
        <LockKeyhole className="size-3.5 text-accent" aria-hidden="true" />
        RBAC scoped · audit logged
      </div>
      <span className="sr-only">
        Illustrative mock-up of the Clarity AI CRM leads workspace.
      </span>
    </div>
  );
}

function NewProjectCard() {
  return (
    <Reveal>
      <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-dashed border-border-strong bg-panel/40 p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-amber">
            <Construction className="size-3.5" aria-hidden="true" />
            On the workbench
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/35 bg-amber-soft px-2.5 py-0.5 font-mono text-[10px] text-amber">
            <span className="relative flex size-1.5" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping-soft rounded-full bg-amber" />
              <span className="relative inline-flex size-1.5 rounded-full bg-amber" />
            </span>
            {now.project.status}
          </span>
        </div>

        <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-fg md:text-[1.7rem]">
          {now.project.name}
        </h3>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted md:text-[15px]">
          {now.project.text}
        </p>

        <p className="mt-auto inline-flex items-center gap-2 pt-6 font-mono text-[11px] text-muted">
          <span className="text-accent" aria-hidden="true">
            $
          </span>
          npm run build
          <span className="inline-block h-3.5 w-1.5 animate-blink bg-accent" aria-hidden="true" />
        </p>
      </article>
    </Reveal>
  );
}

function UpgradingPanel() {
  return (
    <Reveal delay={0.08}>
      <aside className="card-surface flex h-full flex-col rounded-3xl p-6 md:p-8">
        <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-fg">
          <TrendingUp className="size-4.5 text-accent" aria-hidden="true" />
          Currently upgrading
        </h3>
        <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
          Backend · APIs · security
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
          Open to software engineering roles · 2026
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </aside>
    </Reveal>
  );
}

function FeaturedClarity() {
  const [tab, setTab] = useState<"build" | "systems">("build");
  const tabs = [
    { id: "build" as const, label: "Build", icon: Blocks },
    { id: "systems" as const, label: "Under the hood", icon: Code2 },
  ];
  const points = tab === "build" ? clarity.buildPoints : clarity.systemPoints;

  return (
    <article className="card-surface relative overflow-hidden rounded-3xl p-6 md:p-8 lg:p-10">
      <div
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="order-2 lg:order-1">
          <CrmMockup />
        </div>

        <div className="order-1 lg:order-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {clarity.kicker}
          </p>
          <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-fg md:text-4xl">
            {clarity.name}
          </h3>
          <p className="mt-2 text-sm font-medium text-fg/90 md:text-base">
            {clarity.tagline}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted md:text-[15px]">
            {clarity.summary}
          </p>

          <div
            className="mt-6 inline-flex rounded-xl border border-border bg-panel-2/50 p-1"
            role="tablist"
            aria-label="Clarity project details"
          >
            {tabs.map((item) => {
              const Icon = item.icon;
              const isActive = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[11px] transition",
                    isActive
                      ? "bg-panel text-fg shadow-sm"
                      : "text-muted hover:text-fg",
                  )}
                >
                  <Icon
                    className={cn("size-3.5", isActive && "text-accent")}
                    aria-hidden="true"
                  />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-4 min-h-[8.5rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul
                key={tab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="space-y-2.5"
              >
                {points.map((point) => (
                  <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>

          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
            {clarity.stack.map((item) => (
              <li
                key={item}
                className="rounded-md border border-border bg-panel-2/60 px-2 py-1 font-mono text-[11px] text-fg/80"
              >
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={clarity.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-accent-contrast transition hover:bg-accent-strong active:scale-[0.98]"
            >
              Live demo
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={clarity.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-border-strong bg-panel/60 px-4 text-sm font-medium text-fg transition hover:border-accent/50 hover:bg-panel active:scale-[0.98]"
            >
              <GithubIcon className="size-4" />
              Source code
            </a>
            <span className="font-mono text-[10.5px] text-muted">
              {clarity.note}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [showLens, setShowLens] = useState(false);
  const Icon = projectIcons[project.icon];

  return (
    <article className="card-surface group flex h-full flex-col rounded-2xl p-6 transition-colors hover:border-accent/40">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-panel-2/70 text-accent">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span className="pt-1 font-mono text-[11px] text-muted">
          {project.period}
        </span>
      </div>

      <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-fg md:text-xl">
        {project.name}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
        {project.summary}
      </p>

      <button
        type="button"
        onClick={() => setShowLens((value) => !value)}
        aria-expanded={showLens}
        className={cn(
          "mt-4 inline-flex w-fit items-center gap-1.5 font-mono text-[11px] transition",
          showLens ? "text-accent" : "text-muted hover:text-accent",
        )}
      >
        <Code2 className="size-3.5" aria-hidden="true" />
        {showLens ? "Hide engineering notes" : "View engineering notes"}
      </button>

      <AnimatePresence initial={false}>
        {showLens && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="mt-3 rounded-xl border border-dashed border-accent/50 bg-accent-soft px-3.5 py-3 font-mono text-[11px] leading-relaxed text-fg/85">
              <span className="mr-2 font-semibold text-accent">
                LENS {"//"}
              </span>
              {project.lens}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-5 flex items-end justify-between gap-3 border-t border-border pt-4">
        <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.stack.map((item) => (
            <li
              key={item}
              className="rounded-md border border-border bg-panel-2/60 px-2 py-1 font-mono text-[10.5px] text-fg/80"
            >
              {item}
            </li>
          ))}
        </ul>
        {project.link && (
          <a
            href={project.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-muted transition hover:text-accent"
          >
            {project.link.label}
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

export function Work() {
  return (
    <Section id="work">
      <SectionHeading
        index="03"
        eyebrow="Work & Now"
        title="Selected work — and what's next."
        description="A live CRM, a mesh alert system, a resort site used in production, and a new build in progress. Open the notes on any card to see how I approached the hard parts."
      />

      <AuditNote id="03" className="mb-8">
        Links go to public repositories and live sites. Clarity was built
        individually; NOVA and Fantasy Beach Resort were college projects. The
        new project is genuinely in progress.
      </AuditNote>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <NewProjectCard />
        <UpgradingPanel />
      </div>

      <div className="mt-6">
        <FeaturedClarity />
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}

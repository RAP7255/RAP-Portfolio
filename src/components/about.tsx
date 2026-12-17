import Image from "next/image";
import { Briefcase, Clock, Hammer, Mail, MapPin } from "lucide-react";
import { profile, stackGroups } from "@/data/site";
import { AuditNote } from "./audit";
import { Section, SectionHeading } from "./section";
import { Reveal } from "./ui/reveal";

const facts = [
  { icon: MapPin, label: "Location", value: "Kolhapur, Maharashtra" },
  { icon: Mail, label: "Email", value: profile.email },
  { icon: Hammer, label: "Now", value: "Building and upgrading" },
  {
    icon: Briefcase,
    label: "Status",
    value: "Open to work",
  },
];

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        index="01"
        eyebrow="About"
        title="I like building things that work."
      />

      <AuditNote id="01" className="mb-8">
        Static-first and content-driven: every word lives in typed source files
        (src/data/site.ts). No CMS, no database, no cookies.
      </AuditNote>

      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <Reveal className="relative mx-auto w-full max-w-sm lg:mx-0">
          <div className="relative">
            <div
              className="absolute -inset-3 -z-10 rounded-[1.75rem] border border-dashed border-accent/35"
              aria-hidden="true"
            />
            <div className="card-surface overflow-hidden rounded-3xl p-2">
              <Image
                src="/rajvardhan.jpg"
                alt="Portrait of Rajvardhan Pilankar"
                width={900}
                height={1167}
                priority
                sizes="(max-width: 1024px) 384px, 360px"
                className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-4 left-5 inline-flex items-center gap-2 rounded-full border border-border-strong bg-panel px-3.5 py-1.5 font-mono text-[10.5px] text-muted shadow-lg">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              Kolhapur, IN · UTC+5:30
            </div>
          </div>

          <div className="mt-10 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted lg:flex">
            <Clock className="size-3" aria-hidden="true" />
            Building reliable things, carefully.
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-base leading-relaxed text-fg/90 md:text-lg">
              I&apos;m a software engineer who enjoys working across the stack,
              understanding problems, and turning ideas into functional
              products.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
              I&apos;ve had hands-on experience building and improving real-world
              software, working with frontend, backend, APIs, and testing. At
              Ufeus, I worked as a{" "}
              <span className="font-medium text-fg">Forward Deployed Engineer</span>,
              contributing to a live product and getting involved in everything
              from development to debugging and testing.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
              I&apos;m currently building and upgrading my skills, and I&apos;m
              open to opportunities where I can contribute, learn, and ship
              software that&apos;s reliable, practical, and useful.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
              {facts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className="flex items-start gap-3 bg-panel px-4 py-3.5"
                  >
                    <Icon
                      className="mt-0.5 size-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                        {fact.label}
                      </p>
                      <p className="mt-0.5 truncate text-sm text-fg/90">
                        {fact.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-10">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                Toolbox
              </h3>
              <div className="mt-4 grid gap-5 sm:grid-cols-2">
                {stackGroups.map((group) => (
                  <div key={group.label}>
                    <p className="mb-2 font-mono text-[11px] font-medium text-accent">
                      {group.label}
                    </p>
                    <ul className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-md border border-border bg-panel-2/60 px-2 py-1 font-mono text-[11px] text-fg/80"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

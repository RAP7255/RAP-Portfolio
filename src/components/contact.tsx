import {
  ArrowUpRight,
  Download,
  Languages,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { profile } from "@/data/site";
import { AuditNote } from "./audit";
import { Section } from "./section";
import { GithubIcon, LinkedinIcon } from "./ui/brand-icons";
import { CopyEmail } from "./ui/copy-email";
import { Reveal } from "./ui/reveal";

export function Contact() {
  return (
    <Section id="contact" className="pb-20 md:pb-24">
      <Reveal>
        <div className="card-surface relative overflow-hidden rounded-[2rem] px-6 py-14 text-center md:px-12 md:py-20">
          <div
            className="pointer-events-none absolute inset-0 bg-hero-glow"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
            aria-hidden="true"
          />

          <div className="relative">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              06 <span className="text-muted">{"//"}</span> Contact
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-fg md:text-6xl">
              Let&apos;s build something that{" "}
              <span className="text-accent">holds up.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              I&apos;m open to full-stack, forward-deployed and product-focused
              engineering roles. The fastest way to reach me is email — or copy
              it below.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <CopyEmail email={profile.email} />
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border-strong bg-panel/60 px-5 text-sm font-medium text-fg transition hover:border-accent/50 hover:bg-panel active:scale-[0.98]"
              >
                Email me
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border-strong bg-panel/60 px-5 text-sm font-medium text-fg transition hover:border-accent/50 hover:bg-panel active:scale-[0.98]"
              >
                <Download className="size-4" aria-hidden="true" />
                Résumé
              </a>
            </div>

            <p className="mt-6 font-mono text-xs text-muted">
              {profile.email}
            </p>

            <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-mono text-[11px] text-muted">
              <li className="inline-flex items-center gap-1.5">
                <MapPin className="size-3.5 text-accent" aria-hidden="true" />
                Kolhapur, Maharashtra
              </li>
              <li>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-1.5 transition hover:text-fg"
                >
                  <Phone className="size-3.5 text-accent" aria-hidden="true" />
                  {profile.phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Languages className="size-3.5 text-accent" aria-hidden="true" />
                English · Hindi · Marathi
              </li>
            </ul>

            <div className="mt-8 flex items-center justify-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-panel/60 text-muted transition hover:border-accent/50 hover:text-accent"
              >
                <GithubIcon className="size-[17px]" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-panel/60 text-muted transition hover:border-accent/50 hover:text-accent"
              >
                <LinkedinIcon className="size-[17px]" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-panel/60 text-muted transition hover:border-accent/50 hover:text-accent"
              >
                <Mail className="size-[18px]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      <AuditNote id="06" className="mt-6">
        No form backend and no stored messages — Copy email writes to your
        clipboard locally, Email me opens your mail client. Zero cookies are set
        by this site.
      </AuditNote>
    </Section>
  );
}

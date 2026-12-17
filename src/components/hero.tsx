import { ArrowDown, Download, Mail, ShieldCheck } from "lucide-react";
import { profile } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./ui/brand-icons";
import { CipherText } from "./ui/cipher-text";
import { MeshCanvas } from "./ui/mesh-canvas";
import { Reveal } from "./ui/reveal";
import { RoleRotator } from "./ui/role-rotator";

const terminalLines: { cmd: string; out: string[] }[] = [
  { cmd: "whoami", out: ["Rajvardhan Pilankar — Forward Deployed Engineer · B.Tech 2026"] },
  {
    cmd: "experience",
    out: ["Forward Deployed Engineer @ Ufeus · Apr – Sep 2026"],
  },
  {
    cmd: "status",
    out: [
      "building and upgrading · open to work",
      "looking for opportunities to contribute",
    ],
  },
  {
    cmd: "ls stack/",
    out: ["React.js · Next.js · TypeScript · FastAPI · Python · PostgreSQL"],
  },
  {
    cmd: "cat now.txt",
    out: ["building a new project · Upgrading skills · Learning by building"],
  },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28 md:pb-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-hero-glow" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-50 [mask-image:linear-gradient(to_bottom,black_40%,transparent_95%)]"
        aria-hidden="true"
      />
      <MeshCanvas className="absolute inset-0 size-full opacity-75" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-panel/70 px-3.5 py-1.5 font-mono text-[11px] text-muted backdrop-blur">
              <span className="relative flex size-1.5" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping-soft rounded-full bg-accent" />
                <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
              </span>
              {profile.availability}
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="mt-6 font-display text-[clamp(2.9rem,7.4vw,5.5rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-fg">
              <span className="block">{profile.firstName}</span>
              <span className="block">
                <CipherText text={profile.lastName} />
                <span className="text-accent">.</span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-6 flex flex-wrap items-center gap-x-2 font-mono text-sm text-fg/85 md:text-base">
              <span className="text-accent" aria-hidden="true">
                &gt;
              </span>
              <RoleRotator roles={profile.roles} />
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              {profile.intro}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-contrast shadow-[0_10px_30px_-12px_var(--accent)] transition hover:bg-accent-strong active:scale-[0.98]"
              >
                View selected work
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
              <a
                href={profile.resume}
                download
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border-strong bg-panel/60 px-5 text-sm font-medium text-fg backdrop-blur transition hover:border-accent/50 hover:bg-panel active:scale-[0.98]"
              >
                Download resume
                <Download className="size-4" aria-hidden="true" />
              </a>

              <div className="ml-1 flex items-center gap-1">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex size-10 items-center justify-center rounded-xl text-muted transition hover:bg-panel-2/70 hover:text-fg"
                >
                  <GithubIcon className="size-[17px]" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex size-10 items-center justify-center rounded-xl text-muted transition hover:bg-panel-2/70 hover:text-fg"
                >
                  <LinkedinIcon className="size-[17px]" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  className="inline-flex size-10 items-center justify-center rounded-xl text-muted transition hover:bg-panel-2/70 hover:text-fg"
                >
                  <Mail className="size-[18px]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <p className="mt-6 flex items-center gap-1.5 font-mono text-[11px] text-muted">
              <ShieldCheck className="size-3.5 text-accent" aria-hidden="true" />
              Tip: toggle{" "}
              <span className="text-fg/80">Inspect</span> for build notes, or
              press <kbd className="rounded border border-border bg-panel-2 px-1.5 py-0.5 text-[10px] text-fg/80">Ctrl K</kbd>
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="relative">
          <div
            className="absolute -inset-6 -z-10 rounded-[2rem] bg-accent/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="overflow-hidden rounded-2xl border border-border-strong bg-panel/85 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] backdrop-blur-xl">
            <div className="flex items-center gap-3 border-b border-border bg-panel-2/50 px-4 py-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-border-strong" />
                <span className="size-2.5 rounded-full bg-border-strong" />
                <span className="size-2.5 rounded-full bg-accent/60" />
              </div>
              <p className="flex-1 text-center font-mono text-[11px] text-muted">
                rajvardhan@portfolio: ~
              </p>
              <span className="font-mono text-[10px] text-accent">zsh</span>
            </div>

            <div className="space-y-3.5 p-5 font-mono text-[12px] leading-relaxed sm:text-[12.5px]">
              {terminalLines.map((line) => (
                <div key={line.cmd}>
                  <p className="flex gap-2">
                    <span className="text-accent" aria-hidden="true">
                      $
                    </span>
                    <span className="text-fg">{line.cmd}</span>
                  </p>
                  {line.out.map((out) => (
                    <p key={out} className="pl-4 text-muted">
                      {out}
                    </p>
                  ))}
                </div>
              ))}
              <p className="flex items-center gap-2 pt-1">
                <span className="text-accent" aria-hidden="true">
                  $
                </span>
                <span
                  className="inline-block h-4 w-2 animate-blink bg-accent"
                  aria-hidden="true"
                />
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            <span>{"// live from Kolhapur, IN"}</span>
            <span className="text-accent">status: shipping</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import { NotFoundTerminal } from "@/components/not-found-terminal";
import { profile } from "@/data/site";

export const metadata: Metadata = {
  title: "404 — route not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] items-center overflow-hidden py-24">
      <div
        className="pointer-events-none absolute inset-0 bg-hero-glow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-3xl px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-sm font-medium tracking-tight text-fg"
        >
          <span className="inline-flex size-7 items-center justify-center rounded-md border border-accent/40 bg-accent-soft font-mono text-xs font-semibold text-accent">
            RP
          </span>
          <span>
            <span className="text-accent">~/</span>rajvardhan
            <span className="animate-blink text-accent">_</span>
          </span>
        </Link>

        <p className="mt-14 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          HTTP 404 <span className="text-muted">{"//"}</span> Route not found
        </p>

        <h1 className="mt-3 font-display text-[clamp(5rem,18vw,11rem)] font-semibold leading-[0.85] tracking-[-0.06em] text-fg">
          4<span className="text-accent">0</span>4
        </h1>

        <h2 className="mt-4 text-balance font-display text-2xl font-semibold tracking-tight text-fg md:text-3xl">
          This route drifted off the mesh.
        </h2>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted md:text-base">
          The link may be old, the page may have moved, or the route never
          existed. You can head home — or poke around the terminal below.
        </p>

        <NotFoundTerminal />

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-accent-contrast transition hover:bg-accent-strong active:scale-[0.98]"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back home
          </Link>
          <Link
            href="/#work"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-border-strong bg-panel/60 px-4 text-sm font-medium text-fg transition hover:border-accent/50 hover:bg-panel active:scale-[0.98]"
          >
            See the work
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-10 items-center gap-2 rounded-xl px-3 text-sm text-muted transition hover:text-fg"
          >
            <Mail className="size-4" aria-hidden="true" />
            Email me
          </a>
        </div>

        <p className="mt-10 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          status: 404 · 0 cookies · privacy-first analytics
        </p>
      </div>
    </main>
  );
}

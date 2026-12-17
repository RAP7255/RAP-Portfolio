"use client";

import { ArrowUp } from "lucide-react";
import { scrollToTop } from "./smooth-scroll";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 font-mono text-[11px] text-muted sm:flex-row">
        <p>© 2026 Rajvardhan Abhay Pilankar</p>
        <p className="text-center">
          Built with Next.js &amp; TypeScript ·{" "}
          <span className="text-accent">0 cookies · privacy-first analytics</span>
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 transition hover:text-fg"
        >
          Back to top
          <ArrowUp className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { Menu, Search, ShieldCheck, Terminal, X } from "lucide-react";
import { motion, useScroll } from "motion/react";
import { cn } from "@/lib/utils";
import { useAudit } from "./audit";
import { CommandPalette } from "./command-palette";
import { scrollToId, scrollToTop } from "./smooth-scroll";
import { ThemeToggle } from "./ui/theme-toggle";

const links = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "now", label: "Now" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { active: auditActive, toggle: toggleAudit } = useAudit();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const go = useCallback((id: string) => {
    setMenuOpen(false);
    scrollToId(id);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] border-b transition-colors duration-300",
          scrolled
            ? "border-border bg-bg/85 backdrop-blur-xl"
            : "border-transparent bg-bg/40 backdrop-blur-md",
        )}
      >
        <nav
          className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-6"
          aria-label="Primary"
        >
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              scrollToTop();
            }}
            className="group inline-flex items-center gap-2 font-mono text-sm font-medium tracking-tight text-fg"
            aria-label="Rajvardhan Pilankar — back to top"
          >
            <span className="inline-flex size-7 items-center justify-center rounded-md border border-accent/40 bg-accent-soft font-mono text-xs font-semibold text-accent">
              RP
            </span>
            <span className="hidden sm:inline">
              <span className="text-accent">~/</span>rajvardhan
              <span className="animate-blink text-accent">_</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    go(link.id);
                  }}
                  className="rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-panel-2/60 hover:text-fg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleAudit}
              aria-pressed={auditActive}
              title="Toggle inspect mode — see the build notes"
              className={cn(
                "hidden h-9 items-center gap-1.5 rounded-lg border px-2.5 font-mono text-[11px] transition sm:inline-flex",
                auditActive
                  ? "border-accent/60 bg-accent-soft text-accent"
                  : "border-border bg-panel/60 text-muted hover:border-border-strong hover:text-fg",
              )}
            >
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              {auditActive ? "Inspecting" : "Inspect"}
            </button>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-panel/60 px-2.5 font-mono text-[11px] text-muted transition hover:border-border-strong hover:text-fg"
              aria-label="Open command palette (Ctrl+K)"
            >
              <Search className="size-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Ctrl K</span>
            </button>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex size-9 items-center justify-center rounded-lg border border-border bg-panel/60 text-muted transition hover:text-fg lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-accent"
          aria-hidden="true"
        />

        {menuOpen && (
          <div
            id="mobile-menu"
            className="border-b border-border bg-bg/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      go(link.id);
                    }}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-muted transition hover:bg-panel-2/60 hover:text-fg"
                  >
                    {link.label}
                    <span className="font-mono text-[10px] text-muted/70">
                      #{link.id}
                    </span>
                  </a>
                </li>
              ))}
              <li className="mt-2 border-t border-border pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    toggleAudit();
                    go("about");
                  }}
                  aria-pressed={auditActive}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg px-3 py-2.5 font-mono text-xs transition",
                    auditActive
                      ? "bg-accent-soft text-accent"
                      : "text-muted hover:bg-panel-2/60 hover:text-fg",
                  )}
                >
                  <ShieldCheck className="size-4" aria-hidden="true" />
                  {auditActive ? "Inspect mode: on" : "Inspect mode: off"}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setPaletteOpen(true);
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 font-mono text-xs text-muted transition hover:bg-panel-2/60 hover:text-fg"
                >
                  <Terminal className="size-4" aria-hidden="true" />
                  Command palette
                </button>
              </li>
            </ul>
          </div>
        )}
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}

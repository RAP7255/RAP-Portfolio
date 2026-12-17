"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Download,
  Mail,
  MoonStar,
  Search,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { profile } from "@/data/site";
import { cn } from "@/lib/utils";
import { useAudit } from "./audit";
import { scrollToId } from "./smooth-scroll";
import { GithubIcon, LinkedinIcon } from "./ui/brand-icons";

type IconComponent = LucideIcon | ComponentType<SVGProps<SVGSVGElement>>;

type Command = {
  id: string;
  group: "Navigate" | "Actions" | "Links";
  label: string;
  hint?: string;
  icon: IconComponent;
  keywords?: string;
  run: () => void;
};

function PaletteDialog({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const { toggle: toggleAudit } = useAudit();
  const { resolvedTheme, setTheme } = useTheme();

  const commands = useMemo<Command[]>(() => {
    const go = (id: string) => () => {
      onClose();
      window.setTimeout(() => scrollToId(id), 40);
    };
    return [
      { id: "about", group: "Navigate", label: "About", icon: ArrowUpRight, run: go("about") },
      { id: "work", group: "Navigate", label: "Selected Work", icon: ArrowUpRight, run: go("work") },
      { id: "experience", group: "Navigate", label: "Field Deployment", icon: ArrowUpRight, keywords: "internship ufeus fde zuluprops", run: go("experience") },
      { id: "now", group: "Navigate", label: "Currently building", icon: ArrowUpRight, keywords: "now learning upgrading new project", run: go("now") },
      { id: "journey", group: "Navigate", label: "Education & Certifications", icon: ArrowUpRight, keywords: "college degree", run: go("journey") },
      { id: "contact", group: "Navigate", label: "Contact", icon: ArrowUpRight, run: go("contact") },
      {
        id: "theme",
        group: "Actions",
        label: resolvedTheme === "light" ? "Switch to dark theme" : "Switch to light theme",
        icon: MoonStar,
        keywords: "theme dark light appearance",
        run: () => {
          setTheme(resolvedTheme === "light" ? "dark" : "light");
          onClose();
        },
      },
      {
        id: "inspect",
        group: "Actions",
        label: "Toggle inspect mode",
        hint: "build annotations",
        icon: ShieldCheck,
        keywords: "inspect build notes annotations",
        run: () => {
          toggleAudit();
          onClose();
        },
      },
      {
        id: "resume",
        group: "Actions",
        label: "Open résumé",
        hint: "PDF",
        icon: Download,
        keywords: "cv download resume",
        run: () => {
          window.open(profile.resume, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "email",
        group: "Links",
        label: "Email Rajvardhan",
        icon: Mail,
        keywords: "mail contact",
        run: () => {
          window.location.href = `mailto:${profile.email}`;
          onClose();
        },
      },
      {
        id: "github",
        group: "Links",
        label: "GitHub — RAP7255",
        icon: GithubIcon,
        keywords: "code repos source",
        run: () => {
          window.open(profile.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "linkedin",
        group: "Links",
        label: "LinkedIn",
        icon: LinkedinIcon,
        keywords: "work connect",
        run: () => {
          window.open(profile.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];
  }, [onClose, resolvedTheme, setTheme, toggleAudit]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((command) =>
      `${command.label} ${command.hint ?? ""} ${command.keywords ?? ""} ${command.group}`
        .toLowerCase()
        .includes(q),
    );
  }, [commands, query]);

  const safeIndex = filtered.length
    ? Math.min(activeIndex, filtered.length - 1)
    : 0;

  const move = (delta: number) => {
    if (!filtered.length) return;
    setActiveIndex((safeIndex + delta + filtered.length) % filtered.length);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setActiveIndex(0);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      move(1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      move(-1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const command = filtered[safeIndex];
      if (command) command.run();
    }
  };

  useEffect(() => {
    const active = filtered[safeIndex];
    if (!active) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-command-id="${active.id}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [filtered, safeIndex]);

  let lastGroup = "";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        initial={{ opacity: 0, y: -10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        onKeyDown={handleKeyDown}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-border-strong bg-panel shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            autoFocus
            value={query}
            onChange={(event) => handleQueryChange(event.target.value)}
            placeholder="Jump to a section or run a command…"
            aria-label="Search commands"
            className="h-13 w-full bg-transparent py-4 font-sans text-sm text-fg outline-none placeholder:text-muted/70"
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className="hidden shrink-0 rounded border border-border bg-panel-2 px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">
            ESC
          </kbd>
        </div>

        <div
          ref={listRef}
          data-lenis-prevent
          className="max-h-[min(22rem,55vh)] overflow-y-auto p-2"
          role="listbox"
          aria-label="Commands"
        >
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center font-mono text-xs text-muted">
              No command matches “{query}”
            </p>
          ) : (
            filtered.map((command, index) => {
              const showGroup = command.group !== lastGroup;
              lastGroup = command.group;
              const Icon = command.icon;
              const isActive = index === safeIndex;
              return (
                <div key={command.id}>
                  {showGroup && (
                    <p className="px-3 pb-1.5 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted first:pt-1">
                      {command.group}
                    </p>
                  )}
                  <button
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    data-command-id={command.id}
                    onMouseMove={() => setActiveIndex(index)}
                    onClick={() => command.run()}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition",
                      isActive
                        ? "bg-accent-soft text-fg"
                        : "text-muted hover:text-fg",
                    )}
                  >
                    <Icon
                      className={cn(
                        "size-4 shrink-0",
                        isActive ? "text-accent" : "text-muted",
                      )}
                    />
                    <span className="flex-1 truncate">{command.label}</span>
                    {command.hint && (
                      <span className="font-mono text-[10px] text-muted">
                        {command.hint}
                      </span>
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center gap-4 border-t border-border px-4 py-2.5 font-mono text-[10px] text-muted">
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span>esc close</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && <PaletteDialog onClose={onClose} />}
    </AnimatePresence>
  );
}

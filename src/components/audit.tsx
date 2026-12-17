"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { ShieldCheck, X } from "lucide-react";
import { cn } from "@/lib/utils";

type AuditContextValue = {
  active: boolean;
  setActive: (value: boolean) => void;
  toggle: () => void;
};

const AuditContext = createContext<AuditContextValue | null>(null);

export function AuditProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(false);
  const toggle = useCallback(() => setActive((value) => !value), []);
  const value = useMemo(() => ({ active, setActive, toggle }), [active, toggle]);

  return <AuditContext.Provider value={value}>{children}</AuditContext.Provider>;
}

export function useAudit() {
  const context = useContext(AuditContext);
  if (!context) {
    throw new Error("useAudit must be used inside an AuditProvider");
  }
  return context;
}

export function AuditNote({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  const { active } = useAudit();

  return (
    <AnimatePresence initial={false}>
      {active && (
        <motion.aside
          initial={{ opacity: 0, y: -6, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -6, height: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className={cn("overflow-hidden", className)}
          role="note"
        >
          <div className="flex items-start gap-2 rounded-xl border border-dashed border-accent/60 bg-accent-soft px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-fg/85">
            <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-accent" aria-hidden />
            <span>
              <span className="mr-2 font-semibold text-accent">
                INSPECT // {id}
              </span>
              {children}
            </span>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

export function AuditBanner() {
  const { active, setActive } = useAudit();

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          className="fixed bottom-4 left-1/2 z-[80] -translate-x-1/2 px-4"
        >
          <div className="flex items-center gap-3 rounded-full border border-accent/50 bg-panel/95 py-2 pl-3.5 pr-2 font-mono text-[11px] text-fg shadow-2xl backdrop-blur-xl">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping-soft rounded-full bg-accent" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            <span>
              <span className="font-semibold text-accent">INSPECT MODE</span>
              <span className="hidden sm:inline"> · build annotations on</span>
            </span>
            <button
              type="button"
              onClick={() => setActive(false)}
              className="rounded-full p-1 text-muted transition hover:bg-panel-2 hover:text-fg"
              aria-label="Exit inspect mode"
            >
              <X className="size-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

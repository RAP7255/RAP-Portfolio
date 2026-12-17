"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const bootLines = [
  { command: "npm run build", output: "compiled · 0 errors" },
  { command: "npm run deploy", output: "deployed · edge ready" },
  { command: "whoami", output: "rajvardhan · software engineer" },
];

export function BootSequence() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (root.getAttribute("data-boot") !== "1") return;

    try {
      sessionStorage.setItem("rp-booted", "1");
    } catch {
      // Storage can be unavailable in strict privacy modes — the boot screen
      // still dismisses itself below.
    }

    const timer = window.setTimeout(() => {
      setShow(false);
    }, 2100);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.documentElement.removeAttribute("data-boot");
      }}
    >
      {show && (
        <motion.div
          initial={false}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="boot-screen fixed inset-0 z-[200] items-center justify-center bg-bg"
          role="presentation"
          aria-hidden="true"
        >
          <div className="w-full max-w-sm px-6">
            <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              <span>
                <span className="text-accent">~/</span>rajvardhan
              </span>
              <span className="text-accent">booting</span>
            </div>

            <div className="rounded-2xl border border-border-strong bg-panel/85 p-5 shadow-2xl backdrop-blur">
              <div className="space-y-2.5 font-mono text-[11.5px] leading-relaxed">
                {bootLines.map((line, index) => (
                  <div
                    key={line.command}
                    className="boot-line"
                    style={{ animationDelay: `${index * 0.38}s` }}
                  >
                    <p className="flex gap-2">
                      <span className="text-accent">$</span>
                      <span className="text-fg">{line.command}</span>
                    </p>
                    <p className="pl-4 text-muted">
                      <span className="text-accent">✓</span> {line.output}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 h-1 overflow-hidden rounded-full bg-panel-2">
                <div className="boot-progress h-full origin-left rounded-full bg-accent" />
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                <span>shipping</span>
                <span>0 cookies · privacy-first analytics</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

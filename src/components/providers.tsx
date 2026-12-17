"use client";

import { useEffect, type ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { AuditBanner, AuditProvider } from "./audit";
import { BootSequence } from "./boot-sequence";
import { SmoothScroll } from "./smooth-scroll";

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    console.log(
      "%cflag{curious_minds_verify_everything}",
      "color:#34d399;font-family:monospace;font-size:14px;font-weight:600",
    );
    console.log(
      "%cNice — you opened DevTools. That's the right instinct.\nThis site is built with Next.js and ships real security headers — toggle Inspect mode to see the build notes. — Rajvardhan",
      "color:#8ea3ae;font-family:monospace;font-size:11px",
    );
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <BootSequence />
      <AuditProvider>
        <SmoothScroll />
        {children}
        <AuditBanner />
      </AuditProvider>
    </ThemeProvider>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./ui/reveal";

export function Section({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("relative scroll-mt-24 py-20 md:py-28", className)}>
      <div className="mx-auto w-full max-w-6xl px-6">{children}</div>
    </section>
  );
}

export function SectionDivider() {
  return (
    <div className="mx-auto max-w-6xl px-6" aria-hidden="true">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
    </div>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "mx-auto max-w-3xl text-center",
      )}
    >
      <p
        className={cn(
          "mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent",
          align === "center" && "justify-center",
        )}
      >
        <span className="inline-block size-1.5 rounded-full bg-accent" aria-hidden="true" />
        <span>{index}</span>
        <span className="text-muted">{"//"}</span>
        <span>{eyebrow}</span>
      </p>
      <h2 className="text-balance font-display text-3xl font-semibold leading-[1.08] tracking-tight text-fg md:text-[2.75rem]">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

import { marqueeItems } from "@/data/site";

export function TechStrip() {
  const loop = [...marqueeItems, ...marqueeItems];

  return (
    <div className="relative border-y border-border bg-bg-elevated/70">
      <div className="marquee-wrap overflow-hidden py-4">
        <div
          className="flex w-max animate-marquee items-center"
          aria-hidden="true"
        >
          {loop.map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center font-mono text-[11px] uppercase tracking-[0.2em] text-muted"
            >
              <span className="px-5">{item}</span>
              <span className="text-accent/70">/</span>
            </span>
          ))}
        </div>
        <p className="sr-only">Tech stack: {marqueeItems.join(", ")}</p>
      </div>
    </div>
  );
}

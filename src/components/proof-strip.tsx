import { marqueeItems, stats } from "@/data/site";
import { Reveal } from "./ui/reveal";

export function ProofStrip() {
  const loop = [...marqueeItems, ...marqueeItems];

  return (
    <div className="relative border-y border-border bg-bg-elevated/70">
      <div className="marquee-wrap overflow-hidden border-b border-border py-3.5">
        <div
          className="flex w-max items-center animate-marquee"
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

      <div className="mx-auto max-w-6xl px-6 py-8">
        <Reveal>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-panel px-5 py-4">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-2xl font-semibold tracking-tight text-fg md:text-3xl">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-sm font-medium text-fg/90">
                    {stat.label}
                  </span>
                  <span className="mt-0.5 block font-mono text-[10.5px] leading-relaxed text-muted">
                    {stat.detail}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </div>
  );
}

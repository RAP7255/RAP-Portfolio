"use client";

import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#$%&@!?";
// Deterministic noise so server and first client render match.
const SEED_NOISE = "K9#X2$M7@Q4";

export function CipherText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(() =>
    SEED_NOISE.slice(0, text.length),
  );
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => {
        setDisplay(text);
        setDone(true);
      });
      return () => cancelAnimationFrame(id);
    }

    let frame = 0;
    let raf = 0;
    const totalFrames = text.length * 4 + 22;

    const tick = () => {
      frame += 1;
      const revealCount = Math.floor((frame / totalFrames) * text.length);
      let out = "";
      for (let i = 0; i < text.length; i += 1) {
        if (i < revealCount) {
          out += text[i];
        } else if (text[i] === " ") {
          out += " ";
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      setDisplay(out);
      if (frame < totalFrames) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
        setDone(true);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span
        aria-hidden="true"
        className={done ? undefined : "select-none text-accent-strong"}
      >
        {display}
      </span>
    </span>
  );
}

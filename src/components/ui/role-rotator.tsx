"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export function RoleRotator({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % roles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reduce, roles.length]);

  const role = roles[index % roles.length];

  if (reduce) {
    return <span>{role}</span>;
  }

  return (
    <span className="inline-flex h-[1.35em] items-center overflow-hidden align-bottom leading-none">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={role}
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-110%", opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {role}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

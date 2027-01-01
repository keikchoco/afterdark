"use client";

import { motion } from "motion/react";

/**
 * Display heading whose lines slide up from a mask one after another.
 * Pass each visual line as an entry in `lines`.
 */
export function SplitHeading({
  lines,
  as = "h2",
  className = "",
  animateOnMount = false,
}: {
  lines: string[];
  as?: "h1" | "h2";
  className?: string;
  animateOnMount?: boolean;
}) {
  const Tag = as === "h1" ? motion.h1 : motion.h2;
  const trigger = animateOnMount
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, margin: "-80px" } };

  return (
    <Tag
      className={`font-display font-extrabold uppercase leading-[0.9] tracking-tight text-blush ${className}`}
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
      aria-label={lines.join(" ")}
    >
      {lines.map((line) => (
        <span key={line} className="block overflow-hidden pb-[0.04em]" aria-hidden>
          <motion.span
            className="block"
            variants={{
              hidden: { y: "105%" },
              show: { y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

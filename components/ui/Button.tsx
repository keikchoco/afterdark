"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const variants = {
  signal: "bg-signal text-blush hover:bg-[#f04652]",
  light: "bg-blush text-ink hover:bg-white",
};

/** Call-to-action link with a nudging arrow on hover. */
export function Button({
  href = "/register",
  children,
  variant = "signal",
  className = "",
}: {
  href?: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  return (
    <motion.a
      href={href}
      whileHover="hover"
      whileTap={{ scale: 0.96 }}
      className={`group inline-flex items-center gap-1.5 rounded-sm px-4 py-2.5 text-sm font-semibold transition-colors ${variants[variant]} ${className}`}
    >
      {children}
      <motion.span aria-hidden variants={{ hover: { x: 4 } }}>
        →
      </motion.span>
    </motion.a>
  );
}

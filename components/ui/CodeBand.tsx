"use client";

import { motion } from "motion/react";

const tones = {
  signal: "bg-signal text-blush",
  crimson: "bg-[#a11a2c] text-blush",
  light: "bg-blush text-ink",
};

/** Barcode-style marks; the hollow bar flickers like a scanner. */
function Barcode() {
  return (
    <span className="flex items-center gap-1.5" aria-hidden>
      <span className="h-4 w-1 bg-current sm:h-5" />
      <motion.span
        className="h-4 w-1.5 border border-current sm:h-5"
        animate={{ opacity: [1, 0.2, 1] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      />
      <span className="h-4 w-1 bg-current sm:h-5" />
      <span className="h-4 w-1 bg-current sm:h-5" />
    </span>
  );
}

/**
 * A wristband code card. `layout="inline"` puts label and code on one row
 * (hero); `layout="stacked"` puts the label above a larger code.
 */
export function CodeBand({
  label,
  code,
  tone = "signal",
  layout = "stacked",
  className = "",
}: {
  label: string;
  code: string;
  tone?: keyof typeof tones;
  layout?: "inline" | "stacked";
  className?: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`flex items-center justify-between gap-4 rounded-sm px-3 shadow-lg shadow-black/30 ${tones[tone]} ${
        layout === "inline" ? "py-2.5" : "py-3 sm:py-4"
      } ${className}`}
    >
      {layout === "inline" ? (
        <div className="flex flex-1 items-center gap-4 sm:gap-10">
          <span className="font-mono text-[9px] uppercase tracking-widest opacity-80">{label}</span>
          <span className="font-mono text-lg sm:text-xl">{code}</span>
        </div>
      ) : (
        <div>
          <span className="block font-mono text-[9px] uppercase tracking-widest opacity-80">
            {label}
          </span>
          <span className="block font-mono text-2xl sm:text-3xl">{code}</span>
        </div>
      )}
      <Barcode />
    </motion.div>
  );
}

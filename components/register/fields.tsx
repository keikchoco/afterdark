"use client";

import { motion } from "motion/react";
import type { InputHTMLAttributes, ReactNode } from "react";

const labelCls = "mb-2 block font-mono text-[10px] uppercase tracking-widest text-blush/70";

export function Field({
  label,
  error,
  ...props
}: { label: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      <input
        {...props}
        aria-invalid={!!error}
        className={`w-full rounded-sm border bg-ink px-3 py-3 text-blush placeholder:text-blush/30 outline-none transition-colors focus:border-blush ${
          error ? "border-signal" : "border-signal/40"
        }`}
      />
      {error && <span className="mt-1 block text-xs text-signal">{error}</span>}
    </label>
  );
}

/** Pill-style single or multi choice. */
export function Choices({
  label,
  options,
  value,
  onChange,
  multiple = false,
  error,
}: {
  label: string;
  options: string[];
  value: string[];
  onChange: (v: string[]) => void;
  multiple?: boolean;
  error?: string;
}) {
  const toggle = (o: string) => {
    if (!multiple) return onChange([o]);
    onChange(value.includes(o) ? value.filter((v) => v !== o) : [...value, o]);
  };
  return (
    <fieldset>
      <legend className={labelCls}>{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value.includes(o);
          return (
            <motion.button
              key={o}
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => toggle(o)}
              aria-pressed={on}
              className={`rounded-sm border px-3 py-2 text-sm transition-colors ${
                on ? "border-signal bg-signal text-blush" : "border-signal/40 text-blush/80 hover:border-blush/60"
              }`}
            >
              {o}
            </motion.button>
          );
        })}
      </div>
      {error && <span className="mt-1 block text-xs text-signal">{error}</span>}
    </fieldset>
  );
}

/** 1–5 scale between two opposite traits. */
export function Scale({
  left,
  right,
  value,
  onChange,
}: {
  left: string;
  right: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm text-blush/80">
        <span>{left}</span>
        <span>{right}</span>
      </div>
      <div className="grid grid-cols-5 gap-2" role="radiogroup" aria-label={`${left} to ${right}`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            onClick={() => onChange(n)}
            className="relative h-10 rounded-sm border border-signal/40"
          >
            {value === n && (
              <motion.span
                layoutId={`scale-${left}`}
                className="absolute inset-0 rounded-sm bg-signal"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative font-mono text-xs">{n}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function Checkbox({
  checked,
  onChange,
  children,
  error,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  children: ReactNode;
  error?: string;
}) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-sm text-blush/85">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 h-4 w-4 accent-[#e3343f]"
        />
        <span className="[&_a]:text-signal [&_a]:underline">{children}</span>
      </label>
      {error && <span className="ml-7 mt-1 block text-xs text-signal">{error}</span>}
    </div>
  );
}

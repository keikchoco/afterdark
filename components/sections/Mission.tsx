"use client";

import { motion } from "motion/react";
import { Reveal, RevealGroup, RevealItem } from "../motion/Reveal";
import { SplitHeading } from "../motion/SplitHeading";
import { Section } from "../ui/Section";
import { SectionLabel } from "../ui/SectionLabel";

const steps = [
  {
    title: "Book your ticket",
    body: "Your ticket gets you into Centro Bar, into the matching pool, and includes unlimited tower drinks.",
  },
  {
    title: "Tell us about yourself",
    body: "Before the event, fill out a short questionnaire about your interests, hobbies, and personality.",
  },
  {
    title: "Get paired",
    body: "Organizers use your answers to pair you one-to-one with a compatible attendee.",
  },
  {
    title: "Pick up your code",
    body: "Get a wristband with your unique code name, plus the code name of your assigned match.",
  },
  {
    title: "Find your match",
    body: "Look for the person wearing your match’s code name. The first hello is up to you.",
  },
];

function StepCard({ n, title, body, last }: { n: number; title: string; body: string; last: boolean }) {
  return (
    <motion.article
      whileHover={{ y: -6, borderColor: "rgba(251,233,236,0.7)" }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={`h-full border p-4 ${last ? "border-blush/60 bg-wine" : "border-signal/40"}`}
    >
      <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-blush/70">
        Step / {String(n).padStart(2, "0")}
      </p>
      <h3 className="mb-3 font-display text-2xl font-bold leading-tight text-blush">{title}</h3>
      <p className="text-sm leading-relaxed text-blush/75">{body}</p>
    </motion.article>
  );
}

export function Mission() {
  return (
    <Section id="how-it-works">
      <Reveal>
        <SectionLabel index="02">Field instructions</SectionLabel>
      </Reveal>
      <SplitHeading lines={["The mission"]} className="mb-8 text-[clamp(3rem,8vw,4.75rem)]" />
      <RevealGroup className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((s, i) => (
          <RevealItem key={s.title} className={i === steps.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}>
            <StepCard n={i + 1} {...s} last={i === steps.length - 1} />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}

"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Reveal, RevealGroup, RevealItem } from "../motion/Reveal";
import { SplitHeading } from "../motion/SplitHeading";
import { Section } from "../ui/Section";
import { SectionLabel } from "../ui/SectionLabel";

const faqs = [
  {
    q: "Do I need to come with someone?",
    a: "No. You can come on your own. Each attendee gets one assigned match.",
  },
  {
    q: "How is my match chosen?",
    a: "Organizers use your pre-event questionnaire, including your interests, hobbies, and personality, to pair you with a compatible attendee.",
  },
  // {
  //   q: "What if I can’t find my match?",
  //   a: "Look for their exact code name on a wristband. If you’re stuck, ask the event team at Centro Bar.",
  // },
  {
    q: "What’s included in the ticket?",
    a: "Entry to the event, the curated matchmaking experience, your code-name wristband, and unlimited tower drinks.",
  },
  {
    q: "When can I book?",
    a: "Ticket availability, price, date, time, and entry requirements have not been announced.",
  },
];

function FaqItem({ n, q, a, open, onToggle }: { n: number; q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-t border-signal/30">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-start gap-4 py-5 text-left"
      >
        <span className="pt-1 font-mono text-[10px] text-blush/60">{String(n).padStart(2, "0")}</span>
        <span className="flex-1 text-lg font-medium text-blush">{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          className="text-2xl leading-none text-signal"
          aria-hidden
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 pl-8 pr-8 leading-relaxed text-blush/80">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faqs" className="grid gap-10 lg:grid-cols-[2fr_3fr]">
      <div>
        <Reveal>
          <SectionLabel index="06">FAQ transmission</SectionLabel>
        </Reveal>
        <SplitHeading lines={["Good to", "know."]} className="text-[clamp(3rem,8vw,4.75rem)]" />
      </div>
      <RevealGroup className="border-b border-signal/30">
        {faqs.map((f, i) => (
          <RevealItem key={f.q}>
            <FaqItem n={i + 1} {...f} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}

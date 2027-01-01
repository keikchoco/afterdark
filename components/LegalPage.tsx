import type { ReactNode } from "react";
import { MotionProvider } from "./MotionProvider";
import { Reveal } from "./motion/Reveal";
import { SplitHeading } from "./motion/SplitHeading";
import { Footer } from "./sections/Footer";
import { Navbar } from "./sections/Navbar";
import { SectionLabel } from "./ui/SectionLabel";

export type LegalSection = { heading: string; body: ReactNode };

/** Shared layout for the privacy policy and terms pages. */
export function LegalPage({
  label,
  title,
  updated,
  intro,
  sections,
}: {
  label: string;
  title: string[];
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <MotionProvider>
      <div className="flex flex-1 flex-col bg-ink text-blush">
        <Navbar />
        <main className="flex-1">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
            <SectionLabel>{label}</SectionLabel>
            <SplitHeading as="h1" animateOnMount lines={title} className="text-[clamp(3rem,10vw,5.5rem)]" />
            <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-blush/60">
              Last updated: {updated}
            </p>
            <Reveal className="mt-8 text-lg leading-relaxed text-blush/90">{intro}</Reveal>

            <div className="mt-12">
              {sections.map((s, i) => (
                <Reveal key={s.heading} className="border-t border-signal/30 py-8">
                  <h2 className="mb-3 flex gap-4 font-display text-2xl font-bold uppercase text-blush sm:text-3xl">
                    <span className="pt-2 font-mono text-[10px] font-normal text-blush/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.heading}
                  </h2>
                  <div className="space-y-3 pl-8 leading-relaxed text-blush/80 [&_a]:text-signal [&_a]:underline [&_li]:ml-4 [&_ul]:list-disc [&_ul]:space-y-1">
                    {s.body}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}

import { Reveal } from "../motion/Reveal";
import { SplitHeading } from "../motion/SplitHeading";
import { Section } from "../ui/Section";
import { SectionLabel } from "../ui/SectionLabel";

export function Briefing() {
  return (
    <Section id="experience" tone="wine" className="grid items-center gap-8 lg:grid-cols-2 lg:py-28">
      <div>
        <Reveal>
          <SectionLabel index="01">The briefing</SectionLabel>
        </Reveal>
        <SplitHeading
          lines={["There’s a", "match", "in the room."]}
          className="text-[clamp(3rem,8vw,4.75rem)]"
        />
      </div>
      <Reveal delay={0.2}>
        <p className="text-lg leading-relaxed text-blush/90">
          A Valentine&apos;s night for anyone ready to meet someone new. Get matched before you
          arrive, grab your wristband at Centro Bar, and follow the only lead you have: a code name.
        </p>
      </Reveal>
    </Section>
  );
}

import { Reveal, RevealGroup, RevealItem } from "../motion/Reveal";
import { SplitHeading } from "../motion/SplitHeading";
import { Button } from "../ui/Button";
import { Section } from "../ui/Section";
import { SectionLabel } from "../ui/SectionLabel";

const details = [
  { label: "Venue", value: "Centro Bar" },
  { label: "Occasion", value: "Valentine’s matchmaking night" },
  { label: "Date & time", value: "February 13, 2027, 10:00 PM" },
  { label: "Entry", value: "Entry requirements to be announced" },
];

export function AccessPass() {
  return (
    <Section id="tickets" tone="wine" className="grid items-center gap-10 lg:grid-cols-2">
      <div>
        <Reveal>
          <SectionLabel index="05">Access pass</SectionLabel>
        </Reveal>
        <SplitHeading lines={["Get on the", "list."]} className="text-[clamp(3rem,8vw,4.75rem)]" />
        <Reveal delay={0.2}>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-blush/90">
            One ticket covers entry, one curated match, a code-name wristband, and unlimited tower
            drinks.
          </p>
          <Button variant="light" className="mt-6">
            Get tickets
          </Button>
          <p className="mt-4 text-xs text-blush/70">Price and on-sale date to be announced.</p>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="bg-ink p-5 sm:p-6">
        <SectionLabel>Access file / 001</SectionLabel>
        <RevealGroup>
          {details.map((d) => (
            <RevealItem key={d.label} className="border-b border-signal/20 py-3 last:border-0">
              <p className="font-mono text-[9px] uppercase tracking-widest text-blush/60">{d.label}</p>
              <p className="font-medium text-blush">{d.value}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Reveal>
    </Section>
  );
}

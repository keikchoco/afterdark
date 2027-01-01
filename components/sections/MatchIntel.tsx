import { Reveal, RevealGroup, RevealItem } from "../motion/Reveal";
import { SplitHeading } from "../motion/SplitHeading";
import { CodeBand } from "../ui/CodeBand";
import { Section } from "../ui/Section";
import { SectionLabel } from "../ui/SectionLabel";

export function MatchIntel() {
  return (
    <Section className="grid items-center gap-10 lg:grid-cols-2">
      <div>
        <Reveal>
          <SectionLabel index="03">Match intel</SectionLabel>
        </Reveal>
        <SplitHeading lines={["Check the", "band."]} className="text-[clamp(3rem,8vw,4.75rem)]" />
        <Reveal delay={0.2}>
          <p className="mt-4 max-w-md leading-relaxed text-blush/85">
            Your wristband shows your own code name. You&apos;ll also get your match&apos;s code
            name. When you spot their code on someone else&apos;s wristband, you&apos;ve found your
            person.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="bg-wine p-5 sm:p-6">
        <SectionLabel>Illustrative pair / not real assignments</SectionLabel>
        <RevealGroup className="flex flex-col gap-3" stagger={0.2}>
          <RevealItem>
            <CodeBand label="Your band" code="VELVET-07" tone="crimson" />
          </RevealItem>
          <RevealItem>
            <CodeBand label="The band to find" code="ORBIT-29" tone="signal" />
          </RevealItem>
        </RevealGroup>
      </Reveal>
    </Section>
  );
}

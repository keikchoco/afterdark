import { Reveal } from "../motion/Reveal";
import { SplitHeading } from "../motion/SplitHeading";
import { Photo } from "../ui/Photo";
import { Section } from "../ui/Section";
import { SectionLabel } from "../ui/SectionLabel";

export function Venue() {
  return (
    <Section className="grid items-center gap-10 lg:grid-cols-2">
      <div>
        <Reveal>
          <SectionLabel index="04">The venue</SectionLabel>
        </Reveal>
        <SplitHeading lines={["Centro,", "after dark."]} className="text-[clamp(3rem,8vw,4.75rem)]" />
        <Reveal delay={0.2}>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-blush/85">
            Low lights, a lively room, and a reason to cross it. Come for the mystery, then stay for
            a drink and a conversation at Centro Bar.
          </p>
        </Reveal>
        <Reveal delay={0.3} className="mt-6 max-w-md bg-wine p-4">
          <p className="font-mono text-[9px] uppercase tracking-widest text-blush/70">
            Included in your ticket
          </p>
          <p className="text-xl font-medium text-blush">Unlimited tower drinks</p>
        </Reveal>
      </div>
      <Reveal delay={0.1}>
        <Photo
          src={"/athmosphere.png"}
          alt="Friends laughing while pouring red drinks from a tower at Centro Bar"
          className="aspect-[4/2.4] w-full"
        />
      </Reveal>
    </Section>
  );
}

"use client";

import { motion } from "motion/react";
import { SplitHeading } from "../motion/SplitHeading";
import { Button } from "../ui/Button";
import { CodeBand } from "../ui/CodeBand";
import { Photo } from "../ui/Photo";
import { SectionLabel } from "../ui/SectionLabel";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  return (
    <section id="top" className="border-b border-signal/20 bg-ink">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-10 sm:px-8 lg:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <motion.div {...fade(0.2)}>
              <SectionLabel>Centro Bar presents / Valentine&apos;s night</SectionLabel>
            </motion.div>
            <SplitHeading
              as="h1"
              animateOnMount
              lines={["Find", "your", "code."]}
              className="text-[clamp(4.5rem,16vw,8.5rem)]"
            />
            <motion.p {...fade(0.7)} className="mt-4 text-lg text-blush/90">
              One room. One code. One person.
            </motion.p>
            <motion.div {...fade(0.85)} className="mt-6">
              <Button>Get tickets</Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Photo
              src={undefined}
              alt="A raised arm wearing a red wristband in a red-lit club"
              className="aspect-[4/3.5] w-full"
            >
              <div className="flex h-full flex-col justify-end gap-2 p-5 sm:p-10">
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1, type: "spring", stiffness: 120, damping: 16 }}
                >
                  <CodeBand layout="inline" label="You are" code="VELVET-07" tone="signal" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2, type: "spring", stiffness: 120, damping: 16 }}
                >
                  <CodeBand layout="inline" label="Find" code="ORBIT-29" tone="light" />
                </motion.div>
              </div>
            </Photo>
          </motion.div>
        </div>

        <motion.div
          {...fade(1.3)}
          className="mt-8 flex flex-wrap items-center justify-between gap-3 border border-signal/40 px-3 py-2.5 font-mono text-[10px] uppercase tracking-widest text-blush/80"
        >
          <span className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <motion.span
                className="absolute inset-0 rounded-full bg-blush"
                animate={{ scale: [1, 2.4], opacity: [0.7, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="relative h-2 w-2 rounded-full bg-blush" />
            </span>
            Signal: live
          </span>
          <span>
            01 match <span className="mx-2 text-blush/40">/</span> Unlimited tower drinks
          </span>
        </motion.div>
      </div>
    </section>
  );
}

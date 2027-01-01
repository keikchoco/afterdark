"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Framed photo with a gentle scroll parallax. Without `src` it renders a
 * red "club lighting" placeholder so the layout holds until real photos land.
 */
export function Photo({
  src,
  alt,
  className = "",
  children,
}: {
  src?: string;
  alt: string;
  className?: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-[#3a0a10] ${className}`}>
      <motion.div style={{ y }} className="absolute inset-[-10%]">
        {src ? (
          <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        ) : (
          <div role="img" aria-label={alt} className="relative h-full w-full">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,#ff3b3b_0%,#9b0f1c_35%,#2a060a_75%)]" />
            <motion.div
              className="absolute -left-1/4 top-1/4 h-10 w-[150%] -rotate-12 bg-[#ff4d4d]/50 blur-2xl"
              animate={{ opacity: [0.4, 0.9, 0.4] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
          </div>
        )}
      </motion.div>
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}

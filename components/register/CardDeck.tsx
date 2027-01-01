"use client";

import { AnimatePresence, motion, useAnimate, useIsPresent, useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

type Move = { dir: number; reduced: boolean };

const instant = { duration: 0 };
const ease = [0.22, 1, 0.36, 1] as const;

// Forward: the top card slides off and the next rises from the stack.
// Back: the previous card slides back on top and the current one sinks.
const offTable = { x: "-115%", y: 0, rotate: -8, scale: 1, opacity: 0, zIndex: 2 };
const inStack = { x: 0, y: 14, rotate: 0, scale: 0.96, opacity: 0, zIndex: 0 };

const variants = {
  enter: ({ dir, reduced }: Move) => (reduced ? { opacity: 0 } : dir > 0 ? inStack : offTable),
  top: { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, zIndex: 1, transition: { duration: 0.4, ease, zIndex: instant } },
  exit: ({ dir, reduced }: Move) => ({
    ...(reduced ? { opacity: 0 } : dir > 0 ? offTable : inStack),
    transition: { duration: reduced ? 0.15 : 0.4, ease, zIndex: instant },
  }),
};

/** A stack of cards showing one at a time. Change `cardKey` to deal the next. */
export function CardDeck({
  cardKey,
  dir,
  behind,
  shake,
  moved,
  onSubmit,
  children,
}: {
  cardKey: string;
  dir: number;
  /** How many cards are still to come. */
  behind: number;
  /** Increase to shake the top card. */
  shake: number;
  /** False until the visitor first changes card, so page load doesn't steal focus. */
  moved: boolean;
  onSubmit: () => void;
  children: ReactNode;
}) {
  const move: Move = { dir, reduced: !!useReducedMotion() };
  return (
    <div className="relative isolate mb-8 grid min-h-[27rem]">
      {[2, 1].map((depth) => (
        <motion.div
          key={depth}
          aria-hidden
          initial={false}
          animate={{ opacity: behind >= depth ? 1 : 0, y: depth * 12, scaleX: 1 - depth * 0.04 }}
          className={`absolute inset-0 rounded-lg border border-signal/30 ${depth === 1 ? "bg-[#4a0d18]" : "bg-wine"}`}
        />
      ))}
      <AnimatePresence initial={false} custom={move}>
        <Card key={cardKey} move={move} shake={shake} takeFocus={moved} onSubmit={onSubmit}>
          {children}
        </Card>
      </AnimatePresence>
    </div>
  );
}

function Card({
  move,
  shake,
  takeFocus,
  onSubmit,
  children,
}: {
  move: Move;
  shake: number;
  takeFocus: boolean;
  onSubmit: () => void;
  children: ReactNode;
}) {
  const present = useIsPresent();
  const [scope, animate] = useAnimate<HTMLFormElement>();
  const lastShake = useRef(shake);
  const focusOnMount = useRef(takeFocus);

  useEffect(() => {
    if (!focusOnMount.current) return;
    const el = scope.current.querySelector<HTMLElement>("[data-autofocus] input") ?? scope.current.querySelector<HTMLElement>("h2");
    el?.focus({ preventScroll: true });
  }, [scope]);

  useEffect(() => {
    if (shake === lastShake.current) return;
    lastShake.current = shake;
    if (!move.reduced) animate(scope.current, { x: [0, -10, 10, -6, 6, 0] }, { duration: 0.35 });
  }, [shake, move.reduced, animate, scope]);

  return (
    <motion.div
      custom={move}
      variants={variants}
      initial="enter"
      animate="top"
      exit="exit"
      inert={!present}
      className="relative flex min-w-0 [grid-area:1/1]"
    >
      <form
        ref={scope}
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="flex w-full min-w-0 flex-col rounded-lg border border-signal/40 bg-[#32090f] p-5 shadow-2xl shadow-black/40 sm:p-8"
      >
        {children}
      </form>
    </motion.div>
  );
}

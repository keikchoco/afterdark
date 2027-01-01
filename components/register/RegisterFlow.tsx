"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CodeBand } from "../ui/CodeBand";
import { SectionLabel } from "../ui/SectionLabel";
import { CardDeck } from "./CardDeck";
import { Checkbox, Choices, Field, Scale } from "./fields";
import { answerText, initial, isSingleTap, MIN_AGE, questionError, QUESTIONS, type Data, type Errors, type Question } from "./questions";

// DRAFT: nothing is saved or charged yet. Submitting generates a mock code name.

const REVIEW = QUESTIONS.length;
const TOTAL = QUESTIONS.length + 1;
const ADVANCE_DELAY = 280; // ms a tapped answer stays highlighted before the card leaves

function mockCode() {
  const words = ["VELVET", "ORBIT", "EMBER", "NEON", "ROUGE", "ECHO", "COMET", "LUNAR"];
  const w = words[Math.floor(Math.random() * words.length)];
  return `${w}-${String(Math.floor(Math.random() * 90) + 10)}`;
}

export function RegisterFlow() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [moved, setMoved] = useState(false);
  const [shake, setShake] = useState(0);
  const [data, setData] = useState<Data>(initial);
  const [errors, setErrors] = useState<Errors>({});
  // Answers as they were before an edit from the review card; null when not editing.
  const [beforeEdit, setBeforeEdit] = useState<Data | null>(null);
  // Whether the current card already had an answer when it was dealt.
  const [revisited, setRevisited] = useState(false);
  const [code, setCode] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const question = QUESTIONS[index] as Question | undefined;

  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const go = (to: number, answers = data) => {
    clearTimeout(timer.current);
    setDir(to > index ? 1 : -1);
    setIndex(to);
    setMoved(true);
    setErrors({});
    setRevisited(to < REVIEW && !questionError(QUESTIONS[to], answers));
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView();
  };

  const advance = () => {
    setBeforeEdit(null);
    go(beforeEdit ? REVIEW : index + 1);
  };

  const reject = (e: Errors) => {
    setErrors(e);
    setShake((n) => n + 1);
  };

  const answerAndAdvance = <K extends keyof Data>(k: K, v: Data[K]) => {
    set(k, v);
    clearTimeout(timer.current);
    timer.current = setTimeout(advance, ADVANCE_DELAY);
  };

  const edit = (to: number) => {
    setBeforeEdit(data);
    go(to);
  };

  const back = () => {
    if (!beforeEdit) return go(index - 1);
    setData(beforeEdit);
    setBeforeEdit(null);
    go(REVIEW, beforeEdit);
  };

  const submit = () => {
    if (question) {
      const error = questionError(question, data);
      return error ? reject({ [question.field]: error }) : advance();
    }
    const e: Errors = {};
    if (!data.agreeTerms) e.agreeTerms = "You need to agree to continue.";
    if (!data.agreeAge) e.agreeAge = "Please confirm.";
    if (Object.keys(e).length) return reject(e);
    setCode(mockCode());
  };

  if (code) return <Confirmation name={data.name} email={data.email} code={code} />;

  const showContinue = !question || !isSingleTap(question) || revisited;

  return (
    <div ref={top} className="scroll-mt-24">
      <div className="mb-6 flex items-center gap-4">
        <p className="font-mono text-xs tracking-widest text-blush/80">
          {String(index + 1).padStart(2, "0")} / {TOTAL}
        </p>
        <div
          role="progressbar"
          aria-label="Registration progress"
          aria-valuemin={1}
          aria-valuemax={TOTAL}
          aria-valuenow={index + 1}
          className="h-1 flex-1 overflow-hidden bg-signal/20"
        >
          <motion.div
            className="h-full bg-signal"
            initial={false}
            animate={{ width: `${((index + 1) / TOTAL) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      <CardDeck
        cardKey={question?.id ?? "review"}
        dir={dir}
        behind={REVIEW - index}
        shake={shake}
        moved={moved}
        onSubmit={submit}
      >
        <SectionLabel>{question?.section ?? "Access file / draft"}</SectionLabel>
        <div className="mb-8 mt-4">
          <h2 tabIndex={-1} className="font-display text-4xl font-extrabold uppercase leading-none text-blush outline-none sm:text-5xl">
            {question?.title ?? "Check your file"}
          </h2>
          {(!question || question.sub) && <p className="mt-2 text-blush/70">{question?.sub ?? "Make sure everything looks right."}</p>}
        </div>

        {question?.kind === "text" && (
          <div data-autofocus>
            <Field
              label={question.label}
              type={question.type}
              autoComplete={question.autoComplete}
              value={data[question.field]}
              onChange={(e) => set(question.field, e.target.value)}
              error={errors[question.field]}
            />
          </div>
        )}
        {question?.kind === "choice" && (
          <Choices
            label={question.label}
            options={question.options}
            value={data[question.field]}
            onChange={(v) => (question.multiple ? set(question.field, v) : answerAndAdvance(question.field, v))}
            multiple={question.multiple}
            error={errors[question.field]}
          />
        )}
        {question?.kind === "scale" && (
          <Scale
            left={question.left}
            right={question.right}
            value={data.traits[question.id]}
            onChange={(v) => answerAndAdvance("traits", { ...data.traits, [question.id]: v })}
          />
        )}
        {!question && (
          <div className="space-y-6">
            <div className="bg-wine px-5 py-2">
              {QUESTIONS.map((q, i) => (
                <Row key={q.id} label={q.summary} value={answerText(q, data)} onEdit={() => edit(i)} />
              ))}
              <Row label="Ticket" value="1 × Valentine’s night entry — price TBA" />
            </div>
            <Checkbox checked={data.agreeTerms} onChange={(v) => set("agreeTerms", v)} error={errors.agreeTerms}>
              I agree to the <Link href="/terms" target="_blank">terms &amp; conditions</Link> and{" "}
              <Link href="/privacy" target="_blank">privacy policy</Link>.
            </Checkbox>
            <Checkbox checked={data.agreeAge} onChange={(v) => set("agreeAge", v)} error={errors.agreeAge}>
              I&apos;ll bring valid photo ID showing I&apos;m {MIN_AGE} or over.
            </Checkbox>
          </div>
        )}

        <div className="mt-auto flex min-h-[4.75rem] items-end justify-between gap-4 pt-8">
          {index > 0 || beforeEdit ? (
            <button type="button" onClick={back} className="py-3 text-sm text-blush/70 hover:text-blush">
              {beforeEdit ? "← Cancel edit" : "← Back"}
            </button>
          ) : (
            <span />
          )}
          {showContinue && (
            <motion.button
              type="submit"
              whileTap={{ scale: 0.96 }}
              className="rounded-sm bg-signal px-5 py-3 text-sm font-semibold text-blush hover:bg-[#f04652]"
            >
              {!question ? "Reserve my spot →" : beforeEdit ? "Save →" : "Continue →"}
            </motion.button>
          )}
        </div>
      </CardDeck>
    </div>
  );
}

function Row({ label, value, onEdit }: { label: string; value: string; onEdit?: () => void }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-signal/20 py-3 last:border-0">
      <div className="min-w-0 break-words">
        <p className="font-mono text-[9px] uppercase tracking-widest text-blush/60">{label}</p>
        <p className="font-medium text-blush">{value || "—"}</p>
      </div>
      {onEdit && (
        <button type="button" onClick={onEdit} aria-label={`Edit ${label.toLowerCase()}`} className="text-xs text-blush/60 underline hover:text-blush">
          Edit
        </button>
      )}
    </div>
  );
}

function Confirmation({ name, email, code }: { name: string; email: string; code: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <SectionLabel>Registration received</SectionLabel>
      <h2 className="font-display text-5xl font-extrabold uppercase leading-none text-blush sm:text-6xl">
        You&apos;re on the list, {name.split(" ")[0]}.
      </h2>
      <p className="text-blush/80">
        We&apos;ve sent a confirmation to <span className="text-blush">{email}</span>. Your match&apos;s
        code name arrives with your wristband on the night.
      </p>
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, type: "spring" }}>
        <CodeBand label="Your code name" code={code} tone="signal" />
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, type: "spring" }}>
        <CodeBand label="The band to find" code="??????-??" tone="light" />
      </motion.div>
      <p className="font-mono text-[10px] uppercase tracking-widest text-blush/50">
        Draft preview: nothing was saved, charged or emailed.
      </p>
      <Link href="/" className="inline-block text-sm text-blush/70 underline hover:text-blush">
        Back to home
      </Link>
    </motion.div>
  );
}

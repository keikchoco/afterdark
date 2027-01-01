"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { CodeBand } from "../ui/CodeBand";
import { SectionLabel } from "../ui/SectionLabel";
import { Checkbox, Choices, Field, Scale } from "./fields";

// DRAFT: nothing is saved or charged yet. Submitting generates a mock code name.

type Data = {
  name: string;
  email: string;
  phone: string;
  dob: string;
  interests: string[];
  weekend: string[];
  traits: Record<string, number>;
  matchWith: string[];
  agreeTerms: boolean;
  agreeAge: boolean;
};

const initial: Data = {
  name: "",
  email: "",
  phone: "",
  dob: "",
  interests: [],
  weekend: [],
  traits: { social: 3, plans: 3, talk: 3 },
  matchWith: [],
  agreeTerms: false,
  agreeAge: false,
};

const STEPS = ["Your details", "About you", "Your match", "Review"];
const MIN_AGE = 18; // TODO: set to the legal drinking age where the event runs

const INTERESTS = ["Music", "Film", "Sport", "Gaming", "Art", "Travel", "Food", "Books", "Fashion", "Tech", "Outdoors", "Comedy"];
const TRAITS = [
  { key: "social", left: "Quiet night in", right: "Life of the party" },
  { key: "plans", left: "Planner", right: "Spontaneous" },
  { key: "talk", left: "Deep talks", right: "Banter" },
];

function age(dob: string) {
  const d = new Date(dob);
  const now = new Date();
  let a = now.getFullYear() - d.getFullYear();
  if (now < new Date(now.getFullYear(), d.getMonth(), d.getDate())) a--;
  return a;
}

function validate(step: number, d: Data) {
  const e: Partial<Record<keyof Data, string>> = {};
  if (step === 0) {
    if (!d.name.trim()) e.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(d.email)) e.email = "Enter a valid email.";
    if (d.phone.replace(/\D/g, "").length < 7) e.phone = "Enter a valid phone number.";
    if (!d.dob) e.dob = "Enter your date of birth.";
    else if (age(d.dob) < MIN_AGE) e.dob = `You must be ${MIN_AGE} or over to attend.`;
  }
  if (step === 1) {
    if (d.interests.length < 3) e.interests = "Pick at least 3.";
    if (!d.weekend.length) e.weekend = "Pick one.";
  }
  if (step === 2 && !d.matchWith.length) e.matchWith = "Pick at least one.";
  if (step === 3) {
    if (!d.agreeTerms) e.agreeTerms = "You need to agree to continue.";
    if (!d.agreeAge) e.agreeAge = "Please confirm.";
  }
  return e;
}

function mockCode() {
  const words = ["VELVET", "ORBIT", "EMBER", "NEON", "ROUGE", "ECHO", "COMET", "LUNAR"];
  const w = words[Math.floor(Math.random() * words.length)];
  return `${w}-${String(Math.floor(Math.random() * 90) + 10)}`;
}

export function RegisterFlow() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [data, setData] = useState<Data>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof Data, string>>>({});
  const [code, setCode] = useState<string | null>(null);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const go = (to: number) => {
    if (to > step) {
      const e = validate(step, data);
      if (Object.keys(e).length) return setErrors(e);
    }
    setDir(to > step ? 1 : -1);
    setStep(to);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = () => {
    const e = validate(3, data);
    if (Object.keys(e).length) return setErrors(e);
    setCode(mockCode());
  };

  if (code) return <Confirmation name={data.name} email={data.email} code={code} />;

  return (
    <div>
      {/* Progress */}
      <ol className="mb-10 grid grid-cols-4 gap-2">
        {STEPS.map((s, i) => (
          <li key={s}>
            <div className="h-1 overflow-hidden bg-signal/20">
              <motion.div
                className="h-full bg-signal"
                initial={false}
                animate={{ width: i <= step ? "100%" : "0%" }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <p className={`mt-2 hidden font-mono text-[10px] uppercase tracking-widest sm:block ${i === step ? "text-blush" : "text-blush/50"}`}>
              {String(i + 1).padStart(2, "0")} {s}
            </p>
          </li>
        ))}
      </ol>
      <p className="mb-6 font-mono text-[10px] uppercase tracking-widest text-blush/60 sm:hidden">
        Step {step + 1} of {STEPS.length} / {STEPS[step]}
      </p>

      <AnimatePresence mode="wait" custom={dir}>
        <motion.div
          key={step}
          custom={dir}
          initial={{ opacity: 0, x: dir * 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: dir * -40 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          {step === 0 && (
            <>
              <StepTitle title="Who’s coming?" sub="We’ll use this for your ticket and updates. Your match never sees it." />
              <Field label="Full name" value={data.name} onChange={(e) => set("name", e.target.value)} error={errors.name} autoComplete="name" />
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Email" type="email" value={data.email} onChange={(e) => set("email", e.target.value)} error={errors.email} autoComplete="email" />
                <Field label="Phone" type="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)} error={errors.phone} autoComplete="tel" />
              </div>
              <Field label="Date of birth" type="date" value={data.dob} onChange={(e) => set("dob", e.target.value)} error={errors.dob} />            </>
          )}

          {step === 1 && (
            <>
              <StepTitle title="Tell us about yourself" sub="This is how we find someone you’ll click with." />
              <Choices label="Interests (pick 3 or more)" options={INTERESTS} value={data.interests} onChange={(v) => set("interests", v)} multiple error={errors.interests} />
              <Choices
                label="Ideal weekend"
                options={["Out with friends", "A new adventure", "Cosy at home", "Working on a project"]}
                value={data.weekend}
                onChange={(v) => set("weekend", v)}
                error={errors.weekend}
              />
              <div className="space-y-5">
                <span className="block font-mono text-[10px] uppercase tracking-widest text-blush/70">Personality</span>
                {TRAITS.map((t) => (
                  <Scale
                    key={t.key}
                    left={t.left}
                    right={t.right}
                    value={data.traits[t.key]}
                    onChange={(v) => set("traits", { ...data.traits, [t.key]: v })}
                  />
                ))}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <StepTitle title="Who should we look for?" sub="Pick everyone you’d be happy to be matched with." />
              <Choices label="Match me with" options={["Women", "Men", "Non-binary people"]} value={data.matchWith} onChange={(v) => set("matchWith", v)} multiple error={errors.matchWith} />
            </>
          )}

          {step === 3 && (
            <>
              <StepTitle title="Check your file" sub="Make sure everything looks right." />
              <div className="bg-wine p-5">
                <SectionLabel>Access file / draft</SectionLabel>
                <Row label="Name" value={data.name} onEdit={() => go(0)} />
                <Row label="Email" value={data.email} onEdit={() => go(0)} />
                <Row label="Phone" value={data.phone} onEdit={() => go(0)} />
                <Row label="Interests" value={data.interests.join(", ")} onEdit={() => go(1)} />
                <Row label="Ideal weekend" value={data.weekend[0]} onEdit={() => go(1)} />
                <Row label="Match me with" value={data.matchWith.join(", ")} onEdit={() => go(2)} />
                <Row label="Ticket" value="1 × Valentine’s night entry — price TBA" />
              </div>
              <Checkbox checked={data.agreeTerms} onChange={(v) => set("agreeTerms", v)} error={errors.agreeTerms}>
                I agree to the <Link href="/terms" target="_blank">terms &amp; conditions</Link> and{" "}
                <Link href="/privacy" target="_blank">privacy policy</Link>.
              </Checkbox>
              <Checkbox checked={data.agreeAge} onChange={(v) => set("agreeAge", v)} error={errors.agreeAge}>
                I&apos;ll bring valid photo ID showing I&apos;m {MIN_AGE} or over.
              </Checkbox>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-10 flex items-center justify-between gap-4 border-t border-signal/20 pt-6">
        {step > 0 ? (
          <button type="button" onClick={() => go(step - 1)} className="text-sm text-blush/70 hover:text-blush">
            ← Back
          </button>
        ) : (
          <span />
        )}
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={step === 3 ? submit : () => go(step + 1)}
          className="rounded-sm bg-signal px-5 py-3 text-sm font-semibold text-blush hover:bg-[#f04652]"
        >
          {step === 3 ? "Reserve my spot →" : "Continue →"}
        </motion.button>
      </div>
    </div>
  );
}

function StepTitle({ title, sub }: { title: string; sub: string }) {
  return (
    <div>
      <h2 className="font-display text-4xl font-extrabold uppercase leading-none text-blush sm:text-5xl">{title}</h2>
      <p className="mt-2 text-blush/70">{sub}</p>
    </div>
  );
}

function Row({ label, value, onEdit }: { label: string; value: string; onEdit?: () => void }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-signal/20 py-3 last:border-0">
      <div>
        <p className="font-mono text-[9px] uppercase tracking-widest text-blush/60">{label}</p>
        <p className="font-medium text-blush">{value || "—"}</p>
      </div>
      {onEdit && (
        <button type="button" onClick={onEdit} className="text-xs text-blush/60 underline hover:text-blush">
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

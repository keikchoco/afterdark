export type Data = {
  name: string;
  email: string;
  phone: string;
  dob: string;
  gender: string[];
  interests: string[];
  weekend: string[];
  traits: Record<string, number>;
  matchWith: string[];
  agreeTerms: boolean;
  agreeAge: boolean;
};

export type Errors = Partial<Record<keyof Data, string>>;

export const initial: Data = {
  name: "",
  email: "",
  phone: "",
  dob: "",
  gender: [],
  interests: [],
  weekend: [],
  traits: {},
  matchWith: [],
  agreeTerms: false,
  agreeAge: false,
};

export const MIN_AGE = 18; // TODO: set to the legal drinking age where the event runs

type Base = { id: string; section: string; title: string; sub?: string; summary: string };

export type Question = Base &
  (
    | { kind: "text"; field: "name" | "email" | "phone" | "dob"; label: string; type: string; autoComplete?: string }
    | { kind: "choice"; field: "gender" | "interests" | "weekend" | "matchWith"; label: string; options: string[]; multiple?: boolean }
    | { kind: "scale"; field: "traits"; left: string; right: string }
  );

/** One entry per card, in the order they are dealt. */
export const QUESTIONS: Question[] = [
  { id: "name", kind: "text", field: "name", section: "Your details", title: "What’s your name?", sub: "For your ticket. Your match never sees it.", label: "Full name", type: "text", autoComplete: "name", summary: "Name" },
  { id: "email", kind: "text", field: "email", section: "Your details", title: "Where do we send your ticket?", sub: "We’ll use this for your ticket and updates.", label: "Email", type: "email", autoComplete: "email", summary: "Email" },
  { id: "phone", kind: "text", field: "phone", section: "Your details", title: "What’s your number?", sub: "For updates about the night. Your match never sees it.", label: "Phone", type: "tel", autoComplete: "tel", summary: "Phone" },
  { id: "dob", kind: "text", field: "dob", section: "Your details", title: "When were you born?", sub: `You must be ${MIN_AGE} or over to attend.`, label: "Date of birth", type: "date", autoComplete: "bday", summary: "Date of birth" },
  { id: "gender", kind: "choice", field: "gender", section: "About you", title: "I am…", sub: "So we can match you both ways.", label: "Pick one", options: ["Woman", "Man", "Non-binary"], summary: "I am" },
  { id: "interests", kind: "choice", field: "interests", section: "About you", title: "What are you into?", sub: "This is how we find someone you’ll click with.", label: "Pick 3 or more", options: ["Music", "Film", "Sport", "Gaming", "Art", "Travel", "Food", "Books", "Fashion", "Tech", "Outdoors", "Comedy"], multiple: true, summary: "Interests" },
  { id: "weekend", kind: "choice", field: "weekend", section: "About you", title: "Your ideal weekend?", label: "Pick one", options: ["Out with friends", "A new adventure", "Cosy at home", "Working on a project"], summary: "Ideal weekend" },
  { id: "social", kind: "scale", field: "traits", section: "Personality", title: "How do you spend a Friday?", left: "Quiet night in", right: "Life of the party", summary: "Friday night" },
  { id: "plans", kind: "scale", field: "traits", section: "Personality", title: "Plan it or wing it?", left: "Planner", right: "Spontaneous", summary: "Planning" },
  { id: "talk", kind: "scale", field: "traits", section: "Personality", title: "What’s your kind of chat?", left: "Deep talks", right: "Banter", summary: "Conversation" },
  { id: "matchWith", kind: "choice", field: "matchWith", section: "Your match", title: "Who should we look for?", sub: "Pick everyone you’d be happy to be matched with.", label: "Match me with", options: ["Women", "Men", "Non-binary people"], multiple: true, summary: "Match me with" },
];

/** Tapping an answer on these cards is enough to move on. */
export const isSingleTap = (q: Question) => q.kind === "scale" || (q.kind === "choice" && !q.multiple);

function age(dob: string) {
  const d = new Date(dob);
  const now = new Date();
  let a = now.getFullYear() - d.getFullYear();
  if (now < new Date(now.getFullYear(), d.getMonth(), d.getDate())) a--;
  return a;
}

/** Error message for one question, or undefined when its answer is fine. */
export function questionError(q: Question, d: Data): string | undefined {
  switch (q.id) {
    case "name":
      return d.name.trim() ? undefined : "Enter your name.";
    case "email":
      return /^\S+@\S+\.\S+$/.test(d.email.trim()) ? undefined : "Enter a valid email.";
    case "phone":
      return d.phone.replace(/\D/g, "").length >= 7 ? undefined : "Enter a valid phone number.";
    case "dob":
      if (!d.dob) return "Enter your date of birth.";
      return age(d.dob) < MIN_AGE ? `You must be ${MIN_AGE} or over to attend.` : undefined;
    case "interests":
      return d.interests.length >= 3 ? undefined : "Pick at least 3.";
    case "matchWith":
      return d.matchWith.length ? undefined : "Pick at least one.";
  }
  if (q.kind === "scale") return d.traits[q.id] ? undefined : "Pick one.";
  return d[q.field].length ? undefined : "Pick one.";
}

/** An answer as shown on the review card. */
export function answerText(q: Question, d: Data): string {
  if (q.kind === "scale") {
    const v = d.traits[q.id];
    if (!v) return "";
    return ["", q.left, `Leaning ${q.left.toLowerCase()}`, "Somewhere in between", `Leaning ${q.right.toLowerCase()}`, q.right][v];
  }
  if (q.kind === "choice") return d[q.field].join(", ");
  if (q.field === "dob" && d.dob) return d.dob.split("-").reverse().join(" / ");
  return d[q.field];
}

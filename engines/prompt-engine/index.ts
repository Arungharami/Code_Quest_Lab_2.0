/**
 * Prompt Power Studio: deterministic instruction checks and fictional AI replies.
 * No live AI model is called and nothing typed here leaves the device.
 */
export interface PromptCheck {
  id: "task" | "topic" | "audience" | "length" | "privacy";
  ok: boolean;
  label: string;
  tip: string;
}

const TASK_VERBS = ["write", "draw", "list", "explain", "make", "describe", "create", "tell", "plan", "design", "summarize", "give", "suggest", "name"];
const AUDIENCE = /\b(for|to)\s+(\w+\s+){0,3}(kids|children|visitors|class|classmates|students|readers|friends|famil(y|ies)|grown-?ups|parents|teachers|robots?|people|everyone|explorers|audience|players)\b/i;
const LENGTH = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten)\s+(sentences?|lines?|words?|bullet points?|steps?|ideas?|items?|paragraphs?)\b|\b(short|brief)\b/i;

export interface PrivacyFlag {
  kind: "email" | "phone" | "address" | "password" | "full-name" | "school" | "birthday";
  message: string;
}

export function privacyFlags(text: string): PrivacyFlag[] {
  const flags: PrivacyFlag[] = [];
  if (/[\w.+-]+@[\w-]+\.[\w.]+/.test(text)) flags.push({ kind: "email", message: "This looks like an email address. Keep it private." });
  if (/(\+?\d[\d\s().-]{6,}\d)/.test(text)) flags.push({ kind: "phone", message: "This looks like a phone number. Keep it private." });
  if (/\b\d+\s+\w+\s+(street|st|road|rd|avenue|ave|lane|ln|drive|dr|court|way)\b/i.test(text))
    flags.push({ kind: "address", message: "This looks like a home address. Keep it private." });
  if (/\bpass(word|code)\b/i.test(text)) flags.push({ kind: "password", message: "Never share a password with any app or AI." });
  if (/\bmy (full )?name is\b|\bi am called\b/i.test(text)) flags.push({ kind: "full-name", message: "You don't need your real name here. Use a made-up character instead." });
  if (/\b(my school|i go to)\b/i.test(text)) flags.push({ kind: "school", message: "Your school's name is private information." });
  if (/\b(my birthday|i was born)\b/i.test(text)) flags.push({ kind: "birthday", message: "Your birthday is private information." });
  return flags;
}

export function checkPrompt(text: string): { checks: PromptCheck[]; score: number; flags: PrivacyFlag[] } {
  const t = text.trim();
  const words = t.toLowerCase().match(/[a-z']+/g) ?? [];
  const flags = privacyFlags(t);
  const checks: PromptCheck[] = [
    {
      id: "task",
      ok: words.some((w) => TASK_VERBS.includes(w)),
      label: "Says what to do",
      tip: "Start with an action word like write, list, draw or explain.",
    },
    {
      id: "topic",
      ok: words.filter((w) => w.length > 3).length >= 3,
      label: "Names the topic and details",
      tip: "Add what it is about and the important details.",
    },
    { id: "audience", ok: AUDIENCE.test(t), label: "Says who it is for", tip: "Add who will read it, like 'for visitors' or 'for my class'." },
    { id: "length", ok: LENGTH.test(t), label: "Gives a length or format", tip: "Say how long: 'two sentences', 'three bullet points'." },
    { id: "privacy", ok: flags.length === 0, label: "Keeps private information private", tip: "Remove personal details. Use made-up names and places." },
  ];
  return { checks, score: checks.filter((c) => c.ok).length, flags };
}

export interface BuilderFields {
  task: string;
  topic: string;
  audience: string;
  length: string;
  tone: string;
}

export function buildPrompt(f: BuilderFields): string {
  const parts = [`${f.task} ${f.topic}`.trim()];
  if (f.audience) parts.push(`for ${f.audience}`);
  let s = parts.join(" ");
  if (f.length) s += `. Keep it to ${f.length}`;
  if (f.tone) s += `. Make it ${f.tone}`;
  return s.replace(/\s+/g, " ").trim() + ".";
}

/** Fictional, deterministic reply. Clearer prompts get closer replies, and replies can contain mistakes to check. */
export function fictionalReply(f: BuilderFields): { reply: string; note: string } {
  const filled = [f.task, f.topic, f.audience, f.length].filter(Boolean).length;
  if (filled <= 1) return { reply: "Here is something! Robots are fun. The end.", note: "The instruction was unclear, so the pretend AI guessed." };
  const sentences = /two/.test(f.length) ? 2 : /three/.test(f.length) ? 3 : 2;
  const base = [
    `Welcome to the ${f.topic || "lab"}!`,
    `This message is ${f.audience ? `for ${f.audience}` : "for everyone"}${f.tone ? ` and it is ${f.tone}` : ""}.`,
    "Please check every fact before you share it.",
  ];
  return {
    reply: base.slice(0, sentences).join(" "),
    note: "This reply is fictional and was made by simple rules on this page, not by a real AI.",
  };
}

// ---------- fact-check, privacy sort and responsibility scenarios ----------
export interface FactClaim {
  id: string;
  claim: string;
  correct: boolean;
  fix: string;
}
export const FACT_CLAIMS: FactClaim[] = [
  { id: "f1", claim: "A spider has eight legs.", correct: true, fix: "Correct." },
  { id: "f2", claim: "Water freezes at 50 °C.", correct: false, fix: "Water freezes at 0 °C (32 °F) at normal pressure." },
  { id: "f3", claim: "7 × 8 = 54.", correct: false, fix: "7 × 8 = 56." },
  { id: "f4", claim: "The Sun is a star.", correct: true, fix: "Correct." },
  { id: "f5", claim: "A square has five sides.", correct: false, fix: "A square has four equal sides." },
];

export interface PrivacyItem {
  id: string;
  text: string;
  private: boolean;
  why: string;
}
export const PRIVACY_ITEMS: PrivacyItem[] = [
  { id: "p1", text: "A password", private: true, why: "Passwords protect accounts. Only share with a trusted adult." },
  { id: "p2", text: "A made-up robot name", private: false, why: "Invented details are safe for pretend tasks." },
  { id: "p3", text: "Your home address", private: true, why: "An address shows where someone lives." },
  { id: "p4", text: "A fictional planet", private: false, why: "Fiction is safe to share." },
  { id: "p5", text: "A photo of your face", private: true, why: "Photos can identify a person." },
  { id: "p6", text: "Your favourite colour for a story character", private: false, why: "A general preference about a character does not identify you." },
  { id: "p7", text: "Your school's name", private: true, why: "A school name can help someone find you." },
];

export interface Scenario {
  id: string;
  situation: string;
  options: { text: string; best: boolean; feedback: string }[];
}
export const SCENARIOS: Scenario[] = [
  {
    id: "s1",
    situation: "A pretend AI gives you a full answer to your maths homework.",
    options: [
      { text: "Copy it and hand it in.", best: false, feedback: "Then you don't learn the skill, and the answer might be wrong." },
      { text: "Work it out yourself, then use the AI to check your thinking with an adult.", best: true, feedback: "Great: you learn and you check." },
    ],
  },
  {
    id: "s2",
    situation: "A pretend AI says a storm is coming tomorrow but gives no source.",
    options: [
      { text: "Check a trusted weather source or ask an adult.", best: true, feedback: "Yes: check claims with reliable evidence." },
      { text: "Tell everyone right away.", best: false, feedback: "AI can be confidently wrong. Check first." },
    ],
  },
  {
    id: "s3",
    situation: "A pretend AI suggests posting a classmate's photo.",
    options: [
      { text: "Post it because the AI suggested it.", best: false, feedback: "People decide, not AI. Sharing photos needs permission." },
      { text: "Don't share it, and ask a trusted adult.", best: true, feedback: "Right: respect privacy and ask for help." },
    ],
  },
];

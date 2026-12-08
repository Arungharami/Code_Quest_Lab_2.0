"use client";
import { useEffect, useState } from "react";
import { Check, ShieldAlert, X } from "lucide-react";
import { type BuilderFields, FACT_CLAIMS, PRIVACY_ITEMS, SCENARIOS, buildPrompt, checkPrompt, fictionalReply } from "@/engines/prompt-engine";
import { completeTask, update } from "@/lib/progress";
import { Callout } from "@/components/ui";
import { Tabs } from "./Tabs";

const done = (id: string) => update((s) => completeTask(s, id));

export function PromptLab() {
  return (
    <div className="space-y-6">
      <Callout title="No real AI here" t="solar" icon={<ShieldAlert size={18} aria-hidden />}>
        Everything in this studio is a simulation that runs on your device. Replies are fictional and made by simple rules. Nothing you type is saved or sent anywhere. Use made-up names and places, never your own details.
      </Callout>
      <Tabs
        label="Prompt studio activities"
        tabs={[
          { id: "check", label: "Prompt checker", content: <Checker /> },
          { id: "build", label: "Prompt builder", content: <Builder /> },
          { id: "facts", label: "Fact-check", content: <FactCheck /> },
          { id: "privacy", label: "Privacy sort", content: <PrivacySort /> },
          { id: "responsible", label: "Responsible AI", content: <Responsible /> },
        ]}
      />
    </div>
  );
}

function Checker() {
  const [text, setText] = useState("Write something.");
  const r = checkPrompt(text);
  useEffect(() => {
    if (r.score === 5) done("prompt:clear");
  }, [r.score]);
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div>
        <label htmlFor="prompt" className="font-display font-semibold">
          Byte needs a sign for the lab door. Improve this instruction:
        </label>
        <textarea id="prompt" value={text} onChange={(e) => setText(e.target.value.slice(0, 300))} rows={5} className="mt-2 w-full rounded-xl border-2 border-line bg-surface p-3" autoComplete="off" spellCheck />
        <p className="text-sm text-muted">{text.length}/300 characters. Not saved.</p>
      </div>
      <div>
        <p className="font-display text-xl font-bold" aria-live="polite">
          Clarity checks: {r.score}/5
        </p>
        <ul className="mt-2 space-y-2">
          {r.checks.map((c) => (
            <li key={c.id} className="flex items-start gap-2">
              {c.ok ? <Check className="mt-1 shrink-0 text-lime-ink" aria-hidden /> : <X className="mt-1 shrink-0 text-solar-ink" aria-hidden />}
              <span>
                <strong>{c.label}</strong>
                <span className="sr-only">{c.ok ? ": done" : ": missing"}</span>
                {!c.ok && <span className="block text-muted">{c.tip}</span>}
              </span>
            </li>
          ))}
        </ul>
        {r.flags.map((f) => (
          <p key={f.kind} className="mt-2 font-semibold text-solar-ink" role="alert">
            🔒 {f.message}
          </p>
        ))}
        <p className="mt-3 text-sm text-muted">Clear prompts help, but even a perfect prompt cannot guarantee a correct answer. Always check.</p>
      </div>
    </div>
  );
}

const EMPTY_FIELDS: BuilderFields = { task: "Write", topic: "", audience: "", length: "", tone: "" };
function Builder() {
  const [f, setF] = useState<BuilderFields>(EMPTY_FIELDS);
  const [reply, setReply] = useState<ReturnType<typeof fictionalReply> | null>(null);
  const set = (k: keyof BuilderFields, v: string) => (setF((x) => ({ ...x, [k]: v })), setReply(null));
  const field = (k: keyof BuilderFields, label: string, options: string[]) => (
    <label className="block">
      <span className="font-semibold">{label}</span>
      <select value={f[k]} onChange={(e) => set(k, e.target.value)} className="mt-1 block min-h-11 w-full rounded-xl border-2 border-line bg-surface px-2">
        <option value="">(leave out)</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="grid gap-3 sm:grid-cols-2">
        {field("task", "Task", ["Write", "List", "Explain", "Describe"])}
        {field("topic", "Topic", ["a sign about keeping the lab tidy", "an announcement for the robot fair", "a story about a turtle and a lost key", "facts about the Moon"])}
        {field("audience", "Audience", ["lab visitors", "my class", "younger explorers"])}
        {field("length", "Length", ["two sentences", "three sentences", "three bullet points"])}
        {field("tone", "Tone", ["friendly", "funny", "calm"])}
      </div>
      <div className="space-y-3">
        <p className="font-display font-semibold">Your prompt</p>
        <p className="rounded-xl border border-line bg-surface p-3 font-mono">{buildPrompt(f)}</p>
        <button type="button" onClick={() => setReply(fictionalReply(f))} className="min-h-11 rounded-xl bg-cyan px-4 font-display font-semibold text-navy">
          Show a fictional reply
        </button>
        {reply && (
          <div aria-live="polite" className="rounded-xl border-2 border-solar-ink bg-surface p-3">
            <p className="text-sm font-semibold text-solar-ink">FICTIONAL REPLY (simulation)</p>
            <p className="mt-1">{reply.reply}</p>
            <p className="mt-2 text-sm text-muted">{reply.note} Does it follow every part of your prompt? Check it like a detective.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function FactCheck() {
  const [marks, setMarks] = useState<Record<string, boolean>>({});
  const all = FACT_CLAIMS.every((c) => marks[c.id] === c.correct);
  useEffect(() => {
    if (all) done("prompt:facts");
  }, [all]);
  return (
    <div className="space-y-3">
      <p className="text-lg">A pretend AI wrote these claims confidently. Which are correct? Check with what you know or a reliable book.</p>
      <ul className="space-y-2">
        {FACT_CLAIMS.map((c) => {
          const m = marks[c.id];
          return (
            <li key={c.id} className="rounded-xl border border-line bg-surface p-3">
              <p className="font-semibold">“{c.claim}”</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {[true, false].map((v) => (
                  <button key={String(v)} type="button" aria-pressed={m === v} onClick={() => setMarks((x) => ({ ...x, [c.id]: v }))} className={`min-h-11 rounded-xl border-2 px-3 font-semibold ${m === v ? "border-cyan-ink bg-cyan/15" : "border-line"}`}>
                    {v ? "Correct" : "Incorrect"}
                  </button>
                ))}
              </div>
              {m !== undefined && (
                <p className={`mt-2 ${m === c.correct ? "text-lime-ink" : "text-solar-ink"}`} aria-live="polite">
                  {m === c.correct ? (c.correct ? "Yes, this one is right." : `Good catch! ${c.fix}`) : "Look again. Is this really true?"}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function PrivacySort() {
  const [sorted, setSorted] = useState<Record<string, boolean>>({});
  const all = PRIVACY_ITEMS.every((i) => sorted[i.id] === i.private);
  useEffect(() => {
    if (all) done("prompt:privacy");
  }, [all]);
  return (
    <div className="space-y-3">
      <p className="text-lg">Sort each card. Keep it private, or OK for a made-up task? (These are examples. Don&apos;t type your own details anywhere.)</p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {PRIVACY_ITEMS.map((i) => {
          const v = sorted[i.id];
          return (
            <li key={i.id} className="rounded-xl border border-line bg-surface p-3">
              <p className="font-semibold">{i.text}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" aria-pressed={v === true} onClick={() => setSorted((s) => ({ ...s, [i.id]: true }))} className={`min-h-11 rounded-xl border-2 px-3 font-semibold ${v === true ? "border-cyan-ink bg-cyan/15" : "border-line"}`}>
                  🔒 Keep private
                </button>
                <button type="button" aria-pressed={v === false} onClick={() => setSorted((s) => ({ ...s, [i.id]: false }))} className={`min-h-11 rounded-xl border-2 px-3 font-semibold ${v === false ? "border-cyan-ink bg-cyan/15" : "border-line"}`}>
                  ✏ OK for fiction
                </button>
              </div>
              {v !== undefined && <p className={`mt-2 text-sm ${v === i.private ? "text-lime-ink" : "text-solar-ink"}`}>{v === i.private ? i.why : "Think again: could this help someone find or identify a real person?"}</p>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Responsible() {
  const [picks, setPicks] = useState<Record<string, number>>({});
  const all = SCENARIOS.every((s) => s.options[picks[s.id] ?? -1]?.best);
  useEffect(() => {
    if (all) done("prompt:responsible");
  }, [all]);
  return (
    <div className="space-y-3">
      <p className="text-lg">People decide how to use AI. Choose the safest next step.</p>
      {SCENARIOS.map((s) => (
        <fieldset key={s.id} className="rounded-xl border border-line bg-surface p-3">
          <legend className="px-1 font-semibold">{s.situation}</legend>
          <div className="mt-1 flex flex-col gap-2">
            {s.options.map((o, i) => (
              <label key={i} className="flex min-h-11 items-center gap-2 rounded-lg border border-line px-3">
                <input type="radio" name={s.id} checked={picks[s.id] === i} onChange={() => setPicks((p) => ({ ...p, [s.id]: i }))} className="h-5 w-5 accent-[#22d3ee]" />
                {o.text}
              </label>
            ))}
          </div>
          {picks[s.id] !== undefined && <p className={`mt-2 text-sm ${s.options[picks[s.id]!]!.best ? "text-lime-ink" : "text-solar-ink"}`}>{s.options[picks[s.id]!]!.feedback}</p>}
        </fieldset>
      ))}
    </div>
  );
}

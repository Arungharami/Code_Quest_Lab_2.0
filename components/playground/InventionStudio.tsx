"use client";
import { useEffect, useState } from "react";
import { CheckCircle2, Circle, Printer, XCircle } from "lucide-react";
import { type Category, OBJECTIVES, PARTS, checkDesign } from "@/engines/invention-engine";
import { completeTask, update } from "@/lib/progress";
import { Button, Callout } from "@/components/ui";
import { Byte } from "@/components/brand/Byte";

const CATS: { id: Category; label: string }[] = [
  { id: "body", label: "Body" },
  { id: "sensor", label: "Sensors and inputs" },
  { id: "mover", label: "Movers" },
  { id: "controller", label: "Control" },
  { id: "output", label: "Outputs" },
  { id: "power", label: "Power" },
  { id: "safety", label: "Safety" },
];

const ICON: Record<Category, string> = { body: "▭", sensor: "◉", mover: "⚙", controller: "▦", output: "✦", power: "⚡", safety: "⛔" };

export function InventionStudio() {
  const [objId, setObjId] = useState(OBJECTIVES[0]!.id);
  const [parts, setParts] = useState<string[]>([]);
  const [tested, setTested] = useState(false);
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const obj = OBJECTIVES.find((o) => o.id === objId)!;
  const result = checkDesign(obj, parts);
  useEffect(() => {
    if (tested && result.ready) update((s) => completeTask(s, `invent:${obj.id}`));
  }, [tested, result.ready, obj.id]);
  const toggle = (id: string) => (setParts((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id])), setTested(false));

  return (
    <div className="space-y-6">
      <Callout title="Concept designs only" t="solar">
        These are pretend designs for learning how engineers think. They are not instructions for building real electrical devices. Ask a trusted adult before building anything.
      </Callout>
      <fieldset>
        <legend className="font-display text-xl font-bold">1. Choose a design challenge</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {OBJECTIVES.map((o) => (
            <label key={o.id} className={`flex cursor-pointer flex-col rounded-2xl border-2 p-3 ${o.id === objId ? "border-lime-ink bg-lime/10" : "border-line bg-surface"}`}>
              <span className="flex items-center gap-2 font-semibold">
                <input type="radio" name="objective" checked={o.id === objId} onChange={() => (setObjId(o.id), setParts([]), setTested(false))} className="h-5 w-5 accent-[#a3e635]" />
                {o.title}
              </span>
              <span className="mt-1 text-sm text-muted">{o.need}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <section aria-labelledby="parts-title">
          <h2 id="parts-title" className="font-display text-xl font-bold">
            2. Pick parts
          </h2>
          <div className="mt-3 space-y-3">
            {CATS.map((c) => (
              <fieldset key={c.id}>
                <legend className="text-sm font-semibold uppercase tracking-wider text-muted">{c.label}</legend>
                <div className="mt-1 flex flex-wrap gap-2">
                  {PARTS.filter((p) => p.category === c.id).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      aria-pressed={parts.includes(p.id)}
                      onClick={() => toggle(p.id)}
                      title={p.description}
                      className={`min-h-11 rounded-xl border-2 px-3 text-left ${parts.includes(p.id) ? "border-lime-ink bg-lime/15" : "border-line bg-surface"}`}
                    >
                      <span className="font-semibold">
                        <span aria-hidden>{ICON[p.category]} </span>
                        {p.name}
                      </span>
                      <span className="block text-xs text-muted">{p.description}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
        </section>

        <section aria-labelledby="canvas-title" className="space-y-4">
          <h2 id="canvas-title" className="font-display text-xl font-bold">
            3. Your invention
          </h2>
          <div className="grid-bg relative min-h-56 rounded-2xl border-2 border-dashed border-line bg-surface p-4">
            {parts.length === 0 ? (
              <div className="flex items-center gap-3 text-muted">
                <Byte size={60} expression="thinking" title="" /> Choose parts to place them on the invention canvas.
              </div>
            ) : (
              <ul className="flex flex-wrap gap-2" aria-label="Parts in your design">
                {parts.map((id) => {
                  const p = PARTS.find((x) => x.id === id)!;
                  return (
                    <li key={id} className="rounded-xl border border-line bg-bg px-3 py-2 text-sm">
                      <span aria-hidden className="mr-1 text-lg">
                        {ICON[p.category]}
                      </span>
                      {p.name}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
          <ul className="space-y-1">
            {result.requirements.map((r) => (
              <li key={r.capability} className="flex items-start gap-2 text-sm">
                {r.met ? <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-lime-ink" aria-hidden /> : <Circle size={18} className="mt-0.5 shrink-0 text-muted" aria-hidden />}
                <span>
                  <span className="sr-only">{r.met ? "Met: " : "Not yet: "}</span>
                  {r.why}
                </span>
              </li>
            ))}
          </ul>
          {result.notes.map((n) => (
            <p key={n} className="text-sm text-solar-ink">
              {n}
            </p>
          ))}
          <Button onClick={() => setTested(true)}>4. Run the test scenarios</Button>
          {tested && (
            <div aria-live="polite" className="space-y-2">
              {result.scenarios.map((s) => (
                <div key={s.id} className={`rounded-xl border-2 p-3 ${s.passed ? "border-lime-ink" : "border-solar-ink"}`}>
                  <p className="flex items-center gap-2 font-semibold">
                    {s.passed ? <CheckCircle2 size={18} className="text-lime-ink" aria-hidden /> : <XCircle size={18} className="text-solar-ink" aria-hidden />}
                    {s.passed ? "Pass" : "Not yet"}: {s.situation}
                  </p>
                  <p className="text-sm text-muted">{s.passed ? s.pass : `${s.fail} Missing: ${s.missing.join(", ")}.`}</p>
                </div>
              ))}
              {result.ready && <p className="font-semibold text-lime-ink">Every test passes. Real engineers would now test with real people and keep improving.</p>}
            </div>
          )}
        </section>
      </div>

      <section aria-labelledby="plan-title" className="rounded-2xl border border-line bg-surface p-4">
        <h2 id="plan-title" className="font-display text-xl font-bold">
          5. Reflect and print your invention plan
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="font-semibold">Invention name (make one up)</span>
            <input value={name} onChange={(e) => setName(e.target.value.slice(0, 40))} className="mt-1 block min-h-11 w-full rounded-xl border-2 border-line bg-surface px-3" />
          </label>
          <label className="block">
            <span className="font-semibold">{obj.reflection[0]}</span>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value.slice(0, 300))} rows={2} className="mt-1 block w-full rounded-xl border-2 border-line bg-surface p-2" />
          </label>
        </div>
        <p className="mt-2 text-sm text-muted">Not saved anywhere. Print it to keep it.</p>
        <Button variant="secondary" className="mt-3" onClick={() => window.print()}>
          <Printer size={18} aria-hidden /> Print invention plan
        </Button>
        <div className="hidden print:block">
          <h2>{name || "My invention"}: {obj.title}</h2>
          <p>Need: {obj.need}</p>
          <p>Parts: {parts.map((id) => PARTS.find((p) => p.id === id)!.name).join(", ") || "none yet"}</p>
          <p>Tests passed: {result.scenarios.filter((s) => s.passed).length} of {result.scenarios.length}</p>
          <p>
            {obj.reflection[0]} {notes}
          </p>
          <p>{obj.reflection[1]} ______________________________</p>
          <p>Concept design for learning. Not engineering-certified hardware.</p>
        </div>
      </section>
    </div>
  );
}

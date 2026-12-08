"use client";
import { Printer } from "lucide-react";
import type { ReactNode } from "react";
import { Byte } from "@/components/brand/Byte";
import { MISSIONS } from "@/content/public-missions/missions";

function print(sheet: string) {
  document.body.dataset.printSheet = sheet;
  const done = () => {
    delete document.body.dataset.printSheet;
    window.removeEventListener("afterprint", done);
  };
  window.addEventListener("afterprint", done);
  window.print();
}

function Sheet({ id, title, desc, children }: { id: string; title: string; desc: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`sheet-${id}`} className="space-y-3">
      <div className="print-hide flex flex-wrap items-center gap-3">
        <h2 id={`sheet-${id}`} className="text-2xl font-bold">
          {title}
        </h2>
        <button type="button" onClick={() => print(id)} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-cyan px-4 font-display font-semibold text-navy">
          <Printer size={18} aria-hidden /> Print this sheet
        </button>
      </div>
      <p className="print-hide text-muted">{desc}</p>
      <div data-sheet={id} className="print-sheet mx-auto max-w-[8.5in] rounded-xl border border-line bg-white p-8 text-black shadow-lg">
        {children}
      </div>
    </section>
  );
}

const Header = ({ t }: { t: string }) => (
  <div className="flex items-center justify-between border-b-2 border-black pb-2">
    <p className="font-display text-2xl font-bold">{t}</p>
    <p className="text-sm">Code Quest Lab · free practice sheet</p>
  </div>
);

export function Printables() {
  const n = 7;
  return (
    <div className="space-y-14">
      <Sheet id="grid" title="Blank robot grid" desc="Design your own lab floor: draw Byte's start, a battery and obstacles, then write a program below.">
        <Header t="My robot floor" />
        <div className="mt-4 grid grid-cols-[auto_1fr] gap-1">
          <div />
          <div className="grid grid-cols-7 text-center text-sm font-bold">
            {Array.from({ length: n }, (_, i) => (
              <span key={i}>{String.fromCharCode(65 + i)}</span>
            ))}
          </div>
          <div className="grid grid-rows-7 pr-2 text-sm font-bold">
            {Array.from({ length: n }, (_, i) => (
              <span key={i} className="grid place-items-center">
                {n - i}
              </span>
            ))}
          </div>
          <div className="grid aspect-square grid-cols-7 border-2 border-black">
            {Array.from({ length: n * n }, (_, i) => (
              <span key={i} className="border border-gray-400" />
            ))}
          </div>
        </div>
        <p className="mt-4 font-bold">My program (one arrow per box):</p>
        <div className="mt-2 grid grid-cols-10 gap-1">
          {Array.from({ length: 20 }, (_, i) => (
            <span key={i} className="relative aspect-square border-2 border-black">
              <span className="absolute left-1 top-0 text-[0.6rem]">{i + 1}</span>
            </span>
          ))}
        </div>
        <p className="mt-4">Number of moves: ________ Did it work? ________ What did I fix? ______________________</p>
      </Sheet>

      <Sheet id="plan" title="Invention plan" desc="Plan a pretend invention: the need, the parts, the rules and the tests.">
        <Header t="My invention plan" />
        {[
          "Invention name:",
          "Who does it help, and what problem does it solve?",
          "Inputs (what does it sense or notice?):",
          "Rule (IF ... THEN ...):",
          "Output (what does it do?):",
          "How can a person stop or check it?",
          "Test 1 and what would count as a failure:",
          "What I would improve next:",
        ].map((q) => (
          <div key={q} className="mt-4">
            <p className="font-bold">{q}</p>
            <div className="mt-6 border-b border-gray-500" />
          </div>
        ))}
        <div className="mt-6 h-48 border-2 border-dashed border-gray-500 p-2 text-sm">Sketch and label your design here</div>
        <p className="mt-3 text-xs">A concept design for learning. Not instructions for building real electrical devices.</p>
      </Sheet>

      <Sheet id="passport" title="Paper learning passport" desc="Draw a stamp in each box when you finish a mission. No personal details needed.">
        <Header t="Junior Code Explorer passport" />
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {MISSIONS.map((m) => (
            <div key={m.slug} className="rounded-xl border-2 border-black p-3">
              <p className="text-sm font-bold">Mission {m.number}</p>
              <p className="font-display text-lg font-bold">{m.title}</p>
              <div className="mt-2 h-24 rounded-full border-2 border-dashed border-gray-500" />
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-4">
          <Byte size={80} grayscale expression="happy" title="" />
          <div>
            <p className="font-bold">Lab Power Meter: colour a cell after each mission</p>
            <div className="mt-2 flex gap-2">
              {Array.from({ length: 6 }, (_, i) => (
                <span key={i} className="grid h-12 w-9 place-items-center border-2 border-black font-bold">
                  {i + 1}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Sheet>

      <Sheet id="cards" title="Arrow command cards" desc="Cut out the cards and use them for the human robot game. One person is Byte and follows the cards exactly.">
        <Header t="Command cards" />
        <div className="mt-6 grid grid-cols-4 gap-3">
          {["↑", "↓", "←", "→", "↑", "↓", "←", "→", "↑", "↓", "←", "→", "REPEAT 2", "REPEAT 3", "IF clear", "ELSE"].map((c, i) => (
            <div key={i} className="grid aspect-[3/4] place-items-center rounded-lg border-2 border-dashed border-black text-4xl font-bold">
              <span className={c.length > 1 ? "text-xl" : ""}>{c}</span>
            </div>
          ))}
        </div>
      </Sheet>
    </div>
  );
}

import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = { title: "Help", description: "Help with Code Quest Lab labs, progress and the book." };

const qs: [string, React.ReactNode][] = [
  ["How do I program Byte?", <>Open the <Link className="underline" href="/playground/robot-coder">Robot Coding Lab</Link>, press arrow blocks to build a program, then press Run. Use Step to go one instruction at a time.</>],
  ["How do I put blocks inside a loop?", "Add a repeat block, then press “add here” on it. New blocks go inside until you choose “back to main program”."],
  ["Byte stopped. Is that bad?", "No! Byte stops safely before a wall or puddle and tells you which step caused it. That's a clue for debugging."],
  ["How do I light a power cell?", "Finish enough practice tasks in that mission's lab, or tick “I finished this mission in my book” on the mission page."],
  ["My progress disappeared.", "Progress is saved in this browser only. It won't appear on another device or in private browsing, and clearing site data removes it."],
  ["How do I reset everything?", <>Go to the <Link className="underline" href="/passport">passport page</Link> and choose “Reset and delete progress”.</>],
  ["The 3D Byte won't load.", "Some devices don't support 3D graphics. The 2D Byte works everywhere and nothing is lost."],
  ["Where are the answers?", "In the back of the printed book. The website labs use different puzzles."],
  ["I found a mistake.", <>Thank you! See <Link className="underline" href="/book/errata">errata</Link>, and ask a grown-up to tell us.</>],
];

export default function Help() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Help" }]} eyebrow="Help desk" title="How can Byte help?" />
      <div className="mx-auto max-w-3xl space-y-2 px-4 py-10 sm:px-6">
        {qs.map(([q, a]) => (
          <details key={q} className="rounded-xl border border-line bg-surface p-4">
            <summary className="cursor-pointer font-display text-lg font-semibold">{q}</summary>
            <p className="mt-2 text-muted">{a}</p>
          </details>
        ))}
      </div>
    </>
  );
}

import { PageHeader } from "@/components/layout/PageHeader";
import { Card, Pill } from "@/components/ui";

export const metadata = { title: "Editions", description: "Paperback edition details for Code Quest Lab Volume 01." };

const A = [
  ["Format", "Paperback"],
  ["Trim size", "8.5 × 11 in (21.59 × 27.94 cm)"],
  ["Pages", "104 (target)"],
  ["Interior", "Black ink on white paper, no bleed"],
  ["Cover", "Full colour"],
  ["Ages", "8–12"],
  ["Status", "In production, not yet on sale"],
];

export default function Editions() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/book", label: "The book" }, { label: "Editions" }]} eyebrow="Formats" title="Editions">
        Honest details about each planned edition. No edition is on sale yet, and prices will be announced when the book is published.
      </PageHeader>
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:px-6 md:grid-cols-2">
        <Card>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold">Edition A: Classic paperback</h2>
            <Pill t="cyan">Primary</Pill>
          </div>
          <p className="mt-2 text-muted">Designed for pencils: clear puzzles, generous writing space, print-friendly illustrations.</p>
          <dl className="mt-4 space-y-2">
            {A.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-line pb-2 last:border-0">
                <dt className="text-muted">{k}</dt>
                <dd className="text-right font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </Card>
        <Card>
          <div className="flex items-center gap-2">
            <h2 className="text-2xl font-bold">Edition B: Full-colour collector&apos;s edition</h2>
            <Pill t="violet">Proposed</Pill>
          </div>
          <p className="mt-2 text-muted">
            A proposed premium edition with a full-colour interior and richer artwork. It is still being evaluated, including print cost and price. It may not be produced.
          </p>
          <ul className="mt-4 list-disc space-y-1 pl-5">
            <li>Same 40 activities and numbering as Edition A</li>
            <li>Full-colour mission scenes and Byte illustrations</li>
            <li>Same 8.5 × 11 in trim</li>
          </ul>
        </Card>
        <Card className="md:col-span-2">
          <h2 className="text-xl font-bold">About QR codes in the book</h2>
          <p className="mt-2 text-muted">
            Selected printed activities may include a QR code and a short printed address, such as <span className="font-mono">/activity/01</span>, that opens the matching practice lab. Every printed activity works without scanning anything, and QR codes will only point to the verified public website.
          </p>
        </Card>
      </div>
    </>
  );
}

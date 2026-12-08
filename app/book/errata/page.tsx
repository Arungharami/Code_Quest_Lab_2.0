import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui";

export const metadata = { title: "Errata", description: "Corrections and edition updates for Code Quest Lab Volume 01." };

const items = [
  {
    where: "Answer guidance for Activity 07 (page 89)",
    issue: "The draft answer also suggested changing the first number, but the activity says to change only the last number.",
    fix: "The answer should give only the change that follows the activity's rule.",
    status: "Recorded. To be corrected before printing",
  },
  {
    where: "Page plan versus interior",
    issue: "Some activities moved by one page between the planning document and the draft interior.",
    fix: "The website uses the page numbers from the draft interior, and they will be checked again against the final printed proof.",
    status: "Being checked",
  },
];

export default function Errata() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/book", label: "The book" }, { label: "Errata" }]} eyebrow="Corrections" title="Errata and edition updates">
        The book has not been published yet. These are corrections found while reviewing the draft, listed so readers and teachers can see what changed.
      </PageHeader>
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-10 sm:px-6">
        {items.map((i) => (
          <Card key={i.where}>
            <h2 className="text-xl font-bold">{i.where}</h2>
            <dl className="mt-2 grid gap-2 sm:grid-cols-[8rem_1fr]">
              <dt className="text-muted">Issue</dt>
              <dd>{i.issue}</dd>
              <dt className="text-muted">Correction</dt>
              <dd>{i.fix}</dd>
              <dt className="text-muted">Status</dt>
              <dd className="font-semibold">{i.status}</dd>
            </dl>
          </Card>
        ))}
        <p className="text-muted">Found a mistake? Every bug is useful information. Corrections will be listed here with the edition they apply to.</p>
      </div>
    </>
  );
}

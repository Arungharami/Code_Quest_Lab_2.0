import { PageHeader } from "@/components/layout/PageHeader";
import { DataLab } from "@/components/playground/DataLab";

export const metadata = { title: "Data Detective Lab", description: "Experiment with made-up lab data: find patterns, sort objects, build charts, decode pixels, handle missing data and make predictions." };

export default function Page() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/playground", label: "Playground" }, { label: "Data Detective Lab" }]} eyebrow="Mission 3 · Data Observatory" title="Data Detective Lab">
        Experiment with made-up lab data: find patterns, sort objects, build charts, decode pixels, handle missing data and make predictions.
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <DataLab />
      </div>
    </>
  );
}

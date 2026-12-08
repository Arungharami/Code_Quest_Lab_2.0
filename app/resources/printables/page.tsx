import { PageHeader } from "@/components/layout/PageHeader";
import { Printables } from "@/components/book/Printables";

export const metadata = { title: "Printables", description: "Free printable practice sheets: robot grid, invention plan, paper passport and command cards." };

export default function Page() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/resources", label: "Resources" }, { label: "Printables" }]} eyebrow="Free to print" title="Printable sample worksheets">
        Original practice sheets that go with the book. They are not pages from the book, and they contain no answers. Print on US Letter or A4.
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Printables />
      </div>
    </>
  );
}

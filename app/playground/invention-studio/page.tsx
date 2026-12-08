import { PageHeader } from "@/components/layout/PageHeader";
import { InventionStudio } from "@/components/playground/InventionStudio";

export const metadata = { title: "Invention Studio", description: "Design a conceptual invention, check it against requirements, run test scenarios and print your plan." };

export default function Page() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/playground", label: "Playground" }, { label: "Invention Studio" }]} eyebrow="Mission 6 · Future Inventor Studio" title="Invention Studio">
        Design a conceptual invention, check it against requirements, run test scenarios and print your plan.
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <InventionStudio />
      </div>
    </>
  );
}

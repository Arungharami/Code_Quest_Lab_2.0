import { PageHeader } from "@/components/layout/PageHeader";
import { GlossaryList } from "@/components/missions/GlossaryList";

export const metadata = { title: "Glossary", description: "Technology words from Code Quest Lab, explained simply." };

export default function Glossary() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Glossary" }]} eyebrow="Word lab" title="Technology glossary">
        Short, kid-friendly meanings for every big idea in the six missions.
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <GlossaryList />
      </div>
    </>
  );
}

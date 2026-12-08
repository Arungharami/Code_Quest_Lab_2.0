import { PageHeader } from "@/components/layout/PageHeader";
import { Debugger } from "@/components/playground/Debugger";

export const metadata = { title: "Bug Hunter Lab", description: "Every bug is a clue. Trace each broken program, compare what should happen with what really happens, then repair and retest it." };

export default function Page() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/playground", label: "Playground" }, { label: "Bug Hunter Lab" }]} eyebrow="Mission 2 · Repair Workshop" title="Bug Hunter Lab">
        Every bug is a clue. Trace each broken program, compare what should happen with what really happens, then repair and retest it.
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Debugger />
      </div>
    </>
  );
}

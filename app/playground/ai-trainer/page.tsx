import { PageHeader } from "@/components/layout/PageHeader";
import { AiTrainer } from "@/components/playground/AiTrainer";

export const metadata = { title: "Tiny AI Trainer", description: "Train a tiny machine-learning model on made-up space rocks, test it on rocks it has never seen, and find out why AI can be wrong." };

export default function Page() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/playground", label: "Playground" }, { label: "Tiny AI Trainer" }]} eyebrow="Mission 4 · AI Training Room" title="Tiny AI Trainer">
        Train a tiny machine-learning model on made-up space rocks, test it on rocks it has never seen, and find out why AI can be wrong.
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <AiTrainer />
      </div>
    </>
  );
}

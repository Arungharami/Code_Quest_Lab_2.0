import { PageHeader } from "@/components/layout/PageHeader";
import { PromptLab } from "@/components/playground/PromptLab";

export const metadata = { title: "Prompt Power Studio", description: "Practise clear instructions, check fictional AI replies, protect private information and make responsible choices. No live AI is used." };

export default function Page() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/playground", label: "Playground" }, { label: "Prompt Power Studio" }]} eyebrow="Mission 5 · Message Studio" title="Prompt Power Studio">
        Practise clear instructions, check fictional AI replies, protect private information and make responsible choices. No live AI is used.
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <PromptLab />
      </div>
    </>
  );
}

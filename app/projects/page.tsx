import Link from "next/link";
import { ACTIVITIES } from "@/content/practice-activities/activities";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink, Card } from "@/components/ui";

export const metadata = { title: "Final projects", description: "Four final projects that combine every Code Quest Lab skill." };

const steps = ["Plan: what problem are you solving, and for whom?", "Build: sketch it, write the program or rules, choose examples.", "Test: write at least one test and say what failure looks like.", "Improve: change one thing and test again.", "Explain: tell someone how it works and how a person can stop or check it."];

export default function Projects() {
  const projects = ACTIVITIES.filter((a) => a.kind === "project");
  return (
    <>
      <PageHeader crumbs={[{ label: "Final projects" }]} eyebrow="Projects 37–40" title="Final project center">
        All six wings have power. Now combine everything you learned. Each project is open-ended, so there are many good answers.
      </PageHeader>
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6">
        <ul className="grid gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <li key={p.id}>
              <Card className="h-full">
                <p className="font-mono text-sm text-cyan-ink">
                  Project {p.slug} · {p.id} · book page {p.bookPage}
                </p>
                <h2 className="mt-1 text-2xl font-bold">{p.title}</h2>
                <p className="mt-2 text-muted">{p.objective}</p>
                <p className="mt-2">{p.bytesMission}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <ButtonLink href={`/activity/${p.slug}`} variant="secondary">
                    Project details
                  </ButtonLink>
                  <ButtonLink href={p.extension.href} variant="ghost">
                    Practice lab
                  </ButtonLink>
                </div>
              </Card>
            </li>
          ))}
        </ul>
        <section aria-labelledby="steps-title">
          <h2 id="steps-title" className="text-2xl font-bold">
            The inventor&apos;s loop
          </h2>
          <ol className="mt-4 grid gap-3 md:grid-cols-5">
            {steps.map((s, i) => (
              <li key={i} className="rounded-2xl border border-line bg-surface p-4">
                <p className="font-mono text-cyan-ink">0{i + 1}</p>
                <p className="mt-1">{s}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-muted">
            Print a blank <Link href="/resources/printables" className="underline">invention plan or robot grid</Link> to sketch your project.
          </p>
        </section>
      </div>
    </>
  );
}

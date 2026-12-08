import { PageHeader } from "@/components/layout/PageHeader";
import { Byte } from "@/components/brand/Byte";
import { Card, Section } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata = { title: "About", description: "About Arun Kumar Gharami and the Code Quest Lab project." };

export default function About() {
  return (
    <>
      <PageHeader crumbs={[{ label: "About" }]} eyebrow="The project story" title="Small Explorers. Big Ideas.">
        Code Quest Lab is an original learning series by {SITE.author}, connecting a printed workbook with optional practice labs on the web.
      </PageHeader>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto]">
        <div className="space-y-4 text-lg">
          <h2 className="text-3xl font-bold">Why Code Quest Lab?</h2>
          <p>Children are growing up surrounded by algorithms and AI. Code Quest Lab helps them understand how these systems work, starting with the most powerful tool there is: a curious mind and a pencil.</p>
          <p>
            Each mission follows Byte, a small robot that does exactly what it is told. Because Byte is literal, every unclear instruction, missed step or unfair training set produces a visible result. That turns mistakes into clues and makes big ideas concrete.
          </p>
          <h2 className="pt-4 text-3xl font-bold">About the author</h2>
          <p>
            {SITE.author} is the creator of Code Quest Lab. Learn more at{" "}
            <a href={SITE.authorUrl} className="font-semibold text-cyan-ink underline underline-offset-4" rel="noopener noreferrer">
              arungharami.info
            </a>
            .
          </p>
          <h2 className="pt-4 text-3xl font-bold">How this project is made</h2>
          <p>Byte and the mission scenes on this site are original vector drawings made in code, plus a real-time 3D Byte built with Three.js. They are not V-Ray renders or photographs. Some text and artwork in this project was drafted with AI assistance and reviewed by the author. The book discloses AI use as required by its publisher.</p>
        </div>
        <Byte size={220} expression="happy" pose="wave" cells={6} title="Byte waving" />
      </div>
      <Section title="Coming later in the series">
        <ul className="grid gap-4 md:grid-cols-3">
          {["Volume 02: Coding Game Creator", "Volume 03: Young AI Inventors", "Volume 04: Cyber Safety Detective"].map((v) => (
            <li key={v}>
              <Card>
                <p className="font-display text-lg font-bold">{v}</p>
                <p className="text-muted">Planned. Not yet in development.</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

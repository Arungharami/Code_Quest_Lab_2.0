import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Callout, Card, Section } from "@/components/ui";

export const metadata = { title: "For parents", description: "How to support Code Quest Lab at home: screen-free coding, responsible AI and privacy." };

const faq = [
  ["Does my child need a computer?", "No. Every activity in the book works with a pencil. The website is an optional extra for extra practice."],
  ["Does my child need an account?", "No. There are no accounts, no logins and no email addresses. Progress is saved only in the browser on your device."],
  ["Does the site use a real AI chatbot?", "No. The Prompt Power Studio uses fictional, pre-written replies made by simple rules. Children never talk to a live AI model here."],
  ["Is there advertising or tracking?", "No advertising, no analytics and no third-party trackers. See the privacy page for details."],
  ["What age is it for?", "Ages 8–12. Younger explorers may enjoy it with an adult; older ones can try the stretch challenges."],
  ["Where are the answers?", "In the back of the printed book. They are not published on this website."],
];

export default function Parents() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Parents" }]} eyebrow="Parent guide" title="Learning together at home">
        You don&apos;t need to know how to code. Your best tools are curiosity, patience and the question “How do you know?”
      </PageHeader>
      <Section title="How to help">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Before", "Read Byte's mission together. Ask: what is the goal? What do we know?"],
            ["During", "Let your child try first. When something goes wrong, ask: where did it stop working? Mistakes are clues."],
            ["After", "Ask your child to explain their solution. Explaining is how understanding sticks."],
          ].map(([t, d]) => (
            <Card key={t}>
              <h3 className="text-xl font-bold">{t}</h3>
              <p className="mt-2 text-muted">{d}</p>
            </Card>
          ))}
        </div>
      </Section>
      <Section title="What is screen-free coding?">
        <div className="max-w-3xl space-y-3 text-lg">
          <p>Coding is really about thinking: breaking a problem into steps, putting them in order, testing and fixing. Children can learn all of that with paper puzzles, arrows and grids, just as Byte does in the book.</p>
          <p>The website&apos;s labs are digital extensions of the same ideas. They are useful for practice, but they are never required.</p>
        </div>
      </Section>
      <Section title="Talking about AI">
        <div className="max-w-3xl space-y-3 text-lg">
          <p>Code Quest Lab teaches that AI is a tool made by people. It finds patterns in examples, it can be confidently wrong, and people decide how to use it.</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Check age requirements before your child uses any real AI service, and supervise it.</li>
            <li>Never let children share names, addresses, school names, photos or passwords with an AI tool.</li>
            <li>Encourage checking claims with a reliable source or a trusted adult.</li>
          </ul>
        </div>
      </Section>
      <Section title="Questions parents ask">
        <div className="space-y-2">
          {faq.map(([q, a]) => (
            <details key={q} className="rounded-xl border border-line bg-surface p-4">
              <summary className="cursor-pointer font-display text-lg font-semibold">{q}</summary>
              <p className="mt-2 text-muted">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-6">
          <Callout title="Privacy in one sentence" t="lime">
            We don&apos;t collect your child&apos;s personal information. <Link href="/privacy" className="underline">Read the privacy page</Link>.
          </Callout>
        </div>
      </Section>
    </>
  );
}

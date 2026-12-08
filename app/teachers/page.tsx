import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { Callout, Card, Section } from "@/components/ui";
import { MISSIONS } from "@/content/public-missions/missions";

export const metadata = { title: "For teachers", description: "Curriculum map, learning outcomes, classroom ideas and a homeschool plan for Code Quest Lab." };

const outcomes: Record<number, string[]> = {
  1: ["Write and follow precise, ordered instructions", "Use coordinates to describe locations", "Encode and decode messages with a rule", "Test and fix an algorithm"],
  2: ["Use loops to shorten repeated steps", "Use IF-THEN-ELSE conditions", "Trace a program step by step", "Find, explain and fix bugs"],
  3: ["Identify and extend patterns", "Sort by features and categories", "Collect data and make a simple bar chart", "Represent images with pixel codes", "Reason about missing data and predictions"],
  4: ["Distinguish hand-written rules from learning from examples", "Train and test a simple classifier", "Calculate accuracy on test examples", "Recognise how unbalanced training data causes unfair results"],
  5: ["Write clear prompts with task, audience and constraints", "Fact-check AI claims", "Protect private information", "Choose responsible actions with AI"],
  6: ["Define a need and design a solution", "Use sensors and rules in a system", "Design for accessibility", "Test against requirements and improve"],
};

const classroom = [
  ["Human robot (Mission 1)", "One student is Byte and follows written arrow cards exactly. The class debugs the cards when Byte bumps a chair."],
  ["Bug swap (Mission 2)", "Pairs write a short program with one deliberate bug, swap, trace and fix."],
  ["Class data survey (Mission 3)", "Collect made-up or non-personal data (for example, favourite planet for a fictional crew) and draw a bar chart."],
  ["Train the class AI (Mission 4)", "Sort picture cards into two groups; hold some back as a test set and measure accuracy."],
  ["Prompt doctor (Mission 5)", "Improve vague instructions in teams, then fact-check a list of fictional AI claims."],
  ["Invention fair (Mission 6)", "Teams present a concept invention, its tests and how a person can stop it."],
];

const plan = [
  ["Week 1", "Mission 1: Robot Rescue", "Activities 01–06 + Robot Coding Lab"],
  ["Week 2", "Mission 2: Bug Hunter Academy", "Activities 07–12 + Bug Hunter Lab"],
  ["Week 3", "Mission 3: Data Detective", "Activities 13–18 + Data Detective Lab"],
  ["Week 4", "Mission 4: Train a Tiny AI", "Activities 19–24 + Tiny AI Trainer"],
  ["Week 5", "Mission 5: Prompt Power", "Activities 25–30 + Prompt Power Studio"],
  ["Week 6", "Mission 6: Future Inventor Studio", "Activities 31–36 + Invention Studio"],
  ["Weeks 7–8", "Final projects", "Choose one or two of Projects 37–40; present to family or class"],
];

export default function Teachers() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Teachers" }]} eyebrow="Teacher center" title="Teaching with Code Quest Lab">
        A six-mission curriculum in computational thinking and AI literacy for ages 8–12, designed to work without devices.
      </PageHeader>
      <Section title="Curriculum map and learning outcomes">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {MISSIONS.map((m) => (
            <Card key={m.slug}>
              <p className="font-mono text-sm text-cyan-ink">
                Mission {m.number} · Activities {String((m.number - 1) * 6 + 1).padStart(2, "0")}–{String(m.number * 6).padStart(2, "0")}
              </p>
              <h3 className="text-xl font-bold">{m.title}</h3>
              <p className="text-muted">{m.big}</p>
              <p className="mt-3 font-semibold">Learners will:</p>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {outcomes[m.number]!.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        <div className="mt-6">
          <Callout title="About standards alignment" t="solar">
            The activities were planned with computer science and AI-literacy frameworks in mind, such as the CSTA K–12 Computer Science Standards and the AI4K12 “Five Big Ideas in AI”. This is the author&apos;s own mapping. It has not been reviewed or endorsed by those organizations, and the book is not certified or approved by any school or institution.
          </Callout>
        </div>
      </Section>
      <Section title="Classroom activity ideas">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {classroom.map(([t, d]) => (
            <li key={t}>
              <Card className="h-full">
                <h3 className="text-lg font-bold">{t}</h3>
                <p className="mt-1 text-muted">{d}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Homeschool plan (8 weeks)" intro="About three sessions of 20–30 minutes per week. Adjust freely; there is no rush.">
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[36rem] text-left">
            <thead className="bg-surface-2">
              <tr>
                <th className="p-3">When</th>
                <th className="p-3">Focus</th>
                <th className="p-3">Activities</th>
              </tr>
            </thead>
            <tbody>
              {plan.map(([w, f, a]) => (
                <tr key={w} className="border-t border-line bg-surface">
                  <td className="p-3 font-semibold">{w}</td>
                  <td className="p-3">{f}</td>
                  <td className="p-3 text-muted">{a}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section title="Adult-supervised digital extensions">
        <div className="max-w-3xl space-y-3 text-lg">
          <p>Each activity page (for example <Link href="/activity/01" className="underline">/activity/01</Link>) links to a matching practice lab. The labs use new puzzles, so they don&apos;t reveal book answers. On shared school computers, use “Reset and delete progress” on the <Link href="/passport" className="underline">passport page</Link> at the end of a session.</p>
          <p>Answer keys and restricted teacher materials are not published on this website.</p>
        </div>
      </Section>
    </>
  );
}

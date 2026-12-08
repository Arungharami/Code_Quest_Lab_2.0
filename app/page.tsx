import Image from "next/image";
import Link from "next/link";
import { BookOpen, Brain, Bug, Database, HeartHandshake, Lightbulb, MessageSquareText, Pencil, ShieldCheck, Sparkles, Users } from "lucide-react";
import { ButtonLink, Card, Section } from "@/components/ui";
import { Byte3DViewer } from "@/components/three/Byte3DViewer";
import { MissionMap } from "@/components/missions/MissionMap";
import { BookMockup } from "@/components/book/BookMockup";
import { RobotCoder } from "@/components/playground/RobotCoder";
import { SITE } from "@/lib/site";

const journey = [
  { n: "01", t: "Discover", d: "Meet a new idea through a short story with Byte." },
  { n: "02", t: "Solve", d: "Use a pencil to draw, trace and write your answer." },
  { n: "03", t: "Test", d: "Run your program or check it against the rules." },
  { n: "04", t: "Level up", d: "Try an optional stretch challenge if you want more." },
  { n: "05", t: "Reflect", d: "Explain what you learned. Mistakes are clues." },
];

const benefits = [
  { icon: Pencil, t: "Screen-free first", d: "All 40 book activities work with just a pencil. The website is an optional extra." },
  { icon: Brain, t: "Real AI literacy", d: "Train a tiny model, test it on unseen data and see why it can be wrong." },
  { icon: Bug, t: "Mistakes are clues", d: "Debugging is taught as a skill, with explanations instead of red crosses." },
  { icon: ShieldCheck, t: "Private by design", d: "No accounts, no names, no ads, no tracking. Progress stays on your device." },
  { icon: Database, t: "Data detectives", d: "Patterns, charts, pixels, predictions and why missing data isn't zero." },
  { icon: MessageSquareText, t: "Responsible prompting", d: "Clear instructions, fact-checking and privacy, with no live chatbot." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="grid-bg relative overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:py-20">
          <div>
            <p className="font-mono text-sm uppercase tracking-widest text-cyan-ink">Code Quest Lab · Ages 8–12</p>
            <h1 className="mt-3 text-5xl font-bold sm:text-6xl lg:text-7xl">
              The Future Begins With <span className="text-cyan-ink">Curiosity.</span>
            </h1>
            <p className="mt-5 max-w-xl text-xl text-muted">
              Learn coding, explore artificial intelligence, solve creative challenges, and become a young technology inventor — one mission at a time.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/learn">Start Exploring</ButtonLink>
              <ButtonLink href="/book" variant="secondary">
                Discover the Book
              </ButtonLink>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              <Link href="/playground/robot-coder" className="font-display font-semibold text-cyan-ink underline-offset-4 hover:underline">
                Play a Mission →
              </Link>
              <Link href="/parents" className="font-display font-semibold text-cyan-ink underline-offset-4 hover:underline">
                For Parents &amp; Teachers →
              </Link>
            </div>
            <p className="mt-8 text-sm text-muted">{SITE.tagline}</p>
          </div>
          <Byte3DViewer />
        </div>
      </section>

      {/* Book */}
      <Section id="book" eyebrow="The workbook" title="A real book. A real lab.">
        <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
          <BookMockup />
          <div className="space-y-4 text-lg">
            <p>
              <strong>AI &amp; Coding Adventure Workbook for Kids</strong> is a 104-page paperback with 36 activities across six missions, plus four final projects. A storm has knocked out Code Quest Lab, and Byte the robot needs a Junior Code Explorer to bring each wing back online.
            </p>
            <p className="text-muted">Every activity works on paper. This website adds optional practice labs that match the same curriculum, so a printed activity can lead to a digital experiment.</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/book/contents" variant="secondary">
                <BookOpen size={18} aria-hidden /> See all 40 activities
              </ButtonLink>
              <ButtonLink href="/book/preview" variant="ghost">
                Look inside
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {/* Missions */}
      <Section id="missions" eyebrow="Six laboratory wings" title="Restore power to the lab" intro="Each mission lights one cell of Byte's Lab Power Meter. Finish practice online or tick it off when you finish the mission in your book.">
        <MissionMap />
      </Section>

      {/* Journey */}
      <Section id="journey" eyebrow="How learning works" title="Discover. Solve. Test. Level up. Reflect.">
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {journey.map((j) => (
            <li key={j.n} className="rounded-2xl border border-line bg-surface p-5">
              <p className="font-mono text-cyan-ink">{j.n}</p>
              <p className="mt-1 font-display text-xl font-bold">{j.t}</p>
              <p className="mt-1 text-muted">{j.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Demo */}
      <Section id="demo" eyebrow="Try it now" title="Program Byte" intro="This is the real Robot Coding Lab. Pick arrow blocks, press Run and watch Byte follow your instructions exactly.">
        <RobotCoder />
      </Section>

      {/* Preview */}
      <Section id="preview" eyebrow="Inside the book" title="Sample pages from Mission 1">
        <ul className="grid gap-4 sm:grid-cols-3">
          {["007", "008", "009"].map((p, i) => (
            <li key={p}>
              <Link href="/book/preview" className="block overflow-hidden rounded-xl border border-line bg-white">
                <Image src={`/book-preview/page-${p}.png`} alt={["Mission 1 opener page", "Activity 01 instructions page", "Activity 01 lab floor page"][i]!} width={850} height={1100} className="h-auto w-full" sizes="(min-width: 640px) 33vw, 100vw" />
              </Link>
              <p className="mt-2 text-sm text-muted">Page {Number(p)}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Benefits */}
      <Section id="benefits" eyebrow="Why families and teachers choose it" title="Built for curious minds">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <li key={b.t}>
              <Card className="h-full">
                <b.icon className="text-cyan-ink" aria-hidden />
                <p className="mt-3 font-display text-xl font-bold">{b.t}</p>
                <p className="mt-1 text-muted">{b.d}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* Grown-ups */}
      <Section id="grownups" eyebrow="Parents and teachers" title="Guidance for the grown-ups">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { href: "/parents", icon: HeartHandshake, t: "Parent guide", d: "How to support screen-free coding at home, and how we protect privacy." },
            { href: "/teachers", icon: Users, t: "Teacher center", d: "Curriculum map, lesson ideas and a homeschool plan." },
            { href: "/resources/printables", icon: Lightbulb, t: "Printables", d: "Free practice grids, invention plans and a learning passport." },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="rounded-2xl border border-line bg-surface p-6 hover:border-cyan-ink">
              <c.icon className="text-violet-ink" aria-hidden />
              <p className="mt-3 font-display text-xl font-bold">{c.t}</p>
              <p className="mt-1 text-muted">{c.d}</p>
            </Link>
          ))}
        </div>
      </Section>

      {/* Author */}
      <Section id="author" eyebrow="Meet the creator" title={SITE.author}>
        <div className="max-w-3xl space-y-3 text-lg">
          <p>Arun Kumar Gharami created Code Quest Lab to give young explorers a calm, hands-on way into coding and artificial intelligence, starting with a pencil and their own curiosity.</p>
          <p>
            <Link href="/about" className="font-semibold text-cyan-ink underline underline-offset-4">
              Read the project story
            </Link>{" "}
            or visit{" "}
            <a href={SITE.authorUrl} className="font-semibold text-cyan-ink underline underline-offset-4" rel="noopener noreferrer">
              arungharami.info
            </a>
            .
          </p>
        </div>
      </Section>

      {/* Buy */}
      <Section id="buy" eyebrow="Get the book" title="Publication status">
        <Card className="flex flex-col gap-4 md:flex-row md:items-center">
          <Sparkles className="shrink-0 text-solar-ink" size={36} aria-hidden />
          <div className="flex-1">
            <p className="font-display text-xl font-bold">The paperback is in production.</p>
            <p className="text-muted">It is not on sale yet, and there are no reviews yet. When the book is published, a verified Amazon link will appear here. Until then, every practice lab on this site is free to use.</p>
          </div>
          <ButtonLink href="/book/editions" variant="secondary">
            Edition details
          </ButtonLink>
        </Card>
      </Section>
    </>
  );
}

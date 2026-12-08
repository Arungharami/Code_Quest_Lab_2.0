import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui";

export const metadata = { title: "Accessibility", description: "Accessibility features and known limitations of the Code Quest Lab website." };

export default function Accessibility() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Accessibility" }]} eyebrow="Accessibility statement" title="Accessibility">
        We aim for WCAG 2.2 Level AA. This statement describes what has been built and tested so far. It is not a certification.
      </PageHeader>
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 text-lg sm:px-6">
        <Card>
          <h2 className="text-2xl font-bold">Features</h2>
          <ul className="mt-3 list-disc space-y-1 pl-6">
            <li>Atkinson Hyperlegible, a typeface designed for readers with low vision, for all reading text.</li>
            <li>Light and dark themes, both designed for strong colour contrast.</li>
            <li>Skip link, visible focus outlines and full keyboard operation of every lab. The Robot Coding Lab has a keyboard coding pad: arrow keys add moves, Enter runs, Backspace undoes.</li>
            <li>Colour is never the only signal: charts use labels, Tiny AI plots use both shape and colour, and object sorting uses patterns.</li>
            <li>Live regions announce robot steps, test results and feedback to screen readers.</li>
            <li>Reduced motion is respected. Animation is minimal, and the 3D Byte is off until you choose to turn it on.</li>
            <li>A 2D version of every 3D view and a text reading mode for book sample pages.</li>
            <li>Touch targets of at least 44 × 44 pixels for main controls.</li>
          </ul>
        </Card>
        <Card>
          <h2 className="text-2xl font-bold">How we test</h2>
          <p className="mt-2">Automated axe-core checks run on every main page in the end-to-end test suite, together with keyboard navigation tests. Automated tools find only some problems, so manual screen-reader testing (NVDA, VoiceOver) and testing with children and teachers are still planned.</p>
        </Card>
        <Card>
          <h2 className="text-2xl font-bold">Known limitations</h2>
          <ul className="mt-3 list-disc space-y-1 pl-6">
            <li>The 3D Byte view is a visual extra. It is not accessible to screen readers, and the 2D Byte is the default.</li>
            <li>Book sample pages are images. Reading mode provides the text, but some diagrams are described rather than reproduced.</li>
            <li>The Robot Coding Lab does not have a 3D view. Its 2D grid is the accessible primary view.</li>
          </ul>
        </Card>
        <Card>
          <h2 className="text-2xl font-bold">Feedback</h2>
          <p className="mt-2">
            If something is hard to use, please tell us through{" "}
            <a className="underline" href="https://arungharami.info/" rel="noopener noreferrer">
              arungharami.info
            </a>
            .
          </p>
        </Card>
      </div>
    </>
  );
}

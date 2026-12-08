import { PageHeader } from "@/components/layout/PageHeader";
import { Card } from "@/components/ui";
import { STORAGE_KEY } from "@/lib/progress";

export const metadata = { title: "Privacy", description: "Code Quest Lab collects no personal information from children." };

export default function Privacy() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Privacy" }]} eyebrow="Privacy notice" title="Your privacy">
        Plain-language summary: this website does not ask for, collect or sell anyone&apos;s personal information. Last updated 8 December 2026.
      </PageHeader>
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-10 text-lg sm:px-6">
        <Card>
          <h2 className="text-2xl font-bold">What we don&apos;t do</h2>
          <ul className="mt-3 list-disc space-y-1 pl-6">
            <li>No accounts, logins, names, emails, addresses, school names or photos.</li>
            <li>No advertising and no behavioural tracking.</li>
            <li>No analytics, cookies for tracking, or third-party scripts.</li>
            <li>No live AI chat. The Prompt Power Studio uses fictional replies made on your device.</li>
            <li>No public messaging, comments or leaderboards.</li>
          </ul>
        </Card>
        <Card>
          <h2 className="text-2xl font-bold">What stays on your device</h2>
          <p className="mt-2">
            To remember progress, the site saves a small record in your browser&apos;s local storage under the key <code className="font-mono">{STORAGE_KEY}</code>. It contains only: completed practice tasks, missions ticked as finished in the book, optional reflections you type, and the focus-break setting. A separate key remembers light or dark theme.
          </p>
          <p className="mt-2">This information never leaves your device. You can delete it any time with “Reset and delete progress” on the passport page, or by clearing your browser&apos;s site data.</p>
          <p className="mt-2">Text typed into the Prompt Checker, Invention plan or award name box is not saved or sent anywhere.</p>
        </Card>
        <Card>
          <h2 className="text-2xl font-bold">Hosting</h2>
          <p className="mt-2">The site is hosted on Vercel. Like any web host, Vercel processes basic technical information (such as IP address and browser type) to deliver pages and keep the service secure. We do not use that information to identify or profile visitors. Fonts and all other files are served from this website, not from outside services.</p>
        </Card>
        <Card>
          <h2 className="text-2xl font-bold">Children&apos;s privacy</h2>
          <p className="mt-2">The site is designed for children aged 8–12 and is built so that no personal information is collected from them. If a feature that collects or transmits personal information is ever considered, it would first be reviewed against children&apos;s privacy laws such as COPPA, and parental consent would be required where the law requires it. This page is a description of how the site works, not legal advice or a certification.</p>
        </Card>
        <Card>
          <h2 className="text-2xl font-bold">Contact</h2>
          <p className="mt-2">
            Questions about privacy can be sent to the author through{" "}
            <a className="underline" href="https://arungharami.info/" rel="noopener noreferrer">
              arungharami.info
            </a>
            . Children should ask a trusted adult to get in touch.
          </p>
        </Card>
      </div>
    </>
  );
}

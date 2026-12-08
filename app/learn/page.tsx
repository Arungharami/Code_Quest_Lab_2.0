import { PageHeader } from "@/components/layout/PageHeader";
import { LearnDashboard } from "@/components/missions/LearnDashboard";

export const metadata = { title: "Learning dashboard", description: "Your Code Quest Lab progress, kept privately on this device." };

export default function Learn() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Learn" }]} eyebrow="Learning dashboard" title="Your lab">
        No timers, no streaks, no leaderboards. Explore at your own pace. Progress is saved only in this browser.
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <LearnDashboard />
      </div>
    </>
  );
}

import { PageHeader } from "@/components/layout/PageHeader";
import { PassportView } from "@/components/missions/PassportView";

export const metadata = { title: "Learning passport", description: "Your local learning passport: power meter, badges, reflections and award." };

export default function Passport() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Passport" }]} eyebrow="Learning passport" title="Your passport">
        A record of your missions, kept only on this device. You can delete it at any time.
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <PassportView />
      </div>
    </>
  );
}

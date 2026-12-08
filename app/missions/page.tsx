import { PageHeader } from "@/components/layout/PageHeader";
import { MissionMap } from "@/components/missions/MissionMap";
import { PowerMeter } from "@/components/missions/PowerMeter";

export const metadata = { title: "Mission map", description: "Six laboratory wings, six missions. Restore power to Code Quest Lab." };

export default function MissionsPage() {
  return (
    <>
      <PageHeader crumbs={[{ label: "Missions" }]} eyebrow="Mission map" title="Six wings of Code Quest Lab" aside={<PowerMeter />}>
        A storm knocked out the lab. Each wing teaches one big idea. Complete a mission to light its power cell. Go in order, or start wherever you are curious.
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <MissionMap headingLevel={2} />
      </div>
    </>
  );
}

import { PageHeader } from "@/components/layout/PageHeader";
import { RobotCoder } from "@/components/playground/RobotCoder";

export const metadata = { title: "Robot Coding Lab", description: "Program Byte with arrows, loops and IF blocks. Run, pause, step through and fix your program, compare routes, or design your own maze." };

export default function Page() {
  return (
    <>
      <PageHeader crumbs={[{ href: "/playground", label: "Playground" }, { label: "Robot Coding Lab" }]} eyebrow="Mission 1 · Robot Garage" title="Robot Coding Lab">
        Program Byte with arrows, loops and IF blocks. Run, pause, step through and fix your program, compare routes, or design your own maze.
      </PageHeader>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <RobotCoder />
      </div>
    </>
  );
}

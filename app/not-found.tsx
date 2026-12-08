import { Byte } from "@/components/brand/Byte";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center">
      <Byte size={160} expression="oops" title="Byte looking confused" />
      <p className="mt-6 font-mono text-cyan-ink">Error 404</p>
      <h1 className="mt-2 text-4xl font-bold">Byte rolled off the map!</h1>
      <p className="mt-3 text-lg text-muted">This page doesn&apos;t exist. Maybe an arrow pointed the wrong way? Let&apos;s debug: try one of these.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Home</ButtonLink>
        <ButtonLink href="/missions" variant="secondary">
          Mission map
        </ButtonLink>
        <ButtonLink href="/playground" variant="secondary">
          Playground
        </ButtonLink>
      </div>
    </div>
  );
}

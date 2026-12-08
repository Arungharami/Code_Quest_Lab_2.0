"use client";
import { Byte } from "@/components/brand/Byte";
import { Button, ButtonLink } from "@/components/ui";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center">
      <Byte size={140} expression="oops" title="Byte found a bug" />
      <h1 className="mt-6 text-4xl font-bold">Oops! Byte found a bug.</h1>
      <p className="mt-3 text-lg text-muted">Something went wrong on this page. Your saved progress is safe.</p>
      <div className="mt-6 flex gap-3">
        <Button onClick={reset}>Try again</Button>
        <ButtonLink href="/" variant="secondary">
          Go home
        </ButtonLink>
      </div>
    </div>
  );
}

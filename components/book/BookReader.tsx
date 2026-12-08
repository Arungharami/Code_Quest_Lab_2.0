"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, ZoomIn, ZoomOut, BookOpenText } from "lucide-react";

export interface PreviewPage {
  src: string;
  page: number;
  title: string;
  /** Plain-text version for accessible reading mode */
  text: string[];
}

export function BookReader({ pages }: { pages: PreviewPage[] }) {
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [reading, setReading] = useState(false);
  const [full, setFull] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const p = pages[i]!;
  const go = useCallback((d: number) => setI((x) => Math.max(0, Math.min(pages.length - 1, x + d))), [pages.length]);

  useEffect(() => {
    const onFs = () => setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);
  const toggleFull = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await box.current?.requestFullscreen();
    } catch {
      /* fullscreen not allowed: ignore */
    }
  };

  return (
    <div
      ref={box}
      className="rounded-3xl border border-line bg-surface p-4 sm:p-6 [&:fullscreen]:overflow-auto [&:fullscreen]:bg-bg"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="flex flex-wrap items-center gap-2" role="toolbar" aria-label="Reader controls">
        <Tool label="Previous page" onClick={() => go(-1)} disabled={i === 0}>
          <ChevronLeft />
        </Tool>
        <p className="min-w-32 text-center font-semibold" aria-live="polite">
          Page {p.page} ({i + 1} of {pages.length})
        </p>
        <Tool label="Next page" onClick={() => go(1)} disabled={i === pages.length - 1}>
          <ChevronRight />
        </Tool>
        <span className="mx-2 h-6 w-px bg-line" aria-hidden />
        <Tool label="Zoom out" onClick={() => setZoom((z) => Math.max(1, z - 0.5))} disabled={zoom <= 1 || reading}>
          <ZoomOut />
        </Tool>
        <span className="w-12 text-center font-mono text-sm">{Math.round(zoom * 100)}%</span>
        <Tool label="Zoom in" onClick={() => setZoom((z) => Math.min(3, z + 0.5))} disabled={zoom >= 3 || reading}>
          <ZoomIn />
        </Tool>
        <Tool label={full ? "Exit full screen" : "Full screen"} onClick={toggleFull}>
          {full ? <Minimize2 /> : <Maximize2 />}
        </Tool>
        <button type="button" aria-pressed={reading} onClick={() => setReading((r) => !r)} className={`ml-auto inline-flex min-h-11 items-center gap-2 rounded-xl border-2 px-3 font-semibold ${reading ? "border-cyan-ink bg-cyan/15" : "border-line"}`}>
          <BookOpenText size={18} aria-hidden /> Accessible reading mode
        </button>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_9rem]">
        <div className="overflow-auto rounded-xl border border-line bg-white" style={{ maxHeight: full ? "85vh" : "75vh" }} tabIndex={0} aria-label={`Page ${p.page} image`}>
          {reading ? (
            <article className="mx-auto max-w-2xl bg-white p-6 text-lg leading-relaxed text-[#081426]">
              <h2 className="text-2xl font-bold">{p.title}</h2>
              {p.text.map((t, k) => (
                <p key={k} className="mt-3">
                  {t}
                </p>
              ))}
            </article>
          ) : (
            <Image
              src={p.src}
              alt={`Book page ${p.page}: ${p.title}. Switch on accessible reading mode for the text.`}
              width={850}
              height={1100}
              style={{ width: `${zoom * 100}%`, maxWidth: "none", height: "auto" }}
              priority={i === 0}
            />
          )}
        </div>
        <nav aria-label="Page thumbnails">
          <ol className="flex gap-2 overflow-x-auto lg:flex-col">
            {pages.map((t, k) => (
              <li key={t.page} className="shrink-0">
                <button type="button" onClick={() => setI(k)} aria-current={k === i ? "page" : undefined} className={`block w-24 overflow-hidden rounded-lg border-2 lg:w-full ${k === i ? "border-cyan-ink" : "border-line"}`}>
                  <Image src={t.src} alt="" width={170} height={220} className="h-auto w-full bg-white" />
                  <span className="block bg-surface py-1 text-xs">Page {t.page}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}

function Tool({ label, children, ...p }: React.ComponentProps<"button"> & { label: string }) {
  return (
    <button type="button" {...p} className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line disabled:opacity-40">
      <span aria-hidden>{children}</span>
      <span className="sr-only">{label}</span>
    </button>
  );
}

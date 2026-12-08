"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Box, Pause, Play } from "lucide-react";
import { Byte } from "@/components/brand/Byte";
import { useProgress } from "@/hooks/useProgress";
import { poweredCells } from "@/lib/progress";

const ByteScene3D = dynamic(() => import("./ByteScene3D"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full place-items-center text-muted" role="status">
      Loading the 3D lab…
    </div>
  ),
});

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Static SVG Byte by default; the learner can opt in to the 3D view. */
export function Byte3DViewer() {
  const cells = poweredCells(useProgress()).filter(Boolean).length;
  const [on, setOn] = useState(false);
  const [spin, setSpin] = useState(true);
  const [supported, setSupported] = useState(true);
  const toggle = () => {
    if (on) return setOn(false);
    const ok = webglAvailable();
    setSupported(ok);
    if (!ok) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "reduce") setSpin(false);
    setOn(true);
  };
  return (
    <figure className="relative">
      <div className="aspect-square w-full max-w-md overflow-hidden rounded-3xl border border-line bg-navy">
        {on && supported ? (
          <ByteScene3D cells={cells} spin={spin} />
        ) : (
          <div className="grid h-full place-items-center">
            <Byte size={260} expression="happy" pose="wave" cells={cells} className="animate-float" title="Byte waving hello" />
          </div>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
        {supported ? (
          <button type="button" onClick={toggle} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-3 py-2 font-semibold text-ink">
            <Box size={18} aria-hidden /> {on ? "Show 2D Byte" : "Explore Byte in 3D"}
          </button>
        ) : (
          <span>3D is not available on this device, so you are seeing the 2D Byte.</span>
        )}
        {on && supported && (
          <button type="button" onClick={() => setSpin((v) => !v)} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-3 py-2 font-semibold text-ink">
            {spin ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />} {spin ? "Stop turning" : "Turn"}
          </button>
        )}
        <span>{on ? "Live 3D in your browser. Drag to look around." : "Byte's chest meter shows your Lab Power."}</span>
      </figcaption>
    </figure>
  );
}

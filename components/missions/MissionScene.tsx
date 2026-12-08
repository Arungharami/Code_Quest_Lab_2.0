/**
 * Mission environment illustrations (programmatic SVG). Each wing of the lab has its own
 * shapes and accent colour, and the same Byte appears in all six.
 * These are flat vector illustrations, not 3D renders.
 */
import { Byte, type Expression } from "@/components/brand/Byte";

const ACC = ["#22D3EE", "#8B5CF6", "#A3E635", "#8B5CF6", "#FBBF24", "#A3E635"];

export function MissionScene({ mission, lit = false, className = "" }: { mission: number; lit?: boolean; className?: string }) {
  const a = ACC[mission - 1] ?? "#22D3EE";
  const expr: Expression[] = ["surprised", "thinking", "smile", "happy", "proud", "proud"];
  const names = ["Robot Garage", "Repair Workshop", "Data Observatory", "AI Training Room", "Message Studio", "Future Inventor Studio"];
  return (
    <svg viewBox="0 0 320 200" role="img" aria-label={`${names[mission - 1]} illustration${lit ? ", powered" : ""}`} className={className}>
      <defs>
        <linearGradient id={`sky${mission}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#101D35" />
          <stop offset="1" stopColor="#081426" />
        </linearGradient>
        <radialGradient id={`glow${mission}`} cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor={a} stopOpacity={lit ? 0.35 : 0.12} />
          <stop offset="1" stopColor={a} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="320" height="200" rx="16" fill={`url(#sky${mission})`} />
      <rect width="320" height="200" rx="16" fill={`url(#glow${mission})`} />
      {/* floor grid */}
      <g stroke={a} strokeOpacity="0.25">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`h${i}`} x1="0" x2="320" y1={150 + i * 6} y2={150 + i * 6} />
        ))}
        {Array.from({ length: 11 }, (_, i) => (
          <line key={`v${i}`} x1={160 + (i - 5) * 18} y1="150" x2={160 + (i - 5) * 60} y2="200" />
        ))}
      </g>
      <Props mission={mission} a={a} />
      <g transform="translate(122 70) scale(0.72)">
        <ByteInline expression={expr[mission - 1]!} cells={lit ? mission : mission - 1} />
      </g>
    </svg>
  );
}

/** Nested SVG keeps one master drawing of Byte. */
function ByteInline({ expression, cells }: { expression: Expression; cells: number }) {
  return <Byte expression={expression} cells={cells} size={100} title="" />;
}

function Props({ mission, a }: { mission: number; a: string }) {
  const stroke = { stroke: a, strokeWidth: 2, fill: "none" } as const;
  switch (mission) {
    case 1: // garage: battery, oil puddles, shelves
      return (
        <g>
          <rect x="250" y="112" width="30" height="40" rx="5" {...stroke} fill="#0b1a33" />
          <rect x="259" y="106" width="12" height="6" fill={a} />
          <path d="M258 130 l8 -12 l0 9 l8 -2 l-8 12 l0 -9z" fill={a} />
          <ellipse cx="70" cy="170" rx="26" ry="6" fill="#1e293b" />
          <ellipse cx="225" cy="182" rx="18" ry="4" fill="#1e293b" />
          <g {...stroke} strokeOpacity="0.6">
            <rect x="20" y="40" width="70" height="80" rx="4" />
            <line x1="20" y1="70" x2="90" y2="70" />
            <line x1="20" y1="95" x2="90" y2="95" />
          </g>
          <circle cx="40" cy="58" r="8" {...stroke} />
          <rect x="58" y="80" width="18" height="12" {...stroke} />
        </g>
      );
    case 2: // workshop: gears and wrench, bug
      return (
        <g {...stroke}>
          <circle cx="60" cy="70" r="22" strokeDasharray="6 4" />
          <circle cx="60" cy="70" r="8" />
          <circle cx="95" cy="100" r="14" strokeDasharray="4 3" />
          <path d="M240 60 l30 30 m-6 -36 a10 10 0 1 0 12 12" strokeWidth="4" strokeLinecap="round" />
          <g transform="translate(250 130)">
            <ellipse cx="0" cy="0" rx="10" ry="13" fill="#0b1a33" />
            <line x1="-10" y1="-4" x2="-18" y2="-8" />
            <line x1="10" y1="-4" x2="18" y2="-8" />
            <line x1="-10" y1="6" x2="-18" y2="10" />
            <line x1="10" y1="6" x2="18" y2="10" />
          </g>
        </g>
      );
    case 3: // observatory: telescope, stars, bar chart
      return (
        <g>
          {[[30, 30], [70, 20], [110, 40], [220, 25], [280, 45], [250, 15]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2" fill="#F8FAFC" />
          ))}
          <path d="M40 140 l40 -50" stroke={a} strokeWidth="8" strokeLinecap="round" />
          <line x1="60" y1="118" x2="50" y2="150" stroke={a} strokeWidth="2" />
          <line x1="60" y1="118" x2="72" y2="150" stroke={a} strokeWidth="2" />
          {[18, 32, 12, 32, 24].map((h, i) => (
            <rect key={i} x={232 + i * 12} y={140 - h * 1.6} width="9" height={h * 1.6} fill={a} opacity={0.4 + i * 0.12} />
          ))}
        </g>
      );
    case 4: // AI room: data points and boundary
      return (
        <g>
          <rect x="20" y="30" width="90" height="90" rx="6" fill="#0b1a33" stroke={a} strokeWidth="2" />
          {[[35, 45], [48, 52], [40, 62], [56, 40]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4" fill="#22D3EE" />
          ))}
          {[[80, 95], [92, 100], [86, 82], [98, 88]].map(([x, y], i) => (
            <rect key={i} x={x! - 4} y={y! - 4} width="8" height="8" fill="#FBBF24" />
          ))}
          <line x1="25" y1="110" x2="105" y2="35" stroke="#F8FAFC" strokeDasharray="4 4" />
          <g {...stroke}>
            <rect x="225" y="50" width="70" height="50" rx="6" />
            <path d="M235 88 l12 -14 l10 8 l14 -20 l14 10" />
          </g>
        </g>
      );
    case 5: // message studio: speech bubbles, shield
      return (
        <g {...stroke}>
          <path d="M25 40 h80 a8 8 0 0 1 8 8 v30 a8 8 0 0 1 -8 8 h-50 l-14 12 v-12 h-16 a8 8 0 0 1 -8 -8 v-30 a8 8 0 0 1 8 -8z" fill="#0b1a33" />
          <line x1="38" y1="56" x2="96" y2="56" />
          <line x1="38" y1="68" x2="80" y2="68" />
          <path d="M260 45 l25 10 v20 c0 18 -12 28 -25 34 c-13 -6 -25 -16 -25 -34 v-20z" fill="#0b1a33" />
          <path d="M250 78 l7 7 l14 -16" strokeWidth="3" />
        </g>
      );
    default: // inventor studio: blueprint, lightbulb, plant
      return (
        <g {...stroke}>
          <rect x="18" y="32" width="95" height="70" rx="4" fill="#0b1a33" />
          <path d="M30 90 h30 v-30 h20 v20 h20" strokeDasharray="3 3" />
          <circle cx="45" cy="50" r="6" />
          <circle cx="262" cy="60" r="16" fill="#0b1a33" />
          <path d="M255 76 h14 v8 h-14z" />
          <path d="M262 52 v10 l-4 4 m4 -4 l4 4" />
          <path d="M240 150 v-25 m0 0 c-10 -2 -14 -10 -14 -16 c8 0 14 6 14 16 c0 -10 6 -16 14 -16 c0 6 -4 14 -14 16" />
          <rect x="230" y="150" width="20" height="10" />
        </g>
      );
  }
}

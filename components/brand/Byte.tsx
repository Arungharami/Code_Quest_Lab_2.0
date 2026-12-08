/**
 * Byte — the Code Quest Lab robot, drawn from the character specification (v0.1):
 * wide rounded head, single antenna ball, ear tabs, narrower body with a six-cell power meter, two treads.
 * One master drawing is used everywhere on the site, so Byte is always the same character.
 */
export type Expression = "happy" | "smile" | "surprised" | "thinking" | "oops" | "proud";
export type Pose = "down" | "wave" | "point";

const NAVY = "#10233E";
const CYAN = "#22D3EE";
const LIME = "#A3E635";
const SOLAR = "#FBBF24";

export function Byte({
  expression = "smile",
  pose = "down",
  cells = 0,
  size = 160,
  title,
  grayscale = false,
  className = "",
}: {
  expression?: Expression;
  pose?: Pose;
  /** number of lit power cells (0–6) or an explicit array */
  cells?: number | boolean[];
  size?: number;
  title?: string;
  grayscale?: boolean;
  className?: string;
}) {
  const lit = Array.isArray(cells) ? cells : Array.from({ length: 6 }, (_, i) => i < cells);
  const screen = grayscale ? "#EDEDED" : NAVY;
  const glow = grayscale ? "#222" : CYAN;
  const tread = grayscale ? "#737373" : NAVY;
  const accent = grayscale ? "#fff" : SOLAR;
  const cellOn = grayscale ? "#555" : LIME;
  const sparks = expression === "surprised" || expression === "proud";
  const label = title ?? `Byte the robot, looking ${expression}`;
  return (
    <svg
      viewBox="0 0 100 110"
      width={size}
      height={(size * 110) / 100}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      className={className}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {label && <title>{label}</title>}
      <g stroke={NAVY} strokeWidth={2.2}>
        {/* antenna */}
        <line x1="50" y1="13" x2="50" y2="7" />
        <circle cx="50" cy="6" r="4" fill={accent} />
        {sparks && (
          <g strokeWidth={1.6} stroke={grayscale ? "#222" : SOLAR}>
            <line x1="42" y1="3" x2="39" y2="1" />
            <line x1="58" y1="3" x2="61" y2="1" />
            <line x1="50" y1="0.5" x2="50" y2="-1" />
          </g>
        )}
        {/* treads */}
        <rect x="20" y="93" width="22" height="11" rx="5.5" fill={tread} />
        <rect x="58" y="93" width="22" height="11" rx="5.5" fill={tread} />
        {[25, 31, 37, 63, 69, 75].map((x) => (
          <circle key={x} cx={x} cy="98.5" r="1.4" fill={grayscale ? "#fff" : CYAN} stroke="none" />
        ))}
        {/* arms */}
        <path d="M27 72 C 18 76, 16 84, 18 88" fill="none" strokeWidth={3.4} />
        <circle cx="18" cy="89" r="4.2" fill={accent} />
        {pose === "wave" ? (
          <>
            <path d="M73 70 C 84 66, 88 56, 86 48" fill="none" strokeWidth={3.4} />
            <circle cx="86" cy="46" r="4.2" fill={accent} />
          </>
        ) : pose === "point" ? (
          <>
            <path d="M73 72 C 82 72, 88 70, 94 68" fill="none" strokeWidth={3.4} />
            <circle cx="95" cy="68" r="4.2" fill={accent} />
          </>
        ) : (
          <>
            <path d="M73 72 C 82 76, 84 84, 82 88" fill="none" strokeWidth={3.4} />
            <circle cx="82" cy="89" r="4.2" fill={accent} />
          </>
        )}
        {/* body */}
        <rect x="25" y="62" width="50" height="34" rx="9" fill="#FFFFFF" />
        <rect x="31" y="72" width="38" height="11" rx="3" fill={grayscale ? "#fff" : "#E2E8F0"} />
        {lit.map((on, i) => (
          <rect key={i} x={32.5 + i * 6} y="74" width="5.5" height="7" rx="1.2" fill={on ? cellOn : "#FFFFFF"} strokeWidth={1.1} />
        ))}
        {/* neck */}
        <rect x="44" y="56" width="12" height="6" fill={grayscale ? "#CCCCCC" : "#94A3B8"} />
        {/* ear bolts */}
        <rect x="12" y="28" width="8" height="14" rx="3" fill="#FFFFFF" />
        <rect x="80" y="28" width="8" height="14" rx="3" fill="#FFFFFF" />
        {/* head */}
        <rect x="18" y="13" width="64" height="45" rx="14" fill="#FFFFFF" />
        <rect x="25" y="20" width="50" height="31" rx="8" fill={screen} />
      </g>
      <Face expression={expression} color={glow} />
    </svg>
  );
}

function Face({ expression, color }: { expression: Expression; color: string }) {
  const s = { stroke: color, strokeWidth: 2.6, fill: "none" } as const;
  switch (expression) {
    case "happy":
    case "proud":
      return (
        <g {...s}>
          <path d="M34 34 q4 -6 8 0" />
          <path d="M58 34 q4 -6 8 0" />
          <path d="M38 41 q12 9 24 0" />
        </g>
      );
    case "surprised":
      return (
        <g>
          <circle cx="40" cy="32" r="4" fill={color} />
          <circle cx="60" cy="32" r="4" fill={color} />
          <circle cx="50" cy="43" r="3" {...s} />
        </g>
      );
    case "thinking":
      return (
        <g>
          <circle cx="40" cy="33" r="2.8" fill={color} />
          <circle cx="60" cy="33" r="2.8" fill={color} />
          <path d="M55 26 l9 -2" {...s} />
          <path d="M42 43 h16" {...s} />
        </g>
      );
    case "oops":
      return (
        <g {...s}>
          <path d="M36 29 l7 7 M43 29 l-7 7" />
          <path d="M57 29 l7 7 M64 29 l-7 7" />
          <path d="M40 44 l4 -3 l4 3 l4 -3 l4 3 l4 -3" />
        </g>
      );
    default:
      return (
        <g>
          <circle cx="40" cy="33" r="3" fill={color} />
          <circle cx="60" cy="33" r="3" fill={color} />
          <path d="M43 42 q7 5 14 0" {...s} />
        </g>
      );
  }
}

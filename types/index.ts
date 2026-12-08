export type Level = "Beginner" | "Explorer" | "Challenge" | "Project";

export interface Activity {
  /** Stable identifier: CQL-M01-A01 … CQL-M06-A36, CQL-FP-P37 … CQL-FP-P40 */
  id: string;
  number: number;
  /** URL segment: "01" … "40" (printed URL /activity/01) */
  slug: string;
  mission: number | null;
  kind: "activity" | "project";
  title: string;
  /** Page in the 104-page first-edition draft interior */
  bookPage: number;
  level: Level | string;
  objective: string;
  bytesMission: string;
  extension: { href: string; label: string };
  version: string;
}

export interface PracticeTask {
  id: string;
  label: string;
}

export interface Mission {
  number: number;
  slug: string;
  title: string;
  wing: string;
  big: string;
  concepts: string[];
  story: string;
  bookPage: number;
  playground: { href: string; name: string };
  /** Accent colour token */
  accent: "cyan" | "violet" | "lime" | "solar";
  badge: string;
  practice: PracticeTask[];
  /** How many practice tasks complete the digital mission. */
  needed: number;
}

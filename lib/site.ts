export const SITE = {
  name: "Code Quest Lab",
  product: "Code Quest Lab 2.0",
  tagline: "Small Explorers. Big Ideas. Infinite Possibilities.",
  author: "Arun Kumar Gharami",
  authorUrl: "https://arungharami.info/",
  repo: "https://github.com/Arungharami/Code_Quest_Lab_2.0",
  /** Public production URL. QR codes are only generated after this is verified live. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://code-quest-lab-2.vercel.app",
  /** Honest publication status. Replace with a verified Amazon link only when the book is live. */
  publication: {
    status: "in-production" as "in-production" | "available",
    amazonUrl: null as string | null,
    note: "The paperback is in production. It is not on sale yet.",
  },
};

export const NAV = [
  { href: "/missions", label: "Missions" },
  { href: "/playground", label: "Playground" },
  { href: "/book", label: "The Book" },
  { href: "/passport", label: "Passport" },
  { href: "/parents", label: "Parents" },
  { href: "/teachers", label: "Teachers" },
];

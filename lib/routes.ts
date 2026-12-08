import { ACTIVITIES } from "@/content/practice-activities/activities";
import { MISSIONS } from "@/content/public-missions/missions";
import { LABS } from "@/content/labs";

export const STATIC_ROUTES = [
  "/", "/book", "/book/preview", "/book/editions", "/book/contents", "/book/errata", "/about",
  "/learn", "/missions", "/playground", "/projects", "/passport", "/glossary",
  "/parents", "/teachers", "/resources", "/resources/printables", "/privacy", "/accessibility", "/help",
];

export const ROUTES = [
  ...STATIC_ROUTES,
  ...MISSIONS.map((m) => `/missions/${m.slug}`),
  ...LABS.map((l) => `/playground/${l.slug}`),
  ...ACTIVITIES.map((a) => `/activity/${a.slug}`),
];

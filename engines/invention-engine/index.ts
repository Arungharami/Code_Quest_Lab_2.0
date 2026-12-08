/**
 * Future Inventor Studio: conceptual invention designs checked against objectives and test scenarios.
 * These are educational concept designs, not engineering-certified hardware.
 */
export type Category = "body" | "sensor" | "mover" | "controller" | "output" | "power" | "safety";

export interface Part {
  id: string;
  name: string;
  category: Category;
  description: string;
  /** Things this part lets the invention do. */
  provides: string[];
}

export const PARTS: Part[] = [
  { id: "body-rover", name: "Rover body", category: "body", description: "A low, steady frame for rolling.", provides: ["frame"] },
  { id: "body-arm", name: "Desk arm body", category: "body", description: "A frame that stays in one place and reaches.", provides: ["frame", "reach"] },
  { id: "body-post", name: "Garden post", category: "body", description: "A stake that holds devices in soil.", provides: ["frame", "outdoor"] },
  { id: "wheels", name: "Wheels", category: "mover", description: "Move across smooth floors.", provides: ["move"] },
  { id: "gripper", name: "Soft gripper", category: "mover", description: "Picks up light objects gently.", provides: ["grab"] },
  { id: "pump", name: "Water pump", category: "mover", description: "Moves a small amount of water.", provides: ["water"] },
  { id: "sensor-moisture", name: "Moisture sensor", category: "sensor", description: "Measures how wet soil is.", provides: ["sense-moisture"] },
  { id: "sensor-distance", name: "Distance sensor", category: "sensor", description: "Notices objects nearby.", provides: ["sense-obstacle"] },
  { id: "sensor-camera", name: "Colour sensor", category: "sensor", description: "Reads the colour of an object (no photos stored).", provides: ["sense-colour"] },
  { id: "sensor-light", name: "Light sensor", category: "sensor", description: "Measures brightness.", provides: ["sense-light"] },
  { id: "sensor-air", name: "Air sensor", category: "sensor", description: "Measures pretend air quality.", provides: ["sense-air"] },
  { id: "button", name: "Big button", category: "sensor", description: "A person presses it to give a command.", provides: ["sense-button"] },
  { id: "controller", name: "Control board", category: "controller", description: "Follows the rules you write.", provides: ["rules"] },
  { id: "screen", name: "Large-text screen", category: "output", description: "Shows messages in big, clear letters.", provides: ["show", "accessible-visual"] },
  { id: "speaker", name: "Speaker", category: "output", description: "Says messages out loud.", provides: ["speak", "accessible-audio"] },
  { id: "lights", name: "Signal lights with symbols", category: "output", description: "Lights that also show shapes, not only colours.", provides: ["show", "accessible-visual"] },
  { id: "tactile", name: "Raised-shape buttons", category: "output", description: "Buttons people can feel.", provides: ["accessible-touch"] },
  { id: "battery", name: "Rechargeable battery", category: "power", description: "Stores energy.", provides: ["power"] },
  { id: "solar", name: "Small solar panel", category: "power", description: "Makes energy from light.", provides: ["power", "outdoor-power"] },
  { id: "stop", name: "Stop switch", category: "safety", description: "Lets a person stop the invention at any time.", provides: ["stop"] },
];

export interface Objective {
  id: string;
  title: string;
  need: string;
  requires: { capability: string; why: string }[];
  scenarios: { id: string; situation: string; needs: string[]; pass: string; fail: string }[];
  reflection: string[];
}

const BASE: Objective["requires"] = [
  { capability: "frame", why: "Every invention needs a body to hold its parts." },
  { capability: "power", why: "Electronics need an energy source." },
  { capability: "rules", why: "A control board follows the rules you write." },
  { capability: "stop", why: "A person must always be able to stop it." },
];

export const OBJECTIVES: Objective[] = [
  {
    id: "garden",
    title: "Smart Garden Helper",
    need: "Plants in the lab garden keep drying out.",
    requires: [...BASE, { capability: "sense-moisture", why: "It must measure the soil." }, { capability: "water", why: "It must deliver water." }],
    scenarios: [
      { id: "dry", situation: "The soil reading is 2 (dry).", needs: ["sense-moisture", "water", "rules"], pass: "Measures dry soil and waters it.", fail: "Cannot tell the soil is dry or cannot water it." },
      { id: "wet", situation: "The soil reading is 8 (wet).", needs: ["sense-moisture", "rules"], pass: "Waits, because the rule says the soil is wet enough.", fail: "Might water soil that is already wet." },
      { id: "stop", situation: "A person needs to stop it to repot a plant.", needs: ["stop"], pass: "The stop switch halts it.", fail: "No safe way to stop it." },
    ],
    reflection: ["What should it do if the sensor gives no reading?", "How would you know it is helping the plants?"],
  },
  {
    id: "delivery",
    title: "Library Delivery Rover",
    need: "Books need carrying back to the shelves.",
    requires: [...BASE, { capability: "move", why: "It must travel." }, { capability: "grab", why: "It must hold a book." }, { capability: "sense-obstacle", why: "It must avoid bumping people." }],
    scenarios: [
      { id: "path", situation: "Someone steps in front of the rover.", needs: ["sense-obstacle", "rules"], pass: "Notices the person and waits.", fail: "Cannot notice people in the way." },
      { id: "book", situation: "A book is left on the return desk.", needs: ["grab", "move"], pass: "Picks it up and carries it.", fail: "Cannot pick up or carry the book." },
      { id: "stop", situation: "A librarian needs it to stop now.", needs: ["stop"], pass: "The stop switch halts it.", fail: "No safe way to stop it." },
    ],
    reflection: ["Who could be surprised by a moving robot?", "What is one test you would run first?"],
  },
  {
    id: "access",
    title: "Accessible Information Desk",
    need: "Everyone should be able to get lab news, whatever their needs.",
    requires: [
      ...BASE,
      { capability: "sense-button", why: "People need a way to ask for information." },
      { capability: "accessible-visual", why: "Show the message clearly, not only with colour." },
      { capability: "accessible-audio", why: "Say the message for people who cannot read the screen." },
    ],
    scenarios: [
      { id: "blind", situation: "A visitor cannot see the screen.", needs: ["accessible-audio"], pass: "Hears the message from the speaker.", fail: "Only shows the message visually." },
      { id: "deaf", situation: "A visitor cannot hear the speaker.", needs: ["accessible-visual"], pass: "Reads the large-text message.", fail: "Only speaks the message." },
      { id: "press", situation: "A visitor wants the next message.", needs: ["sense-button", "rules"], pass: "Presses the big button to move on.", fail: "Cannot ask for the next message." },
    ],
    reflection: ["Who could you ask to test your design?", "Is there anyone it still leaves out?"],
  },
  {
    id: "city",
    title: "Clean Air Street Monitor",
    need: "A smart-city street wants to show when the air is less clean.",
    requires: [...BASE, { capability: "sense-air", why: "It must measure the air." }, { capability: "show", why: "It must show a message people can see." }, { capability: "outdoor-power", why: "It lives outdoors and should save energy." }],
    scenarios: [
      { id: "smoke", situation: "Pretend air reading becomes poor.", needs: ["sense-air", "show", "rules"], pass: "Shows a clear warning sign.", fail: "Cannot measure or show the change." },
      { id: "night", situation: "It runs all day in the sun.", needs: ["outdoor-power"], pass: "Solar power keeps it charged.", fail: "Its battery may run out outdoors." },
      { id: "stop", situation: "A city worker needs to service it.", needs: ["stop"], pass: "The stop switch halts it.", fail: "No safe way to stop it." },
    ],
    reflection: ["Should a person check the data before people are warned?", "What could make the reading wrong?"],
  },
];

export function capabilities(partIds: string[]): Set<string> {
  return new Set(PARTS.filter((p) => partIds.includes(p.id)).flatMap((p) => p.provides));
}

export function checkDesign(objective: Objective, partIds: string[]) {
  const caps = capabilities(partIds);
  const requirements = objective.requires.map((r) => ({ ...r, met: caps.has(r.capability) }));
  const scenarios = objective.scenarios.map((s) => {
    const missing = s.needs.filter((n) => !caps.has(n));
    return { ...s, passed: missing.length === 0, missing };
  });
  const bodies = PARTS.filter((p) => partIds.includes(p.id) && p.category === "body").length;
  const notes: string[] = [];
  if (bodies > 1) notes.push("You chose more than one body. Most inventions need just one.");
  if (partIds.length > 9) notes.push("Lots of parts! Simple designs are easier to test and fix.");
  return {
    requirements,
    scenarios,
    notes,
    ready: requirements.every((r) => r.met) && scenarios.every((s) => s.passed),
  };
}

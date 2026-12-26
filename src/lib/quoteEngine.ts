export type LineItem = { label: string; detail: string; low: number; high: number };
export type Quote = { service: string; items: LineItem[]; low: number; high: number; duration: string; assumptions: string[] };

type Rule = { service: string; keywords: string[]; base: [number, number]; duration: string; items: [string, string, number, number][] };

const RULES: Rule[] = [
  { service: "Painting", keywords: ["paint", "painting", "bedroom", "walls"], base: [180, 320], duration: "Half day to 1 day",
    items: [["Prep & masking", "Cover floors, tape edges, patch small holes", 40, 80], ["Paint & materials", "Primer + two coats, standard paint", 60, 120], ["Labour", "Walls painted, edges cut in, clean-up", 80, 120]] },
  { service: "Plumbing", keywords: ["leak", "pipe", "faucet", "tap", "drain", "toilet", "plumb"], base: [120, 280], duration: "1–3 hours",
    items: [["Call-out & diagnosis", "Find the source, confirm the fix", 50, 80], ["Parts", "Seals, fittings or replacement part", 20, 90], ["Labour", "Repair, test under pressure, tidy up", 50, 110]] },
  { service: "Cleaning", keywords: ["clean", "cleaning", "deep clean", "move out", "apartment"], base: [90, 220], duration: "2–4 hours",
    items: [["Kitchen & bathrooms", "Surfaces, appliances outside, fixtures", 40, 90], ["Living areas & bedrooms", "Dust, vacuum, mop", 30, 80], ["Supplies", "Cleaning products and cloths", 20, 50]] },
  { service: "Electrical", keywords: ["light", "outlet", "switch", "electric", "fan", "wiring"], base: [110, 300], duration: "1–3 hours",
    items: [["Call-out & safety check", "Isolate circuit, test before work", 50, 80], ["Parts", "Fixture, outlet or switch", 20, 110], ["Labour", "Install, test, certify visually", 40, 110]] },
  { service: "Handyman", keywords: ["fix", "repair", "door", "shelf", "mount", "hang", "assemble"], base: [80, 200], duration: "1–2 hours",
    items: [["Call-out", "Travel and assessment", 40, 60], ["Materials", "Fixings, brackets, filler", 10, 50], ["Labour", "Repair / install and test", 30, 90]] },
  { service: "Web / freelance project", keywords: ["website", "web", "logo", "design", "app", "landing"], base: [400, 1200], duration: "3–10 days",
    items: [["Discovery & plan", "Goals, pages, content checklist", 80, 200], ["Design & build", "Pages built, mobile-friendly", 240, 700], ["Revisions & launch", "Two revision rounds, go-live help", 80, 300]] },
];

const URGENCY = ["urgent", "asap", "today", "emergency", "rush"];
const LARGE = ["whole house", "entire", "large", "big", "three", "four", "5 ", "multiple"];

export function buildQuote(description: string): Quote {
  const text = description.toLowerCase();
  const rule = RULES.find((r) => r.keywords.some((k) => text.includes(k))) ?? {
    service: "General service", keywords: [], base: [100, 250] as [number, number], duration: "To confirm",
    items: [["Assessment", "Confirm scope on site or by photos", 30, 60], ["Materials", "Estimated consumables", 20, 70], ["Labour", "Estimated time on the job", 50, 120]] as [string, string, number, number][],
  };
  let factor = 1;
  const assumptions = ["Standard access, no hidden damage found on arrival.", "Final price confirmed before work starts — the range is an honest estimate, not a bill."];
  if (URGENCY.some((k) => text.includes(k))) { factor *= 1.25; assumptions.push("Urgent / same-day scheduling adds 25%."); }
  if (LARGE.some((k) => text.includes(k))) { factor *= 1.4; assumptions.push("Larger scope detected in your description (+40%)."); }
  const items = rule.items.map(([label, detail, low, high]) => ({ label, detail, low: Math.round(low * factor), high: Math.round(high * factor) }));
  return { service: rule.service, items, low: items.reduce((s, i) => s + i.low, 0), high: items.reduce((s, i) => s + i.high, 0), duration: rule.duration, assumptions };
}

export const money = (n: number) => `$${n.toLocaleString()}`;

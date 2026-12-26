export type Status = "new" | "quoted" | "booked" | "done";
export type Request = {
  id: string; customerName: string; customerContact: string; description: string;
  service: string; low: number; high: number; status: Status;
  bookedDate?: string; bookedTime?: string; createdAt: string;
};

const KEY = "quoteflow-requests-v1";
const SEED: Request[] = [
  { id: "seed-1", customerName: "Maya R.", customerContact: "maya@example.com", description: "Paint my bedroom walls, two coats, room is about 12x12.", service: "Painting", low: 180, high: 320, status: "booked", bookedDate: "2027-01-08", bookedTime: "09:00", createdAt: "2026-12-26T14:00:00Z" },
  { id: "seed-2", customerName: "Tom H.", customerContact: "tom@example.com", description: "Kitchen faucet is leaking under the sink, urgent.", service: "Plumbing", low: 150, high: 350, status: "new", createdAt: "2026-12-26T15:30:00Z" },
  { id: "seed-3", customerName: "Priya S.", customerContact: "priya@example.com", description: "Deep clean a two-bedroom apartment before move out.", service: "Cleaning", low: 126, high: 308, status: "quoted", createdAt: "2026-12-25T18:10:00Z" },
];

export function loadRequests(): Request[] {
  if (typeof window === "undefined") return SEED;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) { localStorage.setItem(KEY, JSON.stringify(SEED)); return SEED; }
    return JSON.parse(raw) as Request[];
  } catch { return SEED; }
}
export function saveRequests(list: Request[]) { localStorage.setItem(KEY, JSON.stringify(list)); }
export function addRequest(r: Request) { const list = [r, ...loadRequests()]; saveRequests(list); return list; }

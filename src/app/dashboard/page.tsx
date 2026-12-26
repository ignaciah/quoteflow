"use client";
import { useEffect, useState } from "react";
import { loadRequests, saveRequests, type Request, type Status } from "@/lib/store";
import { money } from "@/lib/quoteEngine";
import { amplifyConfigured } from "@/lib/amplifyClient";

const STATUSES: Status[] = ["new", "quoted", "booked", "done"];
const BADGE: Record<Status, string> = {
  new: "bg-amber-100 text-amber-800", quoted: "bg-sky-100 text-sky-800",
  booked: "bg-teal/10 text-teal-dark", done: "bg-slate-200 text-slate-600",
};

export default function Dashboard() {
  const [list, setList] = useState<Request[]>([]);
  useEffect(() => { setList(loadRequests()); }, []);

  function setStatus(id: string, status: Status) {
    const next = list.map((r) => (r.id === id ? { ...r, status } : r));
    setList(next); saveRequests(next);
  }

  const pipeline = list.filter((r) => r.status !== "done").reduce((s, r) => s + r.high, 0);

  return (
    <div>
      <h1 className="text-3xl font-bold">Business dashboard</h1>
      <p className="mt-2 text-sm text-slate-600">
        {amplifyConfigured ? "Connected to the Amplify backend." : "Demo mode — sample + browser-saved requests. With the Amplify backend deployed, owners sign in with Cognito and requests live in DynamoDB."}
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">Open requests</p><p className="text-3xl font-bold">{list.filter((r) => r.status !== "done").length}</p></div>
        <div className="rounded-2xl bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">Booked</p><p className="text-3xl font-bold">{list.filter((r) => r.status === "booked").length}</p></div>
        <div className="rounded-2xl bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">Pipeline (high estimate)</p><p className="text-3xl font-bold">{money(pipeline)}</p></div>
      </div>

      <div className="mt-6 space-y-4">
        {list.map((r) => (
          <article key={r.id} className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-bold">{r.customerName} · {r.service}</h2>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${BADGE[r.status]}`}>{r.status}</span>
            </div>
            <p className="mt-1 text-sm text-slate-600">“{r.description}”</p>
            <p className="mt-2 text-sm">
              Quote <strong>{money(r.low)}–{money(r.high)}</strong>
              {r.bookedDate && <> · booked <strong>{r.bookedDate} {r.bookedTime}</strong></>}
              {" "}· {r.customerContact}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {STATUSES.map((s) => (
                <button key={s} onClick={() => setStatus(r.id, s)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${r.status === s ? "bg-ink text-white" : "bg-sand hover:bg-teal hover:text-white"}`}>
                  Mark {s}
                </button>
              ))}
            </div>
          </article>
        ))}
        {list.length === 0 && <p className="text-slate-500">No requests yet — try the quote flow.</p>}
      </div>
    </div>
  );
}

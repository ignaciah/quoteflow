"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { buildQuote, money } from "@/lib/quoteEngine";
import { addRequest } from "@/lib/store";
import { amplifyConfigured } from "@/lib/amplifyClient";

const EXAMPLES = [
  "Paint my bedroom walls, two coats, room is about 12x12",
  "Kitchen faucet is leaking under the sink, urgent",
  "Deep clean a two-bedroom apartment before move out",
  "I need a landing page website for my bakery",
];
const TIMES = ["09:00", "11:00", "13:00", "15:00", "17:00"];

export default function QuoteApp() {
  const [description, setDescription] = useState("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState(TIMES[0]);
  const [booked, setBooked] = useState(false);
  const quote = useMemo(() => (description.trim().length >= 8 ? buildQuote(description) : null), [description]);

  function book() {
    if (!quote || !name.trim() || !contact.trim() || !date) return;
    addRequest({
      id: `req-${Date.now()}`, customerName: name, customerContact: contact, description,
      service: quote.service, low: quote.low, high: quote.high, status: "booked",
      bookedDate: date, bookedTime: time, createdAt: new Date().toISOString(),
    });
    setBooked(true);
  }

  if (booked && quote) return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-bold">Booked ✅</h1>
      <p className="mt-3 text-slate-600">{quote.service} on <strong>{date}</strong> at <strong>{time}</strong>, quoted range <strong>{money(quote.low)}–{money(quote.high)}</strong>. The business can see your request in the dashboard now.</p>
      <Link href="/dashboard" className="mt-5 inline-block rounded-full bg-teal px-5 py-3 font-semibold text-white">Open the business dashboard</Link>
    </div>
  );

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold">Describe the job</h1>
        {!amplifyConfigured && <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">Demo mode — backend not deployed yet, requests are saved in this browser. Deploying the Amplify backend switches this to Cognito sign-in + DynamoDB.</p>}
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4}
          placeholder="e.g. Paint my bedroom walls, two coats…"
          className="mt-4 w-full rounded-xl border border-slate-300 p-3 focus:border-teal focus:outline-none" />
        <div className="mt-3 flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button key={ex} onClick={() => setDescription(ex)} className="rounded-full bg-sand px-3 py-1 text-xs font-medium hover:bg-teal hover:text-white">{ex}</button>
          ))}
        </div>
        <div className="mt-5 grid gap-3">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="rounded-xl border border-slate-300 p-3" />
          <input value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Email or phone" className="rounded-xl border border-slate-300 p-3" />
          <div className="flex gap-3">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="flex-1 rounded-xl border border-slate-300 p-3" />
            <select value={time} onChange={(e) => setTime(e.target.value)} className="rounded-xl border border-slate-300 p-3">
              {TIMES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>
      </section>

      <section className="rounded-3xl bg-ink p-6 text-white shadow-sm">
        <h2 className="text-xl font-bold">Your itemized quote</h2>
        {!quote && <p className="mt-3 text-white/70">Describe the job in at least a few words and the quote appears here instantly.</p>}
        {quote && (
          <>
            <p className="mt-2 text-sm text-teal-300">{quote.service} · estimated duration {quote.duration}</p>
            <ul className="mt-4 space-y-3">
              {quote.items.map((i) => (
                <li key={i.label} className="flex items-start justify-between gap-4 border-b border-white/10 pb-3">
                  <span><span className="font-semibold">{i.label}</span><br /><span className="text-sm text-white/60">{i.detail}</span></span>
                  <span className="whitespace-nowrap font-semibold">{money(i.low)}–{money(i.high)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-2xl font-bold">{money(quote.low)} – {money(quote.high)}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-white/60">
              {quote.assumptions.map((a) => <li key={a}>{a}</li>)}
            </ul>
            <button onClick={book} disabled={!name.trim() || !contact.trim() || !date}
              className="mt-5 w-full rounded-full bg-teal px-5 py-3 font-semibold text-white disabled:opacity-40">
              Book this slot
            </button>
            {(!name.trim() || !contact.trim() || !date) && <p className="mt-2 text-center text-xs text-white/50">Add your name, contact and a date to book.</p>}
          </>
        )}
      </section>
    </div>
  );
}

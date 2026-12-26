import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QuoteFlow — quotes and bookings without the phone tag",
  description: "Customers describe the job in plain words, get an itemized quote with a price range, and book a time slot. Built on AWS Amplify.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-black/10 bg-white/70 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <Link href="/" className="text-lg font-bold tracking-tight">Quote<span className="text-teal">Flow</span></Link>
            <nav className="flex gap-4 text-sm font-medium">
              <Link href="/app" className="hover:text-teal">Get a quote</Link>
              <Link href="/dashboard" className="hover:text-teal">Business dashboard</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-5xl px-4 pb-10 text-xs text-slate-500">
          QuoteFlow demo — quotes are estimates; final price is confirmed before work starts. No payments in v1.
        </footer>
      </body>
    </html>
  );
}

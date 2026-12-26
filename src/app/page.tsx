import Link from "next/link";

const steps = [
  ["1. Describe it", "“Paint my bedroom, two coats.” Plain words — no forms with twenty fields."],
  ["2. See the price range", "An itemized quote in seconds: prep, materials, labour — with honest assumptions."],
  ["3. Book a slot", "Pick a date and time against that quote. The business sees it instantly."],
];

export default function Home() {
  return (
    <div>
      <section className="rounded-3xl bg-ink px-6 py-12 text-white sm:px-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">For freelancers & local services</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">Stop losing jobs to “how much?” texts.</h1>
        <p className="mt-4 max-w-2xl text-white/80">
          QuoteFlow turns a plain-words job description into an itemized quote with a price range,
          then lets the customer book a time slot against it. You get a tidy dashboard instead of a messy inbox.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/app" className="rounded-full bg-teal px-5 py-3 font-semibold text-white hover:bg-teal-dark">Try the quote flow</Link>
          <Link href="/dashboard" className="rounded-full border border-white/40 px-5 py-3 font-semibold hover:bg-white/10">See the business view</Link>
        </div>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        {steps.map(([title, body]) => (
          <div key={title} className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="font-bold">{title}</h2>
            <p className="mt-2 text-sm text-slate-600">{body}</p>
          </div>
        ))}
      </section>

      <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold">Built on AWS Amplify</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Hosting, sign-in (Amazon Cognito) and the quote-request database (AppSync + DynamoDB) are defined
          in TypeScript with Amplify Gen 2 in the <code>amplify/</code> folder. The quote engine itself runs
          locally in the browser — no AI API key, no per-quote cost — so a small business can run QuoteFlow
          inside the AWS free tier. Until the backend is deployed, the app runs in a clearly labelled demo
          mode with sample data in your browser.
        </p>
      </section>
    </div>
  );
}

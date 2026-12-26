# QuoteFlow

**Plain words in. Itemized quote out. Booked.**

QuoteFlow is a quote-and-booking web app for freelancers and local services
(painters, plumbers, cleaners, handymen, web freelancers). Customers describe
the job in plain words, instantly see an itemized quote with a price range,
and book a date/time slot against it. The business gets a dashboard of
incoming requests with status: new → quoted → booked → done.

Built fresh for **AWS Amplify Your Ideas** (category: Commercial Potential,
`#commercial-potential`). No payments in v1 — booking confirmation only.

## How it works

- **Quote engine** (`src/lib/quoteEngine.ts`): a local, deterministic engine —
  no AI API key, no per-quote cost. It detects the service from the
  description, itemizes prep/materials/labour, and adjusts for urgency and
  scope, always showing its assumptions. The final price is confirmed before
  work starts; the range is an honest estimate.
- **Customer flow** (`/app`): describe → itemized quote → name/contact →
  date/time slot → booked.
- **Business dashboard** (`/dashboard`): request list, pipeline total,
  one-tap status changes.

## Architecture (AWS Amplify Gen 2)

Backend is defined in TypeScript in `amplify/`:

- `amplify/auth/resource.ts` — `defineAuth`, email sign-in for business
  owners (Amazon Cognito).
- `amplify/data/resource.ts` — `defineData` with a `QuoteRequest` model
  (AppSync + DynamoDB). Guests may **create** a request; signed-in owners
  read/update/delete.
- `amplify/backend.ts` — `defineBackend({ auth, data })`.
- `amplify.yml` — Amplify Hosting build spec: backend phase runs
  `npx ampx pipeline-deploy`, frontend builds the Next.js app (`.next`).

**Demo mode:** until the backend is deployed (no `amplify_outputs.json` yet),
the app runs with clearly labelled demo data in the browser, so the full flow
can be tried anywhere. After deploy, set `NEXT_PUBLIC_AMPLIFY_CONFIGURED=1` and `NEXT_PUBLIC_AMPLIFY_OUTPUTS` to the generated outputs JSON
in Amplify Hosting environment variables and the app configures Amplify from
the generated outputs.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000  (demo mode)
```

With a real backend (needs AWS credentials configured):

```bash
npx ampx sandbox   # deploys a personal backend, writes amplify_outputs.json
```

`amplify_outputs.json` is generated — it is gitignored and must never be
committed.

## Deploy to Amplify Hosting

1. Push this folder to a **public GitHub repo** (e.g. `ignaciah/quoteflow`).
2. In the AWS console, open **Amplify** → **Create new app** → **GitHub**,
   authorize, and pick the repo + `main` branch.
3. Amplify detects Next.js and reads `amplify.yml`. When asked, let it create
   the IAM service role for backend deploys (required, or the backend phase
   fails with AccessDenied).
4. **Save and deploy.** First build takes a few minutes; the app appears at
   `https://main.<app-id>.amplifyapp.com`.
5. Add environment variable `NEXT_PUBLIC_AMPLIFY_CONFIGURED=1` and redeploy
   so the frontend connects to the deployed backend.

## What it costs to run

Designed for the **AWS free tier**: Amplify Hosting build minutes and hosting,
Cognito (free for the first 10,000 monthly active users), AppSync and
DynamoDB on-demand at demo/small-business volume. The quote engine runs in
the browser, so there is no AI API bill. Expected running cost for the
hackathon and a small business pilot: **$0/month within free-tier limits**;
beyond that, usage-based pennies per request. (Verify current free-tier
limits in the AWS console before quoting exact numbers in the article.)

## Built with the AWS Amplify skill

The AWS Amplify skill from the **AWS Agent Toolkit** was installed during the
build with the documented command
`npx skills add aws/agent-toolkit-for-aws/skills --skill aws-amplify`
(equivalent official command: `aws agent-toolkit add-skill --skill-name aws-amplify`),
and its Gen 2 references guided the `amplify/` layout, data authorization
rules, and `amplify.yml` pipeline. Install log: `proof/skill-install-attempt.txt`.

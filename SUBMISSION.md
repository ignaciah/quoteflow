# QuoteFlow — submission checklist (AWS Amplify Your Ideas)

Deadline: **Jan 15, 2027, 11:59 PM PST**. Category: **Commercial Potential**,
tag `#commercial-potential`. Live app must stay reachable Jan 16 – Feb 12, 2027.

## Done in this build (Dec 26, 2026)

- [x] Fresh Next.js + TypeScript app (not a redeploy of any earlier app)
- [x] Plain-words → itemized quote with price range (local engine, no API key)
- [x] Booking: date/time slot against the quote
- [x] Business dashboard: requests + status new/quoted/booked/done
- [x] Amplify Gen 2 backend definitions: `amplify/auth`, `amplify/data`
      (QuoteRequest model, guest create / owner manage), `amplify/backend.ts`
- [x] `amplify.yml` for Amplify Hosting (pipeline-deploy + Next.js build)
- [x] Demo mode clearly labelled until backend is deployed
- [x] Amplify skill installed during build; log in `proof/`
- [x] Verified locally (install / typecheck / build / smoke test — see proof/)

## Ignacia's steps (in order, screenshot each)

1. [ ] **GitHub repo:** create public repo `quoteflow`, upload the contents of
       `quoteflow-deploy.zip` (files at the repo root, not inside a folder).
2. [ ] **Amplify skill proof on her machine (extra safety):** install AWS CLI v2,
       sign in, run `aws agent-toolkit add-skill --skill-name aws-amplify`,
       screenshot the result. (The build-time install log is already in `proof/`.)
3. [ ] **Deploy:** AWS console → Amplify → Create new app → GitHub → pick
       `quoteflow` repo, branch `main` → allow the IAM service role creation →
       Save and deploy. Screenshot the build result + the amplifyapp.com URL.
4. [ ] **Connect frontend to backend:** Amplify app → Environment variables →
       add `NEXT_PUBLIC_AMPLIFY_CONFIGURED` = `1` → redeploy. Open the live URL,
       run one quote + booking, screenshot it.
5. [ ] **Demo video < 3 min** (Muse makes it from the live app).
6. [ ] **Article 500+ words** on AWS Builder Center (draft from real build),
       including the required running-cost line and tag `#commercial-potential`.
7. [ ] **Submit** before Jan 15, 2027, 11:59 PM PST with live URL, repo URL,
       video and article links. Keep the app live through Feb 12, 2027.

## Article skeleton (fill from the real build)

- The problem: local services lose jobs answering "how much?" by text.
- What QuoteFlow does, one paragraph, with the live link.
- How it was built: Amplify skill in the Agent Toolkit, Cognito sign-in,
  AppSync + DynamoDB data, Amplify Hosting — what the skill guided vs.
  hand-tuned; local quote engine, no AI API key.
- **Running cost (required):** $0/month within AWS free-tier limits at
  pilot volume (hosting + Cognito + AppSync/DynamoDB on-demand; quote engine
  runs in the browser). Verify current limits before publishing.
- What's next: payments, reminders, multi-staff calendars.
- Tag: #commercial-potential

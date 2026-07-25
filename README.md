# Quarantine Facility App — React (Next.js) Prototype

Frontend: React (via Next.js). Backend: Next.js API routes (Node.js), same project —
no separate server to run or deploy.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Deploy for free on Vercel (~5 minutes)
1. Push this folder to a new **public GitHub repo**.
2. Go to https://vercel.com → sign in with GitHub → **"Add New... Project"**.
3. Import the repo. Vercel auto-detects Next.js — leave all settings default.
4. Click **Deploy**. You'll get a live link like `https://your-app.vercel.app`.

That's it — no environment variables, no external database to configure.

## How to demo the workflow
1. **Nurse** tab → log a temperature for each patient.
2. **Doctor** tab → click "Mark visited". Try it on a patient with no temperature
   logged yet first — you'll see the block with a "log it myself" fallback.
3. **Admin Staff** tab → occupancy, admit a patient, success-rate metric.
4. Sidebar → **"Advance day"** → repeat nurse/doctor steps → after 3 consecutive
   fever-free days, the patient auto-appears in the Admin discharge queue.
5. Try admitting patients until 74/74 to see the capacity block.

## Architecture notes
- Data lives in a module-level in-memory store (`lib/store.js`), shared by all
  API routes. This is intentional for a fast prototype — no database setup needed.
- **Caveat for the deployed version:** Vercel runs API routes as serverless
  functions, so in-memory data can reset between cold starts (it persists fine
  during an active local `npm run dev` session and during a live demo where
  requests keep the function warm). For the real facility this would move to a
  real database (Postgres, etc.) — worth mentioning if asked in the interview.
- All business rules (duplicate-log block, visit-before-temp block, auto-discharge
  eligibility, capacity block, discharge-eligibility enforcement) are enforced
  server-side in `lib/store.js`, not just in the UI — verified by testing the
  API directly.

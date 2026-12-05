# Ask a Philosopher — website

Marketing site for the Ask a Philosopher Android app. Next.js 16 (App Router), GSAP + Lenis for motion, deployed on Vercel.

## Pages
Home · Explore philosophers · Philosopher template (30 pages) · Library · Book template (241 pages) · Pricing · Download / Waitlist · Privacy · Terms · Contact & Support.

## Data comes from the app
Philosophers, the book catalogue, cover designs, contents, daily passages, portraits and paintings are copied from the app repo (`../ask-a-philosopher`). After changing them in the app, run:

    node tools/sync-from-app.mjs ../ask-a-philosopher

Only exact text from the books is shown as quotation (historical-accuracy rule). Website-only writing about each thinker is in `src/data/profiles.ts`; style examples are always labelled "not a quotation".

## Develop
    npm install
    npm run dev

## Deploy to Vercel
1. Push this folder to a Git repository and import it at vercel.com/new (framework: Next.js, no settings to change), or run `npx vercel` here.
2. Add the environment variables from `.env.example` in Vercel → Project → Settings → Environment Variables.
3. Before turning the forms on, run `supabase/website.sql` in the Supabase SQL editor.

## Before launch
- Privacy Policy and Terms are drafts: fill in the bracketed placeholders and have them legally reviewed.
- Replace "Coming soon on Google Play" with the real Play Store link once the app is published.

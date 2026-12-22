# Ask a Philosopher: website

Marketing site for Ask a Philosopher, an Android app for talking with 30 great thinkers in answers grounded in their own words.

**Live site:** https://ask-a-philosopher-web.vercel.app

![Home page: Ask Socrates, over The Death of Socrates](docs/screenshots/home.jpg)

| Philosophers | Library |
| --- | --- |
| ![Grid of philosophers with filters and search](docs/screenshots/philosophers.jpg) | ![Library of public-domain books](docs/screenshots/library.jpg) |

![Answers marked as direct quotation or AI interpretation](docs/screenshots/grounded-answers.jpg)

## Built with

Next.js 16 (App Router), with GSAP and Lenis for motion, deployed on Vercel. The site supports reduced motion.

The app itself lives in [ask-a-philosopher](https://github.com/lena-khn/ask-a-philosopher).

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

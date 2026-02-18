# BEELITE MVP (beelitehk.com)

Next.js + Tailwind CSS MVP for a domestic helper agency website with multilingual routing (`/zh`, `/en`, `/id`), form UI, and admin skeleton.

## Tech Stack
- Next.js (App Router)
- Tailwind CSS
- Supabase (Postgres/Auth/Storage ready)

## Getting Started
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Environment Variables
Create `.env.local`:
```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Routes
- `/:locale` homepage (hero + CTA + trust + process + services + FAQ + CTA + footer)
- `/:locale/about`
- `/:locale/services`
- `/:locale/faq`
- `/:locale/contact`
- `/:locale/worker-form`
- `/:locale/employer-form`
- `/:locale/admin/login`
- `/:locale/admin/dashboard`

## Deploy to Vercel
1. Push repo to GitHub.
2. Import project in Vercel.
3. Add the same env vars (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`).
4. Deploy with default Next.js settings.

## Supabase Next Steps
- Create tables: `worker_submissions`, `employer_submissions`.
- Create storage bucket: `worker-photos` (max file size 10MB via policy).
- Hook form submit handlers to insert rows and upload files.
- Protect admin dashboard by Supabase Auth session + Row Level Security.

# CHAPI Barber Shop — Deployment Guide

Deploy to **Vercel + Supabase** with zero terminal commands. All you need is in this ZIP.

---

## Step 1 — Create a Supabase database (free)

1. Go to **https://supabase.com** → Sign in → **New Project**
2. Name it `chapi-barber`, set a strong DB password (save it — you'll need it)
3. Wait ~2 min for provisioning
4. Go to **Project Settings → Database → Connection string**
5. Copy the **Transaction pooler** URL (port **6543**):
   - Format: `postgresql://postgres.YOUR_REF:YOUR_PASSWORD@aws-0-REGION.pooler.supabase.com:6543/postgres`
   - If your password contains `@`, replace it with `%40`
   - This is the **only** database URL you need

## Step 2 — Push the code to GitHub

1. Unzip this ZIP
2. Create a new GitHub repo (e.g. `chapi-barber`)
3. Push all files to it:
   ```
   git init
   git add .
   git commit -m "CHAPI Barber Shop"
   git branch -M main
   git remote add origin https://github.com/YOU/chapi-barber.git
   git push -u origin main
   ```

## Step 3 — Deploy to Vercel

1. Go to **https://vercel.com** → **Add New → Project**
2. Import your GitHub repo
3. Vercel auto-detects Next.js — **don't change the build settings**
4. Open **Environment Variables** and add these:

| Name | Value |
|------|-------|
| `DATABASE_URL` | `postgresql://postgres.YOUR_REF:YOUR_PASSWORD@aws-0-REGION.pooler.supabase.com:6543/postgres` |
| `NEXTAUTH_SECRET` | Run `openssl rand -base64 32` (or any long random string) |
| `NEXTAUTH_URL` | `https://your-project.vercel.app` (your Vercel URL — add after first deploy if unsure) |
| `ADMIN_PASSWORD` | `chapi2024` (the admin login password) |
| `ADMIN_SESSION_SECRET` | Any long random string (used to sign session cookies) |
| `BLOB_READ_WRITE_TOKEN` | (optional) From Vercel → Storage → Blob. Enables image uploads to Vercel Blob. Without it, uploads fall back to `/public/uploads/`. |

5. Click **Deploy**. The build is fast — it only runs:
   - `prisma generate` (creates the Prisma Client)
   - `next build` (compiles the app)
   - **No database connection during build** → the build always succeeds quickly

## Step 4 — Open your site

That's it! 🎉

The first time someone visits the site, it **automatically sets up the database**
(creates all tables + seeds content) in the background — the visitor just sees a
brief loading screen for ~10 seconds, then the full site loads. No buttons to click,
no setup screen, no manual steps.

- Press **Ctrl+Shift+A** (or **Cmd+Shift+A** on Mac) on the live site to open the admin login
- Use the password you set in `ADMIN_PASSWORD` (default: `chapi2024`)
- Edit all content, images, prices, team, gallery, offers, FAQs from the admin panel

> **Note:** If you ever need to reset the database (e.g. after changing the schema),
> visit `https://YOUR-URL/api/setup` in your browser. This recreates all tables
> and re-seeds the content.

---

## PWA — Install as an App

The site is a full **Progressive Web App**. On Chrome/Edge/Android, an "Install App"
button appears in the PWA section. On iOS Safari, tap **Share → Add to Home Screen**.
The app works offline (service worker caches the shell + images).

## Custom Domain

In Vercel → **Settings → Domains** → add `chapibarber.shop` (or your domain).
Update the `NEXTAUTH_URL` env var to match.

## Troubleshooting

### P1001: Can't reach database server
This happens when using the **direct connection** (port 5432, `db.YOUR_REF.supabase.co`).
The fix is to use the **Transaction pooler** (port 6543, `aws-0-REGION.pooler.supabase.com`)
as your `DATABASE_URL`. The pooler is always reachable from Vercel.

Also check that your Supabase project is not **paused** (free tier pauses after 7 days
of inactivity). Go to supabase.com → your project → it will show a "Resume" button if paused.

### Image uploads don't work
Set `BLOB_READ_WRITE_TOKEN` in Vercel → Settings → Environment Variables.
Get it from Vercel → Storage → Blob → Connect. Without it, uploads fall back to
`/public/uploads/` which only works in dev (Vercel's filesystem is read-only in prod).

### Admin panel won't open
Make sure `ADMIN_PASSWORD` env var is set in Vercel. Default: `chapi2024`.

---

**Tech stack:** Next.js 16 · TypeScript · Prisma (PostgreSQL on Vercel, SQLite locally) · Tailwind CSS 4 · shadcn/ui · Framer Motion · PWA (service worker + manifest).

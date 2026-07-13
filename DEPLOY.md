# CHAPI Barber Shop — Deployment Guide

Deploy to **Vercel + Supabase** with zero terminal commands. All you need is in this ZIP.

---

## Step 1 — Create a Supabase database (free)

1. Go to **https://supabase.com** → Sign in → **New Project**
2. Name it `chapi-barber`, set a strong DB password (save it — you'll need it)
3. Wait ~2 min for provisioning
4. Go to **Project Settings → Database → Connection string → URI**
5. Copy the **direct** connection (port **5432**, NOT 6543)
   - Format: `postgresql://postgres:YOUR_PASSWORD@db.YOUR_REF.supabase.co:5432/postgres`
   - If your password contains `@`, replace it with `%40`

## Step 2 — Get your Supabase API keys

In Supabase → **Project Settings → API**:
- **Project URL** (not needed in env, but useful)
- **anon/publishable key** → starts with `sb_publishable_`
- **service_role secret key** → starts with `sb_secret_`

## Step 3 — Push the code to GitHub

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

## Step 4 — Deploy to Vercel

1. Go to **https://vercel.com** → **Add New → Project**
2. Import your GitHub repo
3. Vercel auto-detects Next.js — **don't change the build settings**
4. Open **Environment Variables** and add these 7:

| Name | Value |
|------|-------|
| `DATABASE_URL` | `postgresql://postgres:YOUR_PASSWORD@db.YOUR_REF.supabase.co:5432/postgres` |
| `NEXTAUTH_SECRET` | Run `openssl rand -base64 32` (or any long random string) |
| `NEXTAUTH_URL` | `https://your-project.vercel.app` (your Vercel URL — add after first deploy if unsure) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `sb_publishable_...` from Supabase API tab |
| `SUPABASE_SERVICE_ROLE_KEY` | `sb_secret_...` from Supabase API tab |
| `ADMIN_USERNAME` | `admin` |
| `ADMIN_PASSWORD` | `chapi1234@1234` |

5. Click **Deploy**. The build will:
   - Run `prisma generate`
   - Push the schema to Supabase (`prisma db push` — creates all tables)
   - Seed the database (`tsx prisma/seed.ts` — adds services, gallery, barbers, etc.)
   - Build the Next.js app
6. If the DB seed step ever fails, the build **still succeeds** (it's wrapped in `|| echo 'skipped'`).
   You can re-seed anytime by visiting `https://YOUR-URL/api/setup` in your browser.

## Step 5 — Open your site

Vercel gives you a `*.vercel.app` URL. That's your live site. 🎉

- Press **Ctrl+Shift+A** (or **Cmd+Shift+A** on Mac) on the live site to open the admin login
- Use `admin` / `chapi1234@1234` to log in
- Edit all content, images, prices, team, gallery, offers, FAQs from the admin panel

---

## PWA — Install as an App

The site is a full **Progressive Web App**. On Chrome/Edge/Android, an "Install App"
button appears in the PWA section. On iOS Safari, tap **Share → Add to Home Screen**.
The app works offline (service worker caches the shell + images).

## Custom Domain

In Vercel → **Settings → Domains** → add `chapibarber.shop` (or your domain).
Update the `NEXTAUTH_URL` env var to match.

## Troubleshooting

### "the URL must start with the protocol `file:`"
The Prisma Client was generated from the SQLite schema instead of the PostgreSQL schema.
This is fixed in the latest `vercel.json` — the build now runs:
`prisma generate --schema=prisma/schema.postgres.prisma`
Make sure your `vercel.json` contains this line (re-download the ZIP if unsure).
**Do NOT remove or change the build command in Vercel settings** — it must stay as-is.

### EMAXCONNSESSION: max clients reached in session mode (pool_size: 15)
You're using the **Session Pooler** (port 6543). Switch `DATABASE_URL` to the **direct
connection** (port **5432**):
```
postgresql://postgres:PASSWORD@db.YOUR_REF.supabase.co:5432/postgres
```
The Session Pooler's 15-connection limit is too small for Prisma on serverless.
The direct connection (port 5432) allows up to 60 connections — plenty for a barber shop.

Alternatively, use the **Transaction Pooler** (port 6543 on the pooler hostname) with
`?pgbouncer=true&connection_limit=1` appended, plus `DIRECT_URL` for migrations.
But the direct connection on port 5432 is simplest and recommended.

### P1001: Can't reach database server
Double-check your `DATABASE_URL`:
- Use port **5432** with the **direct** hostname `db.YOUR_REF.supabase.co`
- If your Supabase password contains `@`, encode it as `%40`

### "Unknown argument `status`" on reviews
This was a schema mismatch (fixed in the latest ZIP). The Postgres schema now exactly
mirrors the SQLite schema, including the `status` field on `ReviewSubmission`.
Re-download the ZIP and redeploy.

### Build succeeded but site shows "Loading…" forever
The DB seed may have been skipped. Visit `https://YOUR-URL/api/setup` in your browser
— this runs `prisma db push` + `prisma db seed` and returns a JSON status.

### Admin panel won't open
Make sure `ADMIN_USERNAME` and `ADMIN_PASSWORD` env vars are set in Vercel.
Default: `admin` / `chapi1234@1234`. The admin password is stored in the database
under the `adminPassword` setting (default `chapi2024` — change it from the admin
panel's Settings tab after first login).

---

**Tech stack:** Next.js 16 · TypeScript · Prisma (PostgreSQL on Vercel, SQLite locally) · Tailwind CSS 4 · shadcn/ui · Framer Motion · PWA (service worker + manifest).

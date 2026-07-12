# CHAPI BARBER SHOP — Deployment Guide
## GitHub → Vercel + Supabase (PostgreSQL)

> ✅ **ALL SECRETS ARE PRE-FILLED.** Every environment variable you need is
> already in `.env.production` (and listed in `SETUP.txt`). You do NOT need
> to run `openssl`, generate keys, or guess any value. Just copy/paste.

This guide walks you through deploying CHAPI Barber Shop to production using **GitHub** for version control, **Vercel** for hosting, and **Supabase** for the database and image storage.

---

## What You'll Need Before Starting

Gather these things first — you'll need them during setup:

| # | What | Where to Get It |
|---|------|-----------------|
| 1 | **GitHub account** | https://github.com/signup |
| 2 | **Vercel account** (free tier works) | https://vercel.com/signup (sign in with GitHub) |
| 3 | **Supabase account** (free tier works) | https://supabase.com/dashboard (sign in with GitHub) |
| 4 | **A strong admin password** | Pick one now — you'll set it as `ADMIN_PASSWORD` |
| 5 | **Your domain** (optional) | e.g. `chapibarber.shop` — can add later |

**You do NOT need to buy anything.** Supabase free tier gives you 500MB PostgreSQL + 1GB file storage. Vercel free tier gives you 100GB bandwidth/month. This is more than enough.

---

## Phase 1: Set Up Supabase (Database + Storage)

### Step 1.1 — Create a Supabase Project

1. Go to https://supabase.com/dashboard
2. Click **"New Project"**
3. Fill in:
   - **Name:** `chapi-barber`
   - **Database Password:** Choose a STRONG password (save it somewhere safe — you'll need it for the `DATABASE_URL`)
   - **Region:** Pick the closest to Ethiopia — **`eu-west-1` (Ireland)** or **`af-south-1` (Cape Town)**
4. Click **"Create new project"** and wait ~2 minutes for it to provision

### Step 1.2 — Get Your Database Connection String

1. In your Supabase project dashboard, go to **Settings** → **Database**
2. Scroll to **"Connection string"** section
3. Select **"URI"** tab
4. Copy the connection string — it looks like:
   ```
   postgresql://postgres.[PROJECT-REF]:[YOUR-PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres
   ```
5. Replace `[YOUR-PASSWORD]` with the database password you chose in Step 1.1
6. **Save this full string** — you'll paste it as `DATABASE_URL` in Vercel later

### Step 1.3 — Create a Storage Bucket for Image Uploads

1. In Supabase dashboard, go to **Storage** (left sidebar)
2. Click **"New Bucket"**
3. Bucket name: `chapi-uploads`
4. Toggle **"Public bucket"** to ON (so uploaded images are accessible via URL)
5. Click **"Create bucket"**

### Step 1.4 — Get Your API Keys

1. Go to **Settings** → **API**
2. Copy these values:
   - **Project URL** → This is `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → This is `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - **service_role** key → This is `SUPABASE_SERVICE_ROLE_KEY` (⚠️ KEEP THIS SECRET!)

### Step 1.5 — Generate a Session Secret

Run this in your terminal (or use any online generator):
```bash
openssl rand -hex 32
```
This gives you a 64-character random string. Save it — this is your `ADMIN_SESSION_SECRET`.

---

## Phase 2: Push Code to GitHub

### Step 2.1 — Create a GitHub Repository

1. Go to https://github.com/new
2. Repository name: `chapi-barber-shop`
3. Set to **Private** (recommended — it's your business code)
4. Do NOT initialize with README (you already have code)
5. Click **"Create repository"**

### Step 2.2 — Push the Source Code

Open your terminal where you extracted the ZIP file, then run:

```bash
# Navigate into the project folder
cd chapi-barber-shop

# Initialize git (if not already)
git init

# Add ALL files
git add -A

# First commit
git commit -m "Initial commit: CHAPI Barber Shop"

# Add your GitHub repo as remote (replace YOUR-USERNAME)
git remote add origin https://github.com/YOUR-USERNAME/chapi-barber-shop.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**That's it!** Your code is now on GitHub.

---

## Phase 3: Deploy to Vercel

### Step 3.1 — Connect Vercel to GitHub

1. Go to https://vercel.com/dashboard
2. Click **"Add New"** → **"Project"**
3. Under "Import Git Repository", find `chapi-barber-shop`
4. Click **"Import"**

### Step 3.2 — Configure Build Settings

Vercel auto-detects Next.js, so most settings are pre-filled. Verify:

| Setting | Value |
|---------|-------|
| **Framework Preset** | Next.js (auto-detected) |
| **Build Command** | `npx prisma generate --schema=prisma/schema.postgres.prisma && npx prisma db push --schema=prisma/schema.postgres.prisma && npm run build` |
| **Install Command** | `npm install` |
| **Output Directory** | Leave default (auto) |
| **Node.js Version** | 18.x or 20.x |

> **Important:** The build command generates the Prisma client for PostgreSQL, pushes your schema to Supabase, then builds Next.js. On the FIRST deploy this creates all your tables. On later deploys it only applies schema changes.

### Step 3.3 — Set Environment Variables (ALL PRE-FILLED)

In the Vercel project settings, go to **Settings** → **Environment Variables**. Add these EXACTLY as shown — every value is already filled in for you (also available in `.env.production`):

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | `postgresql://postgres:chapi1234%401234@db.toudtcaauysxblqhquci.supabase.co:5432/postgres` |
| `ADMIN_PASSWORD` | `chapi2026` |
| `ADMIN_SESSION_SECRET` | `43f43fa1921c472bebc53aa0155ae4ed6b9a348dc501888c3ae5bb5717bb7a6f` |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://toudtcaauysxblqhquci.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `sb_publishable_j-mSt1u-1PA34e2a2hrP2Q_bgmArvcA` |
| `SUPABASE_SERVICE_ROLE_KEY` | `sb_secret_O2NjuUBbvbwnju_jNifnjw_-sbWppB5` |
| `SUPABASE_STORAGE_BUCKET` | `chapi-uploads` |
| `NEXT_PUBLIC_SITE_URL` | `https://chapibarber.shop` (update to your Vercel URL after first deploy, then back to your custom domain later) |

> **Note:** The `%40` in `DATABASE_URL` is the URL-encoded form of `@`. Do NOT replace it — it's correct as-is.
>
> **Click the lock icon** 🔒 next to sensitive variables (ADMIN_PASSWORD, ADMIN_SESSION_SECRET, SUPABASE_SERVICE_ROLE_KEY, DATABASE_URL) to prevent them from being exposed in preview deployments.

### Step 3.4 — Deploy!

Click **"Deploy"** and wait 2-3 minutes. Vercel will:
1. Install all dependencies
2. Auto-select the PostgreSQL schema via `scripts/select-schema.sh`
3. Generate the Prisma client for PostgreSQL
4. Push your database schema to Supabase (creates all tables)
5. Build the Next.js app
6. Deploy it globally

When it says **"Ready"**, click the URL to see your live site! 🎉

---

## Phase 4: Seed Your Database

After the first deploy, your database has all the TABLES but NO DATA yet. You need to seed it.

### Option A: From Your Local Machine (Recommended)

```bash
# Set your production DATABASE_URL temporarily
export DATABASE_URL="postgresql://postgres.[REF]:[PASS]@aws-0-[REGION].pooler.supabase.com:6543/postgres"

# Run the schema selector + seed
bash scripts/select-schema.sh
npx prisma db seed
```

### Option B: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Link to your project
vercel link

# Pull env vars locally
vercel env pull .env.local

# Seed
npx prisma db seed
```

### What Gets Seeded

The seed script (`prisma/seed.ts`) populates:
- **Settings** (40+ key-value pairs: hero text, section titles, contact info, etc.)
- **Owner** (Chapi's bio, photo, social links)
- **Gallery** (20 work images — references files in `/public/gallery/`)
- **Celebrities** (5 celebrity clients — references files in `/public/celebrities/`)
- **Videos** (5 TikTok links)
- **Services** (3 sections: VIP, Normal, Baby & Child)
- **Amenities** (4 features)
- **Testimonials** (3 reviews)
- **Opening Hours** (7 days)
- **FAQs** (7 questions & answers)

---

## Phase 5: Post-Deploy Checklist

### 5.1 — Verify the Site

- [ ] Site loads at your Vercel URL
- [ ] Hero section displays correctly with logos
- [ ] All images load (gallery, celebrities, owner, logos, textures)
- [ ] Services carousel works
- [ ] Testimonials carousel works
- [ ] Videos section shows TikTok embeds
- [ ] Contact section shows correct hours
- [ ] FAQ section expands/collapses
- [ ] Booking form submits
- [ ] Review form submits
- [ ] Mobile responsive (test on your phone!)

### 5.2 — Test Admin Panel

1. Open your site
2. Access the admin panel: **press `Ctrl + Shift + A`** (or tap the footer dot 5 times)
3. Login with your `ADMIN_PASSWORD`
4. Test editing content in each tab
5. Test the image upload (URL mode should work immediately; Upload mode requires Supabase Storage)

### 5.3 — Connect Your Custom Domain (Optional)

1. In Vercel dashboard, go to your project → **Settings** → **Domains**
2. Add your domain (e.g. `chapibarber.shop`)
3. Add a DNS record at your domain registrar:
   - **Type:** `CNAME`
   - **Name:** `@` (or `www`)
   - **Value:** `cname.vercel-dns.com`
4. Wait for DNS to propagate (5 min to 48 hours)
5. Update `NEXT_PUBLIC_SITE_URL` in Vercel env vars to your custom domain

### 5.4 — Update `metadataBase` in `src/app/layout.tsx`

After connecting your custom domain, update the `metadataBase` URL:

```typescript
// In src/app/layout.tsx, change:
metadataBase: new URL("https://chapibarber.shop"),
```

Then redeploy (just push a commit to GitHub).

---

## Phase 6: Custom Domain DNS Setup (Detailed)

If you bought `chapibarber.shop`, here's exactly what DNS records to add:

| Type | Name | Value | Notes |
|------|------|-------|-------|
| `CNAME` | `@` | `cname.vercel-dns.com` | Apex domain |
| `CNAME` | `www` | `cname.vercel-dns.com` | www subdomain |

If your registrar doesn't support apex CNAME (some don't), use these instead:

| Type | Name | Value |
|------|------|-------|
| `A` | `@` | `76.76.21.21` |
| `CNAME` | `www` | `cname.vercel-dns.com` |

---

## Troubleshooting

### "Build failed: Prisma Client could not be generated"
- Make sure `DATABASE_URL` starts with `postgresql://` in Vercel env vars
- Make sure the Supabase database password in the URL doesn't contain special characters that need URL-encoding (e.g. `#` → `%23`)

### "Site loads but no content / empty sections"
- You need to seed the database (Phase 4). Tables are created on build, but data must be seeded separately.

### "Image upload doesn't work in admin"
- Make sure `SUPABASE_SERVICE_ROLE_KEY` and `NEXT_PUBLIC_SUPABASE_URL` are set in Vercel
- Make sure the `chapi-uploads` bucket exists and is set to public
- As a workaround, use the "URL" tab in the image upload component to paste external image URLs

### "Admin panel won't open / login fails"
- Make sure `ADMIN_PASSWORD` is set correctly in Vercel env vars
- Clear your browser cookies and try again
- The session secret must be set (`ADMIN_SESSION_SECRET`) or sessions won't work

### "Hydration mismatch errors in browser console"
- This is normal if you have the Grammarly browser extension installed
- It doesn't affect users — the code has `suppressHydrationWarning` to handle it

### "Fonts look different / not loading"
- The site uses Google Fonts (Playfair Display, Bebas Neue, Cinzel, Cormorant Garamond)
- Google Fonts are loaded by `next/font/google` which works automatically on Vercel

### "PWA install prompt doesn't appear"
- PWA requires HTTPS (Vercel provides this automatically)
- The install prompt only shows on mobile browsers that support it (Chrome Android, Safari iOS 16.4+)
- The user must visit the site at least twice before the prompt appears

---

## Architecture Overview

```
┌─────────────────────────────────────────────┐
│                  Vercel                      │
│                                              │
│  ┌──────────────────────────────────────┐   │
│  │         Next.js 16 App               │   │
│  │                                      │   │
│  │  ┌─────────┐  ┌──────────────────┐  │   │
│  │  │  Pages   │  │  API Routes      │  │   │
│  │  │  (SSR)   │  │  /api/admin/*    │  │   │
│  │  │          │  │  /api/content    │  │   │
│  │  │          │  │  /api/bookings   │  │   │
│  │  └────┬─────┘  └───────┬──────────┘  │   │
│  │       │                │              │   │
│  └───────┼────────────────┼──────────────┘   │
│          │                │                  │
└──────────┼────────────────┼──────────────────┘
           │                │
     ┌─────▼─────┐   ┌─────▼──────────┐
     │  Supabase  │   │  Supabase      │
     │  Database  │   │  Storage       │
     │            │   │                │
     │ PostgreSQL │   │  chapi-uploads │
     │ (Tables)   │   │  bucket        │
     │            │   │  (Images)      │
     └────────────┘   └────────────────┘
```

---

## Environment Variables Quick Reference

### Required for Production

| Variable | Example | Purpose |
|----------|---------|---------|
| `DATABASE_URL` | `postgresql://postgres.abc...` | Connects to Supabase PostgreSQL |
| `ADMIN_PASSWORD` | `MyStr0ngP@ss!` | Admin panel login password |
| `ADMIN_SESSION_SECRET` | `a1b2c3d4...` (64 chars) | Signs session cookies |

### Optional but Recommended

| Variable | Example | Purpose |
|----------|---------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://abc.supabase.co` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | `eyJhbG...` | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJhbG...` | Server-side Supabase access |
| `SUPABASE_STORAGE_BUCKET` | `chapi-uploads` | Storage bucket name |
| `NEXT_PUBLIC_SITE_URL` | `https://chapibarber.shop` | Your production domain |

### For Local Development Only

| Variable | Example | Purpose |
|----------|---------|---------|
| `DATABASE_URL` | `file:./db/custom.db` | SQLite database (default) |

---

## Admin Panel Access

The admin panel is intentionally hidden from regular visitors:

1. **Keyboard shortcut:** Press `Ctrl + Shift + A` (or `Cmd + Shift + A` on Mac)
2. **Footer dot:** Tap the small dot in the footer 5 times
3. **Login password:** Whatever you set as `ADMIN_PASSWORD`

Once logged in, you can edit ALL content: text, images, services, team, bookings, reviews, and more — no code changes needed.

---

## Summary: Everything Is Already Provided

✅ **All secrets are pre-filled** in `.env.production`, `SETUP.txt`, and the table above.

The only manual steps are:

1. Create a Supabase project (if you haven't already — the project ref `toudtcaauysxblqhquci` is already wired in)
2. Create the `chapi-uploads` storage bucket in Supabase → Storage (public bucket)
3. Upload the source to GitHub
4. Import to Vercel, paste the 8 env vars from `SETUP.txt`, click Deploy

**No terminal commands. No key generation. No edits to any file.**

---

Built with ❤️ for CHAPI Barber Shop, Hawassa, Ethiopia.
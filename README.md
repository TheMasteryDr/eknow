# EKnowFX — Corporate Trading Education Website & CMS

A complete, production-ready multi-page corporate website, interactive Position Size Calculator, admissions lead management system, and authenticated Admin CMS for **EKnowFX**.

---

## Architecture & Tech Stack

- **Framework:** Next.js 15 (App Router, Server Components, Turbopack)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + configurable CSS design tokens (`src/app/globals.css`)
- **Database:** PostgreSQL + Prisma ORM (14 typed models, SQL migrations, seed script)
- **Authentication:** `bcryptjs` password hashing + `jose` HS256 signed `HttpOnly` JWT session cookies
- **Validation:** Zod (shared client + server schemas + anti-spam honeypot)
- **Motion:** `motion` (Framer Motion) respecting `prefers-reduced-motion`
- **Testing:** Vitest unit test suite + full end-to-end API/route verification

---

## Local Setup & Development

### 1. Prerequisites
- Node.js 22+ LTS
- PostgreSQL 15+ (or use the included zero-config local PostgreSQL runner via `npm run db:local` or `docker compose up -d`)

### 2. Environment Variables
Copy `.env.example` to `.env` and populate your secrets:

```bash
cp .env.example .env
```

Required variables:
- `DATABASE_URL` — PostgreSQL connection string
- `NEXT_PUBLIC_SITE_URL` — Canonical site origin (e.g., `https://eknowfx.com`)
- `AUTH_SECRET` — Cryptographically strong random string (min 32 characters) for signing admin sessions
- `ADMIN_SEED_EMAIL`, `ADMIN_SEED_PASSWORD`, `ADMIN_SEED_NAME` — Initial admin user created during seeding
- Optional email: `RESEND_API_KEY`, `EMAIL_FROM`, `ADMIN_NOTIFICATION_EMAIL` (gracefully logs in development when omitted)

### 3. Install, Migrate & Seed

```bash
npm install

# Option A: Start local PostgreSQL via Docker
docker compose up -d

# Option B: Start embedded local PostgreSQL (no Docker required)
npm run db:local

# Apply Prisma migrations & seed verified + draft records
npx prisma migrate deploy
npm run db:seed
```

### 4. Run Development or Production Server

```bash
# Development
npm run dev

# Production check & launch
npm run typecheck
npm test
npm run build
npm run start
```

---

## Production Deployment Guide (Vercel / Render / VPS)

1. Provision a managed PostgreSQL database (Neon, Supabase, Railway, or RDS) and copy its pooled/direct `DATABASE_URL`.
2. Set all environment variables from `.env.example` in your hosting provider (never commit `.env`).
3. Run `npx prisma migrate deploy` as part of your release step.
4. Run `npm run db:seed` once to initialize the default Admin account and base site settings, then immediately rotate the admin password or update credentials via database/Admin setup.
5. Configure `RESEND_API_KEY` + verified sender domain (`admissions@eknowfx.com`) so enrollment inquiries trigger instant email notifications.
6. Confirm DNS & SSL for `https://eknowfx.com` and update `NEXT_PUBLIC_SITE_URL`.

---

## Project Documentation Deliverables

- [`CONTENT_RESEARCH.md`](./CONTENT_RESEARCH.md) — Source audit, recovered brand assets (`#3A4392` logo mark, Telegram, WhatsApp), reference site analysis, missing company assets, and facts requiring management approval.
- [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) — Color tokens, typography scale, full 21-route sitemap, and Admin CMS inventory.
- [`ADMIN_GUIDE.md`](./ADMIN_GUIDE.md) — Staff operations guide for managing leads, programmes, market analyses, articles, testimonials, branches, and SEO settings.
- [`TESTING_REPORT.md`](./TESTING_REPORT.md) — Verification report covering unit tests, TypeScript checks, production build, database persistence, API endpoints, and visual QA.

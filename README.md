# Kibeti Bags

Premium thrift handbag e-commerce built with Next.js App Router, Prisma, Supabase, and Safaricom Daraja (M-Pesa).

## Core Business Rules

- No customer authentication
- Guest direct purchase
- M-Pesa only
- Reservation requires 50% deposit
- Reservation expires after 5 days if balance is not completed
- Admin-only operations for inventory, orders, reservations, analytics, and refunds workflow

## Tech Stack

- Next.js 16 App Router + TypeScript
- Tailwind CSS + shadcn-style UI primitives
- Prisma ORM + Supabase Postgres
- Supabase Auth (admin only) + Supabase Storage (product images)
- Safaricom Daraja (STK push + callback + verify)
- Vercel Cron for reservation expiry checks

## Setup

1. Install dependencies

```bash
npm install
```

2. Create environment file

```bash
cp .env.example .env.local
```

3. Update `.env.local` with real values:
- `DATABASE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- Daraja credentials
- `CRON_SECRET`

4. Generate Prisma client and push schema

```bash
npm run prisma:generate
npm run db:push
```

5. Seed baseline data

```bash
npm run seed
```

6. Start dev server

```bash
npm run dev
```

## Supabase Storage

- Bucket: `product-images`
- Uploads are server-side through `/api/admin/images/upload`
- File type and size validation are enforced

## Vercel Cron

Configured in `vercel.json`:

- `GET /api/cron/expire-reservations` hourly
- Requires `Authorization: Bearer <CRON_SECRET>`

## Test + Lint

```bash
npm run lint
npm run test
```

## Project Structure

- `src/app` routes and route handlers
- `src/components` storefront/admin/ui components
- `src/lib` shared integrations, validation, auth, utilities
- `src/server` query and service layers
- `prisma/schema.prisma` domain schema and enums

## Deployment URL

- Production URL: https://kibetibags.vercel.app
- Daraja callback URL: https://kibetibags.vercel.app/api/mpesa/callback


# Supabase RLS and Storage Setup

## 1. Create bucket

Create a public bucket named `product-images`.

## 2. SQL setup

Run the SQL in `supabase/rls.sql`.

## 3. Notes

- Admin-side mutations are primarily controlled through server-side auth checks and Prisma services.
- Public storefront queries are read-only and only expose available products.
- Supabase Auth is used for admin sessions only.

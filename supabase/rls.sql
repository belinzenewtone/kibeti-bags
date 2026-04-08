-- Supabase RLS baseline for Kibeti Bags.
-- Apply this in Supabase SQL editor after schema migrations.

create or replace function public.is_admin_user()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public."AdminUser" admin_user
    where lower(admin_user.email) = lower(coalesce(auth.jwt() ->> 'email', auth.email()))
  );
$$;

revoke all on function public.is_admin_user() from public;
grant execute on function public.is_admin_user() to authenticated;

alter table if exists public."AdminUser" enable row level security;
alter table if exists public."Product" enable row level security;
alter table if exists public."ProductImage" enable row level security;
alter table if exists public."Order" enable row level security;
alter table if exists public."OrderItem" enable row level security;
alter table if exists public."Reservation" enable row level security;
alter table if exists public."PaymentEvent" enable row level security;
alter table if exists public."AdminNotification" enable row level security;
alter table if exists public."AuditLog" enable row level security;
alter table if exists public."DeliveryZone" enable row level security;
alter table if exists public."AppSetting" enable row level security;
alter table if exists public."GuestCart" enable row level security;
alter table if exists public."GuestCartItem" enable row level security;

drop policy if exists "public can read available products" on public."Product";
drop policy if exists "public can read product images" on public."ProductImage";
drop policy if exists "admin full access products" on public."Product";
drop policy if exists "admin full access product images" on public."ProductImage";
drop policy if exists "admin full access orders" on public."Order";
drop policy if exists "admin full access reservations" on public."Reservation";
drop policy if exists "admin full access notifications" on public."AdminNotification";
drop policy if exists "admin full access audit logs" on public."AuditLog";

drop policy if exists "public read available products" on public."Product";
drop policy if exists "public read available product images" on public."ProductImage";
drop policy if exists "public read active delivery zones" on public."DeliveryZone";
drop policy if exists "admin full access admin users" on public."AdminUser";
drop policy if exists "admin full access products" on public."Product";
drop policy if exists "admin full access product images" on public."ProductImage";
drop policy if exists "admin full access orders" on public."Order";
drop policy if exists "admin full access order items" on public."OrderItem";
drop policy if exists "admin full access reservations" on public."Reservation";
drop policy if exists "admin full access payment events" on public."PaymentEvent";
drop policy if exists "admin full access notifications" on public."AdminNotification";
drop policy if exists "admin full access audit logs" on public."AuditLog";
drop policy if exists "admin full access delivery zones" on public."DeliveryZone";
drop policy if exists "admin full access app settings" on public."AppSetting";
drop policy if exists "admin full access guest carts" on public."GuestCart";
drop policy if exists "admin full access guest cart items" on public."GuestCartItem";

create policy "public read available products"
on public."Product"
for select
to anon, authenticated
using (status = 'AVAILABLE');

create policy "public read available product images"
on public."ProductImage"
for select
to anon, authenticated
using (
  exists (
    select 1
    from public."Product" product
    where product.id = "productId"
      and product.status = 'AVAILABLE'
  )
);

create policy "public read active delivery zones"
on public."DeliveryZone"
for select
to anon, authenticated
using ("isActive" = true);

create policy "admin full access admin users"
on public."AdminUser"
for all
to authenticated
using (public.is_admin_user())
with check (public.is_admin_user());

create policy "admin full access products"
on public."Product"
for all
to authenticated
using (public.is_admin_user())
with check (public.is_admin_user());

create policy "admin full access product images"
on public."ProductImage"
for all
to authenticated
using (public.is_admin_user())
with check (public.is_admin_user());

create policy "admin full access orders"
on public."Order"
for all
to authenticated
using (public.is_admin_user())
with check (public.is_admin_user());

create policy "admin full access order items"
on public."OrderItem"
for all
to authenticated
using (public.is_admin_user())
with check (public.is_admin_user());

create policy "admin full access reservations"
on public."Reservation"
for all
to authenticated
using (public.is_admin_user())
with check (public.is_admin_user());

create policy "admin full access payment events"
on public."PaymentEvent"
for all
to authenticated
using (public.is_admin_user())
with check (public.is_admin_user());

create policy "admin full access notifications"
on public."AdminNotification"
for all
to authenticated
using (public.is_admin_user())
with check (public.is_admin_user());

create policy "admin full access audit logs"
on public."AuditLog"
for all
to authenticated
using (public.is_admin_user())
with check (public.is_admin_user());

create policy "admin full access delivery zones"
on public."DeliveryZone"
for all
to authenticated
using (public.is_admin_user())
with check (public.is_admin_user());

create policy "admin full access app settings"
on public."AppSetting"
for all
to authenticated
using (public.is_admin_user())
with check (public.is_admin_user());

create policy "admin full access guest carts"
on public."GuestCart"
for all
to authenticated
using (public.is_admin_user())
with check (public.is_admin_user());

create policy "admin full access guest cart items"
on public."GuestCartItem"
for all
to authenticated
using (public.is_admin_user())
with check (public.is_admin_user());

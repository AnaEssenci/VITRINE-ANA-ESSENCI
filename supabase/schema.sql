create extension if not exists "pgcrypto";

create table if not exists public.profiles (id uuid primary key references auth.users(id) on delete cascade, role text not null default 'admin' check (role in ('admin')), created_at timestamptz not null default now());
create table if not exists public.products (id uuid primary key default gen_random_uuid(), slug text unique, name text not null, brand text not null, line text, category text not null check (category in ('feminino','masculino','unissex','kit')), family text, volume text, price numeric(10,2), sale_price numeric(10,2), description text, notes_top text, notes_heart text, notes_base text, main_image_url text, images jsonb not null default '[]'::jsonb, available boolean not null default false, published boolean not null default false, featured boolean not null default false, review_status text not null default 'pending' check (review_status in ('pending','approved','rejected')), created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table if not exists public.store_settings (key text primary key, value jsonb not null default '{}'::jsonb, updated_at timestamptz not null default now());
create table if not exists public.reviews (id uuid primary key default gen_random_uuid(), customer_name text not null, content text not null, rating int check (rating between 1 and 5), published boolean not null default false, created_at timestamptz not null default now());
create table if not exists public.banners (id uuid primary key default gen_random_uuid(), title text, image_url text, link_url text, active boolean not null default false, sort_order int not null default 0);

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.store_settings enable row level security;
alter table public.reviews enable row level security;
alter table public.banners enable row level security;

create or replace function public.is_admin() returns boolean language sql security definer set search_path = public stable as $$ select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin') $$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

drop policy if exists "public reads published products" on public.products;
drop policy if exists "admins manage products" on public.products;
create policy "public reads published products" on public.products for select using (published = true and review_status = 'approved');
create policy "admins manage products" on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admins read own profile" on public.profiles;
create policy "admins read own profile" on public.profiles for select to authenticated using (id = auth.uid());

drop policy if exists "admins manage settings" on public.store_settings;
drop policy if exists "public reads theme setting" on public.store_settings;
create policy "admins manage settings" on public.store_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "public reads theme setting" on public.store_settings for select using (key = 'theme');

drop policy if exists "public reads published reviews" on public.reviews;
drop policy if exists "admins manage reviews" on public.reviews;
create policy "public reads published reviews" on public.reviews for select using (published = true);
create policy "admins manage reviews" on public.reviews for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "public reads active banners" on public.banners;
drop policy if exists "admins manage banners" on public.banners;
create policy "public reads active banners" on public.banners for select using (active = true);
create policy "admins manage banners" on public.banners for all to authenticated using (public.is_admin()) with check (public.is_admin());

insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true) on conflict (id) do nothing;
drop policy if exists "public product images" on storage.objects;
drop policy if exists "admins upload product images" on storage.objects;
drop policy if exists "admins update product images" on storage.objects;
drop policy if exists "admins delete product images" on storage.objects;
create policy "public product images" on storage.objects for select using (bucket_id = 'product-images');
create policy "admins upload product images" on storage.objects for insert to authenticated with check (bucket_id = 'product-images' and public.is_admin());
create policy "admins update product images" on storage.objects for update to authenticated using (bucket_id = 'product-images' and public.is_admin()) with check (bucket_id = 'product-images' and public.is_admin());
create policy "admins delete product images" on storage.objects for delete to authenticated using (bucket_id = 'product-images' and public.is_admin());

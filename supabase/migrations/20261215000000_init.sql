-- CareerFolio: tabel pesanan dan event funnel.
-- Jalankan sekali di Supabase SQL Editor. Aman dijalankan ulang.
-- Semua akses lewat fungsi server (service role). Anon/publik tidak bisa membaca apa pun.

create extension if not exists pgcrypto;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  template_id text not null,
  template_name text not null,
  category text not null,
  package_id text not null,
  package_name text not null,
  price integer not null check (price >= 0),
  name text not null,
  email text not null,
  phone text not null,
  university text not null,
  major text not null,
  year text not null,
  bio text not null default '',
  linkedin text not null default '',
  assets_link text not null default '',
  details jsonb not null default '{}'::jsonb,
  status text not null default 'baru'
    check (status in ('baru','dihubungi','menunggu_bayar','lunas','dikerjakan','revisi','selesai','batal')),
  paid_amount integer not null default 0 check (paid_amount >= 0),
  paid_at timestamptz,
  notes text not null default '',
  next_action text not null default '',
  next_action_at date,
  portfolio_url text not null default ''
);

create index if not exists orders_created_at_idx on public.orders (created_at desc);
create index if not exists orders_status_idx on public.orders (status);

create table if not exists public.events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  type text not null check (type in ('landing','catalog','preview','order_form','order')),
  template_id text
);

create index if not exists events_created_at_idx on public.events (created_at);

alter table public.orders enable row level security;
alter table public.events enable row level security;
revoke all on public.orders from anon, authenticated;
revoke all on public.events from anon, authenticated;

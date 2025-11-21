create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('user', 'provider', 'admin')),
  full_name text,
  phone text,
  timezone text default 'America/Los_Angeles',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.providers (
  id uuid primary key references public.profiles(id) on delete cascade,
  specialty text,
  bio text,
  telehealth boolean default true,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.appointment_types (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  duration_minutes int not null check (duration_minutes > 0),
  price_cents int not null default 0,
  is_active boolean default true
);

create table if not exists public.availability_slots (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references public.providers(id) on delete cascade,
  weekday int not null check (weekday between 0 and 6),
  start_time time not null,
  end_time time not null,
  effective_from date,
  effective_to date,
  created_at timestamptz default now()
);

create table if not exists public.blocked_times (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references public.providers(id) on delete cascade,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  reason text
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete restrict,
  provider_id uuid not null references public.providers(id) on delete restrict,
  appointment_type_id uuid not null references public.appointment_types(id),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null check (status in ('pending', 'confirmed', 'cancelled')),
  notes text,
  cancelled_reason text,
  created_by uuid not null references public.profiles(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references public.profiles(id),
  entity text not null,
  entity_id uuid not null,
  action text not null,
  details jsonb,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.providers enable row level security;
alter table public.appointments enable row level security;

create policy if not exists "read own profile" on public.profiles for select using (auth.uid() = id);
create policy if not exists "update own profile" on public.profiles for update using (auth.uid() = id);
create policy if not exists "admins read all profiles" on public.profiles for select using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

create policy if not exists "list active providers" on public.providers for select using (is_active = true);
create policy if not exists "manage own provider profile" on public.providers for all using (id = auth.uid());
create policy if not exists "admins manage providers" on public.providers for all using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

create policy if not exists "user read own appointments" on public.appointments for select using (user_id = auth.uid());
create policy if not exists "user manage own appointments" on public.appointments for update using (user_id = auth.uid());
create policy if not exists "provider read own appointments" on public.appointments for select using (provider_id = auth.uid());
create policy if not exists "provider manage own appointments" on public.appointments for update using (provider_id = auth.uid());
create policy if not exists "admin all appointments" on public.appointments for all using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

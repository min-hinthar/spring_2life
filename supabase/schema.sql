-- Supabase schema for 2Life mental health platform
-- Run with `supabase db push` or execute in the SQL editor

create extension if not exists "uuid-ossp";

create table if not exists providers (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  role text not null check (role in ('Therapist', 'Psychiatrist')),
  slug text unique,
  specialty text,
  focus text,
  accepts_new_clients boolean default true,
  virtual boolean default true,
  created_at timestamptz default now()
);

create table if not exists profiles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  phone text,
  personal_story text,
  emergency_contact text,
  communication_preferences text,
  created_at timestamptz default now()
);

create table if not exists appointments (
  id uuid primary key default uuid_generate_v4(),
  patient_id uuid references profiles(id) on delete cascade,
  provider_id uuid references providers(id) on delete set null,
  type text not null,
  status text not null default 'requested',
  requested_time timestamptz default now(),
  scheduled_time timestamptz,
  preferred_mode text,
  notes text,
  created_at timestamptz default now()
);

create table if not exists notifications (
  id uuid primary key default uuid_generate_v4(),
  appointment_id uuid references appointments(id) on delete cascade,
  recipient_email text not null,
  status text default 'pending',
  sent_at timestamptz
);

-- Storage bucket for patient files
insert into storage.buckets (id, name, public) values ('patient-files', 'patient-files', false)
  on conflict (id) do nothing;

-- Demo users
insert into auth.users (id, email, encrypted_password, email_confirmed_at)
values
  ('9e8db3ee-6ee2-4b6f-9b65-bd47c8d390d0', 'demo@patient.com', crypt('Password123!', gen_salt('bf')), now()),
  ('3d49fe79-215d-4a19-8d4c-7d4a5760d59c', 'admin@2life.app', crypt('Password123!', gen_salt('bf')), now())
on conflict (id) do nothing;

insert into profiles (id, user_id, full_name, email, phone, personal_story, emergency_contact, communication_preferences)
values
  ('c76857d3-9381-4a8d-9a31-1f3c6f6eeaaa', '9e8db3ee-6ee2-4b6f-9b65-bd47c8d390d0', 'Demo Patient', 'demo@patient.com', '+1-555-123-4567', 'Looking for steady, gentle support', 'Jamie Doe - +1-555-888-9999', 'Video'),
  ('1c6b3f14-cc6f-468d-8a9f-7b5c114edabc', '3d49fe79-215d-4a19-8d4c-7d4a5760d59c', 'Care Team Admin', 'admin@2life.app', '+1-555-001-1001', 'Admin user for coordination', 'Security Desk - +1-555-009-0000', 'Secure messaging')
on conflict (id) do nothing;

insert into providers (id, name, role, slug, specialty, focus, accepts_new_clients, virtual)
values
  ('b2a7ad2c-67c1-4fc4-9ec5-5c5992a1aaf1', 'Dr. Liana Rhodes', 'Therapist', 'dr-liana-rhodes', 'CBT & Trauma', 'Trauma-informed care', true, true),
  ('e6e33b30-e69a-49ec-94bb-5bdce6d37cd9', 'Dr. Mateo Chen', 'Psychiatrist', 'dr-mateo-chen', 'Mood & Anxiety', 'Holistic medication management', true, false),
  ('0ae3adfd-0e5c-4b7f-8c59-5a56c1b49c83', 'Priya Narayan, LCSW', 'Therapist', 'priya-narayan-lcsw', 'Relationships', 'Couples & family systems', false, true)
on conflict (id) do nothing;

insert into appointments (id, patient_id, provider_id, type, status, requested_time, scheduled_time, preferred_mode, notes)
values
  ('7d5b9b64-1f2b-4d43-a9b0-4d1c3f5c9d01', 'c76857d3-9381-4a8d-9a31-1f3c6f6eeaaa', 'b2a7ad2c-67c1-4fc4-9ec5-5c5992a1aaf1', 'Therapy', 'confirmed', now(), now() + interval '1 day', 'Video', 'Focus on anxiety coping skills'),
  ('2a3cfd34-4fcb-4a32-b1b2-1839c752b70c', 'c76857d3-9381-4a8d-9a31-1f3c6f6eeaaa', 'e6e33b30-e69a-49ec-94bb-5bdce6d37cd9', 'Medication review', 'requested', now(), null, 'In-person', 'Discuss medication adjustments')
on conflict (id) do nothing;

-- Example policy scaffolding (enable after testing)
-- alter table profiles enable row level security;
-- create policy "profiles are editable by owner" on profiles
--   for update using (auth.uid() = user_id);

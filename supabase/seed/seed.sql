-- Seed appointment types
insert into public.appointment_types (id, name, duration_minutes, price_cents, is_active)
values
  ('00000000-0000-0000-0000-000000000001', 'Medication Management', 30, 15000, true),
  ('00000000-0000-0000-0000-000000000002', 'Therapy Session', 50, 20000, true)
on conflict (id) do nothing;

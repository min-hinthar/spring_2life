import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceRoleKey) {
  throw new Error("Missing Supabase credentials");
}

const supabase = createClient(url, serviceRoleKey);

async function main() {
  const { data: user } = await supabase.auth.admin.createUser({
    email: "patient@test.com",
    password: "Spring2Life!",
    email_confirm: true,
  });

  const { data: provider } = await supabase.auth.admin.createUser({
    email: "provider@test.com",
    password: "Spring2Life!",
    email_confirm: true,
  });

  const { data: admin } = await supabase.auth.admin.createUser({
    email: "admin@test.com",
    password: "Spring2Life!",
    email_confirm: true,
  });

  await supabase.from("profiles").upsert([
    { id: user?.user?.id, role: "user", full_name: "Test User" },
    { id: provider?.user?.id, role: "provider", full_name: "Provider Test" },
    { id: admin?.user?.id, role: "admin", full_name: "Admin Test" },
  ]);

  if (provider?.user?.id) {
    await supabase.from("providers").upsert({ id: provider.user.id, specialty: "Therapy", bio: "Telehealth provider" });
    await supabase.from("availability_slots").upsert([
      { provider_id: provider.user.id, weekday: 1, start_time: "09:00", end_time: "12:00" },
      { provider_id: provider.user.id, weekday: 3, start_time: "13:00", end_time: "17:00" },
    ]);
  }

  await supabase.from("appointment_types").upsert([
    { id: "00000000-0000-0000-0000-000000000001", name: "Medication Management", duration_minutes: 30, price_cents: 15000 },
    { id: "00000000-0000-0000-0000-000000000002", name: "Therapy Session", duration_minutes: 50, price_cents: 20000 },
  ]);

  console.log("Seed completed");
}

main();

import { NextResponse } from "next/server";
import { getServerClient } from "@/lib/supabaseClient";
import { AppointmentCreateSchema } from "@/schemas/appointment";
import { sendAppointmentEmail } from "@/server/notifications/email";

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = AppointmentCreateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });

  const supabase = getServerClient();
  const { data: appt, error } = await supabase
    .from("appointments")
    .insert({
      user_id: parsed.data.userId,
      provider_id: parsed.data.providerId,
      appointment_type_id: parsed.data.appointmentTypeId,
      starts_at: parsed.data.startsAt,
      ends_at: parsed.data.endsAt,
      status: "pending",
      created_by: parsed.data.userId,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await sendAppointmentEmail({ kind: "created", appointment: appt });
  return NextResponse.json({ appointment: appt });
}

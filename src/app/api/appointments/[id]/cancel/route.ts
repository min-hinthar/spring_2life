import { NextResponse } from "next/server";
import { getServerClient } from "@/lib/supabaseClient";
import { sendAppointmentEmail } from "@/server/notifications/email";

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const { reason } = await req.json();
  const supabase = getServerClient();
  const { data: appt, error } = await supabase
    .from("appointments")
    .update({ status: "cancelled", cancelled_reason: reason ?? "" })
    .eq("id", params.id)
    .select()
    .single();

  if (error || !appt) return NextResponse.json({ error: error?.message ?? "Not found" }, { status: 404 });

  await sendAppointmentEmail({ kind: "cancelled", appointment: appt });
  return NextResponse.json({ appointment: appt });
}

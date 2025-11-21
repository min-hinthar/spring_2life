import { Resend } from "resend";

const resend = new Resend(process.env.EMAIL_PROVIDER_API_KEY ?? "");
const FROM = process.env.NOTIFY_FROM_EMAIL ?? "notifications@example.com";
const APP_URL = process.env.APP_URL ?? "http://localhost:3000";

type AppointmentPayload = { kind: "created" | "confirmed" | "cancelled"; appointment: any };

export async function sendAppointmentEmail({ kind, appointment }: AppointmentPayload) {
  if (!process.env.EMAIL_PROVIDER_API_KEY) {
    console.warn("EMAIL_PROVIDER_API_KEY missing; skipping email send");
    return;
  }

  const subjectMap = {
    created: "Your appointment request has been received",
    confirmed: "Your appointment is confirmed",
    cancelled: "Your appointment has been cancelled",
  } as const;

  const url = `${APP_URL}/(user)/appointments/${appointment.id}`;

  await resend.emails.send({
    from: FROM,
    to: [appointment.user_email, appointment.provider_email].filter(Boolean),
    subject: subjectMap[kind],
    html: `
      <h1>Spring2Life</h1>
      <p>Status: <strong>${appointment.status}</strong></p>
      <p>${new Date(appointment.starts_at).toLocaleString()}</p>
      <p><a href="${url}">Manage appointment</a></p>
    `,
    text: `Status: ${appointment.status}\nStart: ${new Date(appointment.starts_at).toLocaleString()}\nManage: ${url}`,
  });
}

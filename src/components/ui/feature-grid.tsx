const features = [
  {
    title: "Role-based dashboards",
    body: "Patients, providers, and admins each get focused workflows with least-privilege access.",
  },
  {
    title: "Availability-first booking",
    body: "Day and week views, timezone awareness, and real-time conflicts to keep calendars clean.",
  },
  {
    title: "Secure by design",
    body: "Supabase Auth, RLS, and audit logs help you meet compliance-friendly expectations.",
  },
  {
    title: "Notification pipeline",
    body: "Resend-backed email confirmations, reminders, and cancellation updates for all parties.",
  },
  {
    title: "Extensible schema",
    body: "Add appointment types, channels, and analytics without rewriting flows.",
  },
  {
    title: "Responsive UI",
    body: "Mobile-friendly cards and bottom sheets keep booking comfortable on any device.",
  },
];

export function FeatureGrid() {
  return (
    <section className="space-y-4">
      <div>
        <p className="text-sm uppercase tracking-wide text-slate-500">Why Spring2Life</p>
        <h2 className="text-2xl font-semibold text-midnight">Built for modern mental health teams</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <h3 className="text-lg font-semibold text-midnight">{feature.title}</h3>
            <p className="text-sm text-slate-600">{feature.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

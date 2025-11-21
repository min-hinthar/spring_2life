import { AppointmentList } from "@/components/ui/appointment-list";

const providerAppointments = [
  {
    id: "p1",
    provider: "You",
    startsAt: "2024-08-12T10:00:00Z",
    status: "pending" as const,
    type: "Initial consultation",
  },
];

export default function ProviderDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-wide text-slate-500">Provider</p>
        <h1 className="text-2xl font-semibold text-midnight">Your schedule at a glance</h1>
        <p className="text-sm text-slate-600">Confirm, reschedule, or cancel upcoming telehealth visits.</p>
      </div>
      <AppointmentList appointments={providerAppointments} />
    </div>
  );
}

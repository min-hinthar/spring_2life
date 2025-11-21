import { AppointmentList } from "@/components/ui/appointment-list";

const mockAppointments = [
  {
    id: "a1",
    provider: "Dr. Ana Patel",
    startsAt: "2024-08-12T10:00:00Z",
    status: "confirmed" as const,
    type: "Medication Management",
  },
  {
    id: "a2",
    provider: "Jordan Kim, LMFT",
    startsAt: "2024-08-15T14:00:00Z",
    status: "pending" as const,
    type: "Therapy",
  },
];

export default function UserDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-wide text-slate-500">User</p>
        <h1 className="text-2xl font-semibold text-midnight">Upcoming appointments</h1>
        <p className="text-sm text-slate-600">Manage telehealth bookings, reschedule, or cancel securely.</p>
      </div>
      <AppointmentList appointments={mockAppointments} />
    </div>
  );
}

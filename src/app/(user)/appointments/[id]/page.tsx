import { StatusBadge } from "@/components/ui/status-badge";
import { format } from "date-fns";

const appointment = {
  id: "a1",
  provider: "Dr. Ana Patel",
  startsAt: "2024-08-12T10:00:00Z",
  status: "pending" as const,
  type: "Medication Management",
  notes: "Discuss new symptoms",
};

export default function AppointmentDetailPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-wide text-slate-500">Appointment</p>
        <h1 className="text-2xl font-semibold text-midnight">{appointment.type}</h1>
        <p className="text-sm text-slate-600">with {appointment.provider}</p>
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-600">Scheduled for</p>
            <p className="text-lg font-semibold text-midnight">{format(new Date(appointment.startsAt), "PPpp")}</p>
          </div>
          <StatusBadge status={appointment.status} />
        </div>
        <p className="mt-4 text-sm text-slate-600">Notes: {appointment.notes}</p>
        <div className="mt-6 flex gap-3 text-sm">
          <button className="rounded-full bg-midnight px-4 py-2 text-white">Join telehealth</button>
          <button className="rounded-full border border-slate-200 px-4 py-2">Reschedule</button>
          <button className="rounded-full border border-slate-200 px-4 py-2">Cancel</button>
        </div>
      </div>
    </div>
  );
}

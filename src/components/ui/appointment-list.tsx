import { StatusBadge } from "@/components/ui/status-badge";
import { format } from "date-fns";

type Appointment = {
  id: string;
  provider: string;
  startsAt: string;
  status: "pending" | "confirmed" | "cancelled";
  type: string;
};

export function AppointmentList({ appointments }: { appointments: Appointment[] }) {
  if (!appointments.length) {
    return <p className="text-sm text-slate-600">No appointments yet. Book your first telehealth visit.</p>;
  }

  return (
    <div className="space-y-3">
      {appointments.map((appointment) => (
        <article key={appointment.id} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-lg font-semibold text-midnight">{appointment.type}</h3>
              <p className="text-sm text-slate-600">{appointment.provider}</p>
              <p className="text-sm text-slate-600">{format(new Date(appointment.startsAt), "PPpp")}</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={appointment.status} />
              <div className="flex gap-2 text-sm">
                <a className="rounded-full border border-slate-200 px-3 py-1" href={`/(user)/appointments/${appointment.id}`}>
                  Details
                </a>
                <button className="rounded-full bg-midnight px-3 py-1 text-white">Join call</button>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

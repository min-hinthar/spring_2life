import { StatusBadge } from "@/components/ui/status-badge";
import { format } from "date-fns";

const appointments = [
  { id: "a1", user: "Test User", provider: "Dr. Ana Patel", status: "pending" as const, startsAt: "2024-08-12T10:00:00Z" },
  { id: "a2", user: "Provider Test", provider: "Jordan Kim", status: "confirmed" as const, startsAt: "2024-08-15T14:00:00Z" },
];

export default function AdminAppointmentsPage() {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm uppercase tracking-wide text-slate-500">Admin</p>
        <h1 className="text-2xl font-semibold text-midnight">Appointments</h1>
        <p className="text-sm text-slate-600">Confirm, reschedule, or cancel on behalf of providers and users.</p>
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-600">
            <tr>
              <th className="px-4 py-3">Starts</th>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Provider</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appt) => (
              <tr key={appt.id} className="border-t border-slate-100">
                <td className="px-4 py-3">{format(new Date(appt.startsAt), "PPpp")}</td>
                <td className="px-4 py-3">{appt.user}</td>
                <td className="px-4 py-3">{appt.provider}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={appt.status} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button className="rounded-full border border-slate-200 px-3 py-1">Confirm</button>
                    <button className="rounded-full border border-slate-200 px-3 py-1">Reschedule</button>
                    <button className="rounded-full border border-slate-200 px-3 py-1">Cancel</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

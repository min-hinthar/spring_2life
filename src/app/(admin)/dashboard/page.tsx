import { AdminSummary } from "@/components/ui/admin-summary";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-wide text-slate-500">Admin</p>
        <h1 className="text-2xl font-semibold text-midnight">Operational overview</h1>
        <p className="text-sm text-slate-600">Monitor schedules, users, and appointment health at a glance.</p>
      </div>
      <AdminSummary />
    </div>
  );
}

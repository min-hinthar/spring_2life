import clsx from "clsx";

export function StatusBadge({ status }: { status: "pending" | "confirmed" | "cancelled" }) {
  const styles = {
    pending: "bg-amber-50 text-amber-800 ring-amber-100",
    confirmed: "bg-emerald-50 text-emerald-800 ring-emerald-100",
    cancelled: "bg-rose-50 text-rose-800 ring-rose-100",
  }[status];

  return <span className={clsx("inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1", styles)}>{status}</span>;
}

export function CalendarBadge({ label }: { label: string }) {
  return <span className="inline-flex items-center rounded-full bg-sky/10 px-3 py-1 text-xs font-semibold text-sky">{label}</span>;
}

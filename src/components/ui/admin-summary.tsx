const cards = [
  { label: "Pending approvals", value: 4, hint: "Appointments awaiting confirmation" },
  { label: "Telehealth only", value: 100, hint: "% of visits delivered virtually" },
  { label: "Providers", value: 8, hint: "Active clinicians" },
  { label: "Users", value: 120, hint: "Registered patients" },
];

export function AdminSummary() {
  return (
    <div className="grid gap-3 md:grid-cols-4">
      {cards.map((card) => (
        <article key={card.label} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
          <p className="text-xs uppercase tracking-wide text-slate-500">{card.label}</p>
          <p className="text-2xl font-semibold text-midnight">{card.value}</p>
          <p className="text-sm text-slate-600">{card.hint}</p>
        </article>
      ))}
    </div>
  );
}

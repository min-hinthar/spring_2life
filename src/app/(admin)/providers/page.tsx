const providers = [
  { id: "p1", name: "Dr. Ana Patel", specialty: "Psychiatry", active: true },
  { id: "p2", name: "Jordan Kim", specialty: "Therapy", active: true },
];

export default function AdminProvidersPage() {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm uppercase tracking-wide text-slate-500">Admin</p>
        <h1 className="text-2xl font-semibold text-midnight">Providers</h1>
        <p className="text-sm text-slate-600">Manage provider status, specialities, and telehealth readiness.</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {providers.map((provider) => (
          <article key={provider.id} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-midnight">{provider.name}</h3>
                <p className="text-sm text-slate-600">{provider.specialty}</p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {provider.active ? "Active" : "Inactive"}
              </span>
            </div>
            <div className="mt-4 flex gap-2 text-sm">
              <button className="rounded-full border border-slate-200 px-3 py-1">View schedule</button>
              <button className="rounded-full bg-midnight px-3 py-1 text-white">Override</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

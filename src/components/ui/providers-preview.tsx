import { CalendarBadge } from "@/components/ui/status-badge";

const providers = [
  {
    id: "1",
    name: "Dr. Ana Patel",
    specialty: "Psychiatry",
    next: "Tomorrow, 10:00 AM",
    telehealth: true,
  },
  {
    id: "2",
    name: "Jordan Kim, LMFT",
    specialty: "Therapy",
    next: "Thu, 2:00 PM",
    telehealth: true,
  },
  {
    id: "3",
    name: "Alexis Chen, PhD",
    specialty: "Trauma & CBT",
    next: "Fri, 11:30 AM",
    telehealth: true,
  },
];

export function ProvidersPreview() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-wide text-slate-500">Providers</p>
          <h2 className="text-2xl font-semibold text-midnight">Trusted clinicians ready for telehealth</h2>
        </div>
        <a className="text-sm text-sky" href="/providers/1">
          Browse providers
        </a>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {providers.map((provider) => (
          <article key={provider.id} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-midnight">{provider.name}</h3>
                <p className="text-sm text-slate-500">{provider.specialty}</p>
              </div>
              <CalendarBadge label="Telehealth" />
            </div>
            <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
              <span>Next availability</span>
              <span className="font-medium text-midnight">{provider.next}</span>
            </div>
            <div className="mt-4 flex gap-2 text-sm">
              <a className="rounded-full bg-sky px-3 py-1 text-white" href={`/providers/${provider.id}`}>
                View details
              </a>
              <a className="rounded-full border border-slate-200 px-3 py-1 text-slate-700" href={`/providers/${provider.id}`}>
                Book now
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

import { AvailabilityBoard } from "@/components/calendar/availability-board";
import { AppointmentList } from "@/components/ui/appointment-list";

const sampleProvider = {
  name: "Dr. Ana Patel",
  specialty: "Psychiatry",
  bio: "Board-certified psychiatrist focused on telehealth medication management and collaborative care.",
};

const sampleAvailability = [
  { weekday: 1, start: "09:00", end: "12:00" },
  { weekday: 2, start: "14:00", end: "17:00" },
];

const sampleAppointments = [
  { id: "a3", provider: sampleProvider.name, startsAt: "2024-08-19T17:00:00Z", status: "pending" as const, type: "Consult" },
];

export default function ProviderPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <p className="text-sm uppercase tracking-wide text-sky">Telehealth provider</p>
        <h1 className="text-3xl font-semibold text-midnight">{sampleProvider.name}</h1>
        <p className="text-sm text-slate-600">{sampleProvider.specialty}</p>
        <p className="mt-4 text-sm text-slate-600">{sampleProvider.bio}</p>
        <div className="mt-4 flex gap-3 text-sm">
          <a className="rounded-full bg-midnight px-4 py-2 text-white" href="/(auth)/sign-up">
            Book appointment
          </a>
          <a className="rounded-full border border-slate-200 px-4 py-2" href="/(user)/dashboard">
            View availability
          </a>
        </div>
      </div>
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-midnight">Availability</h2>
        <AvailabilityBoard slots={sampleAvailability} />
      </section>
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-midnight">Recent appointments</h2>
        <AppointmentList appointments={sampleAppointments} />
      </section>
    </div>
  );
}

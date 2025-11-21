import { AvailabilityBoard } from "@/components/calendar/availability-board";

const sampleAvailability = [
  { weekday: 1, start: "09:00", end: "13:00" },
  { weekday: 3, start: "12:00", end: "17:00" },
  { weekday: 4, start: "09:00", end: "12:00" },
];

export default function ProviderSchedulePage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-wide text-slate-500">Availability</p>
        <h1 className="text-2xl font-semibold text-midnight">Set your telehealth hours</h1>
        <p className="text-sm text-slate-600">Recurring weekly schedule with time zone awareness.</p>
      </div>
      <AvailabilityBoard slots={sampleAvailability} />
    </div>
  );
}

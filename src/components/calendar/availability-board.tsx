const weekdayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type Slot = { weekday: number; start: string; end: string };

export function AvailabilityBoard({ slots }: { slots: Slot[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
      {slots.map((slot, index) => (
        <div key={`${slot.weekday}-${index}`} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm font-semibold text-midnight">{weekdayNames[slot.weekday]}</p>
          <p className="text-sm text-slate-600">
            {slot.start} – {slot.end}
          </p>
          <p className="text-xs text-slate-500">Telehealth only</p>
        </div>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="rounded-3xl bg-gradient-to-br from-white via-sky/5 to-blush/10 px-8 py-12 shadow-sm ring-1 ring-slate-200">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-wide text-sky">Telehealth-first</p>
          <h1 className="text-3xl font-semibold leading-tight text-midnight md:text-4xl">
            Spring2Life: secure mental health appointments that fit your schedule.
          </h1>
          <p className="max-w-2xl text-base text-slate-600">
            Sign up, complete your profile, and book with licensed therapists and psychiatrists. Providers and admins
            manage availability, confirmations, and rescheduling in one streamlined workspace.
          </p>
          <div className="flex flex-wrap gap-3">
            <a className="rounded-full bg-midnight px-4 py-2 text-white shadow hover:bg-midnight/90" href="/(auth)/sign-up">
              Get started
            </a>
            <a className="rounded-full border border-slate-200 px-4 py-2 text-slate-700 hover:bg-white" href="/(user)/dashboard">
              View dashboard
            </a>
          </div>
        </div>
        <div className="grid w-full max-w-sm grid-cols-2 gap-3 text-sm text-slate-600">
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <p className="text-xs uppercase text-slate-400">Patients</p>
            <p className="text-lg font-semibold text-midnight">Book telehealth</p>
            <p className="text-sm text-slate-500">Browse providers, select times, manage history.</p>
          </div>
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <p className="text-xs uppercase text-slate-400">Providers</p>
            <p className="text-lg font-semibold text-midnight">Control availability</p>
            <p className="text-sm text-slate-500">Confirm, reschedule, cancel with audit logs.</p>
          </div>
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <p className="text-xs uppercase text-slate-400">Admins</p>
            <p className="text-lg font-semibold text-midnight">Override actions</p>
            <p className="text-sm text-slate-500">Reporting, user management, secure policies.</p>
          </div>
          <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
            <p className="text-xs uppercase text-slate-400">Notifications</p>
            <p className="text-lg font-semibold text-midnight">Email updates</p>
            <p className="text-sm text-slate-500">Automated reminders and status changes.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

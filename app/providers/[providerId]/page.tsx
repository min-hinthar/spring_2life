import Link from 'next/link';
import { notFound } from 'next/navigation';
import { bookAppointment } from '@/lib/actions';
import { fetchProviderById, fetchProviders } from '@/lib/queries';

type ProviderPageProps = {
  params: { providerId: string };
};

export async function generateStaticParams() {
  const providers = await fetchProviders();
  return providers.map((provider) => ({ providerId: provider.slug || provider.id }));
}

export default async function ProviderProfile({ params }: ProviderPageProps) {
  const provider = await fetchProviderById(params.providerId);

  if (!provider) {
    notFound();
  }

  return (
    <div className="page-stack">
      <section className="card">
        <div className="breadcrumb">
          <Link href="/providers">Providers</Link>
          <span>/</span>
          <span>{provider.name}</span>
        </div>
        <div className="section-header">
          <div>
            <div className="pill soft">{provider.role}</div>
            <h1 className="section-title" style={{ marginTop: '0.35rem' }}>{provider.name}</h1>
            <p className="muted">{provider.specialty}</p>
            <p className="muted" style={{ marginTop: '0.5rem' }}>{provider.focus}</p>
            <div className="pill soft" style={{ marginTop: '0.75rem' }}>
              {provider.accepts_new_clients ? 'Accepting new clients' : 'Waitlist'} · {provider.virtual ? 'Virtual' : 'In person only'}
            </div>
          </div>
          <Link href="/dashboard" className="btn secondary">Return to dashboard</Link>
        </div>
      </section>

      <section className="card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Book with {provider.name.split(' ')[0]}</p>
            <h3 className="section-title">Request a session</h3>
            <p className="muted">Submit a request and we will confirm via email after admin review.</p>
          </div>
          <div className="pill soft">Slug: {params.providerId}</div>
        </div>
        <form action={bookAppointment} className="grid" style={{ gap: '0.75rem' }}>
          <input type="hidden" name="provider_id" value={provider.id} />
          <div className="responsive-row">
            <div>
              <label htmlFor="type">Appointment type</label>
              <select id="type" name="type" defaultValue="Therapy">
                <option value="Therapy">Therapy</option>
                <option value="Psychiatry">Psychiatry</option>
                <option value="Medication review">Medication review</option>
                <option value="Crisis check-in">Crisis check-in</option>
              </select>
            </div>
            <div>
              <label htmlFor="preferred_mode">Preferred mode</label>
              <select id="preferred_mode" name="preferred_mode" defaultValue={provider.virtual ? 'Video' : 'In-person'}>
                <option value="Video">Video</option>
                <option value="In-person">In-person</option>
                <option value="Phone">Phone</option>
              </select>
            </div>
          </div>
          <div className="responsive-row">
            <div>
              <label htmlFor="requested_time">Requested start time</label>
              <input id="requested_time" name="requested_time" type="datetime-local" />
            </div>
            <div>
              <label htmlFor="notes">Goals or topics</label>
              <textarea id="notes" name="notes" rows={3} placeholder="Sleep, mood, relationships, medication questions" />
            </div>
          </div>
          <button className="btn" type="submit">Send request</button>
        </form>
      </section>
    </div>
  );
}

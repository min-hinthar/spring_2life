import Link from 'next/link';
import { fetchProviders } from '@/lib/queries';

export const metadata = {
  title: 'Providers | 2Life',
  description: 'Browse therapists and psychiatrists before booking.',
};

export default async function ProvidersPage() {
  const providers = await fetchProviders();

  return (
    <div className="page-stack">
      <section className="card">
        <div className="badge">Provider directory</div>
        <div className="section-header">
          <div>
            <h1>Find your match</h1>
            <p className="muted">Browse therapists and psychiatrists, then request time directly from their profile slug.</p>
          </div>
          <Link href="/dashboard" className="btn secondary">Back to dashboard</Link>
        </div>
        <div className="grid three-up">
          {providers.map((provider) => (
            <Link key={provider.id} className="card hoverable" href={`/providers/${provider.slug || provider.id}`}>
              <div className="pill soft">{provider.role}</div>
              <h3 className="section-title" style={{ marginTop: '0.25rem' }}>{provider.name}</h3>
              <p className="muted">{provider.specialty}</p>
              <p className="muted" style={{ marginTop: '0.5rem' }}>{provider.focus}</p>
              <div className="badge" style={{ marginTop: '0.75rem' }}>
                {provider.accepts_new_clients ? 'Accepting new clients' : 'Waitlist'} · {provider.virtual ? 'Virtual' : 'In person'}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

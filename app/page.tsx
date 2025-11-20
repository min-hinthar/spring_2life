import AuthForm from './components/AuthForm';

export default function LandingPage() {
  return (
    <div className="container">
      <header className="flex" style={{ justifyContent: 'space-between', gap: '1rem' }}>
        <div className="flex" style={{ gap: '0.5rem' }}>
          <div className="badge">2Life</div>
          <strong>Guided mental health care</strong>
        </div>
        <a href="/dashboard" className="btn secondary">Open Dashboard</a>
      </header>
      <section className="hero">
        <div>
          <div className="badge">Calming & mobile-ready</div>
          <h1 style={{ fontSize: '2.4rem', marginBottom: '0.5rem', marginTop: '0.3rem' }}>
            Book therapy and psychiatry with warmth and ease.
          </h1>
          <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>
            A gentle experience where you can share your story, choose how to communicate, and schedule multiple sessions on your
            timeline. We pair a calming visual system with secure Supabase authentication and storage.
          </p>
          <div className="responsive-row" style={{ marginTop: '1.5rem' }}>
            <div className="card">
              <h3 className="section-title">Patients</h3>
              <p style={{ color: 'var(--muted)' }}>Create a profile with emergency contacts, upload documents, and book sessions in moments.</p>
            </div>
            <div className="card">
              <h3 className="section-title">Care team</h3>
              <p style={{ color: 'var(--muted)' }}>Admin portal keeps every request organized with confirmation, rescheduling, and cancellations.</p>
            </div>
          </div>
        </div>
        <AuthForm />
      </section>
    </div>
  );
}

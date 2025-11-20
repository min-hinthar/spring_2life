import Link from 'next/link';
import AuthForm from './components/AuthForm';

export default function LandingPage() {
  return (
    <div className="page-grid">
      <section className="hero card">
        <div className="badge">Mental health, redesigned</div>
        <h1>Calming, mobile-first care coordination</h1>
        <p className="muted">
          A compassionate Supabase-powered platform for therapy and psychiatry. Sign in, craft your story, match with the right
          provider, and keep every appointment, upload, and notification in one secure place.
        </p>
        <div className="feature-grid">
          <div className="pill soft">Secure Supabase auth & storage</div>
          <div className="pill soft">Multi-session booking</div>
          <div className="pill soft">Responsive UI built for motion</div>
        </div>
        <div className="cta-row">
          <Link href="/dashboard" className="btn">Patient workspace</Link>
          <Link href="/providers" className="btn secondary">Browse providers</Link>
        </div>
        <div className="trust-grid">
          <div>
            <p className="eyebrow">For patients</p>
            <p className="muted">Share your story, communication preferences, and emergency contacts so every visit feels personal.</p>
          </div>
          <div>
            <p className="eyebrow">For admins</p>
            <p className="muted">Coordinate confirmations, reschedules, and cancellations with audit-friendly server actions.</p>
          </div>
        </div>
      </section>
      <section className="card form-panel">
        <AuthForm />
      </section>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabaseClient } from '@/lib/supabaseClient';

export default function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('demo@patient.com');
  const [password, setPassword] = useState('Password123!');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabaseClient) return setMessage('Supabase is not configured yet.');
    setLoading(true);
    setMessage(null);

    const authFn =
      mode === 'signin'
        ? supabaseClient.auth.signInWithPassword({ email, password })
        : supabaseClient.auth.signUp({ email, password });

    const { error } = await authFn;
    if (error) {
      setMessage(error.message);
    } else {
      setMessage(mode === 'signin' ? 'Welcome back! Redirecting...' : 'Check your inbox to verify your account.');
      router.push('/dashboard');
    }
    setLoading(false);
  };

  return (
    <div className="card glow">
      <div style={{ position: 'relative', zIndex: 2 }}>
        <div className="badge" style={{ marginBottom: '0.75rem' }}>Secure Access</div>
        <h2 className="section-title">Sign in to 2Life</h2>
        <p style={{ color: 'var(--muted)', marginBottom: '1.2rem' }}>
          One compassionate hub for mental health care. Use the demo credentials or your own email to get started.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
          <button type="button" className={`btn ${mode === 'signin' ? '' : 'secondary'}`} onClick={() => setMode('signin')}>
            Sign In
          </button>
          <button type="button" className={`btn ${mode === 'signup' ? '' : 'secondary'}`} onClick={() => setMode('signup')}>
            Create Account
          </button>
        </div>
        <form onSubmit={handleSubmit} className="grid" style={{ gap: '0.85rem' }}>
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <button className="btn" type="submit" disabled={loading}>
            {loading ? 'Please wait…' : mode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>
          {message && <div className="badge" style={{ background: 'rgba(138,166,129,0.15)', color: 'var(--sage-dark)' }}>{message}</div>}
        </form>
      </div>
    </div>
  );
}

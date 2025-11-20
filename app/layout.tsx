import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: '2Life Mental Health',
  description: 'Guided, secure mental health scheduling built with Supabase.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="background-gradient" />
        <div className="app-shell">
          <header className="site-header">
            <Link href="/" className="brand">
              <span className="badge">2Life</span>
              <span className="brand-title">Spring to life, safely</span>
            </Link>
            <nav className="nav">
              <Link href="/providers">Providers</Link>
              <Link href="/dashboard">Patient</Link>
              <Link href="/admin" className="pill">Admin</Link>
            </nav>
          </header>
          <main>{children}</main>
          <footer className="site-footer">
            <p>Built with privacy-first Supabase auth and a calming design system.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}

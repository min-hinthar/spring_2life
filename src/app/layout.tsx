import "@/styles/globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";
import { Inter } from "next/font/google";
import { Providers } from "@/components/providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Spring2Life | Telehealth appointments",
  description: "Modern, secure, responsive mental health appointment management",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="bg-fog">
      <body className={`${inter.className} min-h-screen bg-fog text-slate-900`}>
        <Providers>
          <div className="min-h-screen">
            <header className="border-b border-slate-200 bg-white/70 backdrop-blur">
              <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-10 w-10 rounded-full bg-sky/10" />
                  <div>
                    <p className="text-sm font-semibold text-sky">Spring2Life</p>
                    <p className="text-xs text-slate-500">Telehealth that respects your time</p>
                  </div>
                </div>
                <nav className="flex items-center gap-4 text-sm text-slate-600">
                  <a href="/">Home</a>
                  <a href="/(user)/dashboard">My dashboard</a>
                  <a href="/(provider)/dashboard">Provider</a>
                  <a href="/(admin)/dashboard">Admin</a>
                  <a
                    className="rounded-full bg-sky px-3 py-1 text-white shadow hover:bg-sky/90"
                    href="/(auth)/sign-in"
                  >
                    Sign in
                  </a>
                </nav>
              </div>
            </header>
            <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
            <footer className="border-t border-slate-200 bg-white/70 py-4 text-center text-xs text-slate-500">
              © {new Date().getFullYear()} Spring2Life — built for accessible mental health support.
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}

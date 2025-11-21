# Spring2Life

Spring2Life is a modern, secure telehealth scheduler built with Next.js, Supabase, and Tailwind CSS. Patients can register, browse providers, and book telehealth-only appointments while providers and admins manage availability, confirmations, and overrides with audit-friendly workflows.

## Features
- **Authentication & profiles**: Supabase Auth with profile roles (user, provider, admin) and least-privilege dashboards.
- **Booking**: Availability-first booking UI, appointment detail views, and status badges for pending/confirmed/cancelled.
- **Role dashboards**: Dedicated experiences for patients, providers, and administrators with responsive cards and tables.
- **Notifications**: Resend-backed transactional emails for creation, confirmation, and cancellation events.
- **Database schema**: Normalized Supabase/Postgres schema with RLS-ready tables for profiles, providers, appointments, and audit logs.
- **Developer tooling**: TypeScript, ESLint, Prettier, Vitest, and Tailwind with utility-first design tokens.

## Getting started
1. Install dependencies (requires Node 18+):
   ```bash
   npm install
   ```
2. Copy environment variables and populate with your Supabase project keys:
   ```bash
   cp .env.example .env.development
   ```
   Required variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-side only)
   - `EMAIL_PROVIDER_API_KEY` (Resend/SendGrid)
   - `APP_URL`
   - `NOTIFY_FROM_EMAIL`
3. Start the dev server:
   ```bash
   npm run dev
   ```

## Database
Apply the SQL migration in `supabase/migrations/001_schema.sql` to create the core tables and RLS policies. Seed data in `supabase/seed/seed.sql` and `supabase/seed/seed.ts` creates example users (user/provider/admin), appointment types, and availability.

## API routes
- `POST /api/appointments` — create a pending appointment and send notifications.
- `POST /api/appointments/:id/confirm` — confirm an appointment.
- `POST /api/appointments/:id/cancel` — cancel and send email updates.

## Testing & linting
- `npm run lint`
- `npm run test`
- `npm run format`

## Security notes
- Never commit real secrets; use environment variables.
- RLS policies default to least privilege for users, providers, and admins.
- Audit logging is modeled via `audit_logs` to record lifecycle actions.

## Roadmap
- Hook UI to live Supabase queries with TanStack Query.
- Add Supabase Edge Functions for reminder emails.
- Expand accessibility checks with automated Axe scans.

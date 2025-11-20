# 2Life Mental Health Platform

A calming, mobile-responsive Next.js experience for mental health scheduling. Patients can onboard with personal stories, upload files securely to Supabase storage, and request multiple appointment types. Admins confirm, reschedule, and cancel from a dedicated portal with email-ready notifications.

## Features
- Supabase authentication with sign-in/sign-up landing page.
- Patient dashboard for profile creation (stories, emergency contacts, communication preferences).
- Provider directory and smart booking for therapy, psychiatry, and medication reviews.
- Appointment lifecycle management with status tracking and rescheduling.
- Admin portal to coordinate all requests.
- Secure Supabase storage uploads for patient documents.
- Calming UI theme (sage greens, warm whites, gentle blues) with mobile-first layout.

## Getting started
1. Install dependencies
   ```bash
   npm install
   ```
2. Copy environment variables and fill with your Supabase keys
   ```bash
   cp .env.local.example .env.local
   ```
3. Apply the database schema to Supabase
   ```bash
   supabase db push --file supabase/schema.sql
   ```
4. Run the development server
   ```bash
   npm run dev
   ```

## Architecture
- **Next.js 14 App Router** with server actions for profile, booking, status updates, and secure file upload.
- **Supabase** for auth, Postgres tables, and storage bucket `patient-files`.
- **Reusable UI blocks** in `app/components` and shared logic in `lib/` for Supabase clients, queries, and types.
- **Responsive styling** defined in `app/globals.css` with a soft healthcare palette and accessible spacing.

## Key routes
- `/` – landing page with Supabase sign-in/sign-up.
- `/dashboard` – patient experience for profiles, bookings, uploads, and viewing requests.
- `/admin` – administrator workspace to confirm, cancel, or reschedule appointments.

## Testing & linting
- Lint the project with `npm run lint`.

## Demo credentials
The provided SQL seeds the following users for quick exploration:
- Patient: `demo@patient.com` / `Password123!`
- Admin: `admin@2life.app` / `Password123!`

## Environment variables
See `.env.local.example` for all required keys, including Supabase URL, anon key, service role key, and storage bucket name.

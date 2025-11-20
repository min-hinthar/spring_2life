import Link from 'next/link';
import { redirect } from 'next/navigation';
import { bookAppointment, cancelAppointment, uploadDocument, upsertProfile } from '@/lib/actions';
import { fetchAppointmentsForUser, fetchProfileForUser, fetchProviders } from '@/lib/queries';
import { requireUser } from '@/lib/auth';
import { Appointment } from '@/lib/types';

export default async function DashboardPage() {
  const { user } = await requireUser();
  const [providers, appointments, profile] = await Promise.all([
    fetchProviders(),
    fetchAppointmentsForUser(user.id),
    fetchProfileForUser(user.id),
  ]);

  if (!user.email) {
    redirect('/');
  }

  const hasProfile = Boolean(profile);

  return (
    <div className="page-stack">
      <section className="card">
        <div className="badge">Patient workspace</div>
        <div className="section-header">
          <div>
            <h1>Welcome, {profile?.full_name || 'there'}!</h1>
            <p className="muted">Craft your story, upload documents, and keep appointments flowing.</p>
          </div>
          <div className="pill soft">Signed in as {user.email}</div>
        </div>
        <div className="status-grid">
          <div className="status-card">
            <p className="eyebrow">Profile completion</p>
            <strong>{hasProfile ? 'Ready to book' : 'Profile needed'}</strong>
            <p className="muted">{hasProfile ? 'Your preferences help providers personalize care.' : 'Add your details to unlock booking.'}</p>
          </div>
          <div className="status-card">
            <p className="eyebrow">Appointments</p>
            <strong>{appointments.length}</strong>
            <p className="muted">Tracking requested, confirmed, and cancelled sessions.</p>
          </div>
          <div className="status-card">
            <p className="eyebrow">Explore</p>
            <strong>Provider directory</strong>
            <p className="muted">Browse clinicians before you request a time.</p>
            <Link href="/providers" className="btn secondary" style={{ marginTop: '0.5rem' }}>
              Browse providers
            </Link>
          </div>
        </div>
      </section>

      <section className="grid two-up">
        <div className="card">
          <div className="section-header">
            <div>
              <p className="eyebrow">Profile</p>
              <h3 className="section-title">Your patient story</h3>
            </div>
            {!hasProfile && <div className="pill soft warning">Finish this first</div>}
          </div>
          <form action={upsertProfile} className="grid" style={{ gap: '0.75rem' }}>
            <div className="responsive-row">
              <div>
                <label htmlFor="full_name">Full name</label>
                <input id="full_name" name="full_name" placeholder="Alex Doe" defaultValue={profile?.full_name} required />
              </div>
              <div>
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" defaultValue={user.email} required readOnly />
              </div>
            </div>
            <div className="responsive-row">
              <div>
                <label htmlFor="phone">Phone</label>
                <input id="phone" name="phone" placeholder="(555) 123-4567" defaultValue={profile?.phone || ''} />
              </div>
              <div>
                <label htmlFor="communication_preferences">Communication preference</label>
                <select id="communication_preferences" name="communication_preferences" defaultValue={profile?.communication_preferences || 'Video'}>
                  <option>Video</option>
                  <option>In-person</option>
                  <option>Phone</option>
                  <option>Secure messaging</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="personal_story">Personal story</label>
              <textarea
                id="personal_story"
                name="personal_story"
                rows={3}
                defaultValue={profile?.personal_story || ''}
                placeholder="Share a few lines about your goals and supports"
              />
            </div>
            <div>
              <label htmlFor="emergency_contact">Emergency contact</label>
              <input
                id="emergency_contact"
                name="emergency_contact"
                placeholder="Jamie Doe • (555) 888-9999"
                defaultValue={profile?.emergency_contact || ''}
              />
            </div>
            <button className="btn" type="submit">Save profile</button>
          </form>
        </div>

        <div className="card">
          <div className="section-header">
            <div>
              <p className="eyebrow">Documents</p>
              <h3 className="section-title">Secure upload</h3>
            </div>
            <div className="pill soft">Supabase storage</div>
          </div>
          <form action={uploadDocument} className="grid" style={{ gap: '0.75rem' }}>
            <div>
              <label htmlFor="patient_email">Email</label>
              <input id="patient_email" name="patient_email" type="email" defaultValue={user.email} required />
            </div>
            <div>
              <label htmlFor="document">Clinical summaries, labs, or referrals</label>
              <input id="document" name="document" type="file" accept=".pdf,.jpg,.png" required />
            </div>
            <button className="btn" type="submit">Secure upload to Supabase</button>
          </form>
        </div>
      </section>

      <section className="grid two-up">
        <div className="card">
          <div className="section-header">
            <div>
              <p className="eyebrow">Book</p>
              <h3 className="section-title">Request a session</h3>
              <p className="muted">Choose any provider and set multiple sessions. Profile required.</p>
            </div>
            {!hasProfile && <div className="pill soft warning">Complete profile to request</div>}
          </div>
          <form action={bookAppointment} className="grid" style={{ gap: '0.75rem' }}>
            <div className="responsive-row">
              <div>
                <label htmlFor="provider_id">Provider</label>
                <select id="provider_id" name="provider_id" required defaultValue={providers[0]?.id}>
                  {providers.map((provider) => (
                    <option key={provider.id} value={provider.id}>
                      {provider.name} · {provider.specialty}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="type">Appointment type</label>
                <select id="type" name="type" defaultValue="Therapy">
                  <option value="Therapy">Therapy</option>
                  <option value="Psychiatry">Psychiatry</option>
                  <option value="Medication review">Medication review</option>
                  <option value="Crisis check-in">Crisis check-in</option>
                </select>
              </div>
            </div>
            <div className="responsive-row">
              <div>
                <label htmlFor="preferred_mode">Preferred mode</label>
                <select id="preferred_mode" name="preferred_mode" defaultValue={profile?.communication_preferences || 'Video'}>
                  <option value="Video">Video</option>
                  <option value="In-person">In-person</option>
                  <option value="Phone">Phone</option>
                </select>
              </div>
              <div>
                <label htmlFor="requested_time">Requested start time</label>
                <input id="requested_time" name="requested_time" type="datetime-local" />
              </div>
            </div>
            <div>
              <label htmlFor="notes">Goals or topics</label>
              <textarea id="notes" name="notes" rows={3} placeholder="Sleep, mood, relationships, medication questions" />
            </div>
            <button className="btn" type="submit" disabled={!hasProfile}>Send request</button>
          </form>
        </div>

        <div className="card">
          <div className="section-header">
            <div>
              <p className="eyebrow">Tracking</p>
              <h3 className="section-title">Upcoming & requests</h3>
            </div>
            <div className="pill soft">Auto-refreshes after actions</div>
          </div>
          {appointments.length === 0 && <p className="muted">No appointments yet. Request your first session.</p>}
          <div className="grid" style={{ gap: '0.75rem' }}>
            {appointments.map((appt: Appointment) => (
              <div
                key={appt.id}
                className="card subtle"
                style={{ padding: '0.85rem', boxShadow: 'none', border: '1px solid rgba(96,132,179,0.16)' }}
              >
                <div className="flex" style={{ justifyContent: 'space-between' }}>
                  <div>
                    <div className={`status ${appt.status}`}>{appt.status}</div>
                    <strong>{appt.type}</strong>
                    <p className="muted" style={{ margin: '0.25rem 0' }}>{appt.provider_name || appt.provider_id}</p>
                    <small className="muted">Preferred: {appt.preferred_mode}</small>
                  </div>
                  <form action={cancelAppointment}>
                    <input type="hidden" name="appointment_id" value={appt.id} />
                    <button className="btn secondary" type="submit">Cancel</button>
                  </form>
                </div>
                {appt.scheduled_time && (
                  <p className="muted" style={{ marginTop: '0.35rem' }}>Scheduled {new Date(appt.scheduled_time).toLocaleString()}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import { bookAppointment, cancelAppointment, uploadDocument, upsertProfile } from '@/lib/actions';
import { fetchAppointments, fetchProviders } from '@/lib/queries';
import { Appointment, Provider } from '@/lib/types';

export default async function DashboardPage() {
  const providers: Provider[] = await fetchProviders();
  const appointments: Appointment[] = await fetchAppointments();

  return (
    <div className="container">
      <div className="flex" style={{ justifyContent: 'space-between' }}>
        <div>
          <div className="badge">Patient view</div>
          <h1 className="section-title" style={{ marginTop: '0.4rem' }}>Welcome back</h1>
          <p style={{ color: 'var(--muted)' }}>Keep your story, preferences, and appointments in one calming space.</p>
        </div>
        <a href="/admin" className="btn secondary">Admin Portal</a>
      </div>

      <section className="section grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
        <div className="card">
          <h3 className="section-title">Your patient story</h3>
          <form action={upsertProfile} className="grid" style={{ gap: '0.75rem' }}>
            <div className="responsive-row">
              <div>
                <label htmlFor="full_name">Full name</label>
                <input id="full_name" name="full_name" placeholder="Alex Doe" required />
              </div>
              <div>
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" placeholder="you@example.com" required />
              </div>
            </div>
            <div className="responsive-row">
              <div>
                <label htmlFor="phone">Phone</label>
                <input id="phone" name="phone" placeholder="(555) 123-4567" />
              </div>
              <div>
                <label htmlFor="communication_preferences">Communication preference</label>
                <select id="communication_preferences" name="communication_preferences" defaultValue="Video">
                  <option>Video</option>
                  <option>In-person</option>
                  <option>Phone</option>
                  <option>Secure messaging</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="personal_story">Personal story</label>
              <textarea id="personal_story" name="personal_story" rows={3} placeholder="Share a few lines about your goals and supports" />
            </div>
            <div>
              <label htmlFor="emergency_contact">Emergency contact</label>
              <input id="emergency_contact" name="emergency_contact" placeholder="Jamie Doe • (555) 888-9999" />
            </div>
            <button className="btn" type="submit">Save profile</button>
          </form>
        </div>

        <div className="card">
          <h3 className="section-title">Upload supporting documents</h3>
          <form action={uploadDocument} className="grid" style={{ gap: '0.75rem' }}>
            <div>
              <label htmlFor="patient_email">Email</label>
              <input id="patient_email" name="patient_email" type="email" placeholder="you@example.com" required />
            </div>
            <div>
              <label htmlFor="document">Clinical summaries, labs, or referrals</label>
              <input id="document" name="document" type="file" accept=".pdf,.jpg,.png" required />
            </div>
            <button className="btn" type="submit">Secure upload to Supabase</button>
          </form>
        </div>
      </section>

      <section className="section grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
        <div className="card">
          <h3 className="section-title">Request a session</h3>
          <p style={{ color: 'var(--muted)', marginTop: 0 }}>Choose any provider and set multiple sessions.</p>
          <form action={bookAppointment} className="grid" style={{ gap: '0.75rem' }}>
            <div className="responsive-row">
              <div>
                <label htmlFor="patient_id">Patient ID</label>
                <input id="patient_id" name="patient_id" placeholder="profile id or email" required />
              </div>
              <div>
                <label htmlFor="patient_email">Patient Email</label>
                <input id="patient_email" name="patient_email" type="email" placeholder="you@example.com" required />
              </div>
            </div>
            <div className="responsive-row">
              <div>
                <label htmlFor="provider_id">Provider</label>
                <select id="provider_id" name="provider_id" required>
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
                <select id="preferred_mode" name="preferred_mode" defaultValue="Video">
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
            <button className="btn" type="submit">Send request</button>
          </form>
        </div>

        <div className="card">
          <h3 className="section-title">Upcoming & requests</h3>
          <div className="grid" style={{ gap: '0.75rem' }}>
            {appointments.map((appt) => (
              <div key={appt.id} className="card" style={{ padding: '0.85rem', boxShadow: 'none', border: '1px solid rgba(96,132,179,0.16)' }}>
                <div className="flex" style={{ justifyContent: 'space-between' }}>
                  <div>
                    <div className={`status ${appt.status}`}>{appt.status}</div>
                    <strong>{appt.type}</strong>
                    <p style={{ color: 'var(--muted)', margin: '0.25rem 0' }}>{appt.provider_name || appt.provider_id}</p>
                    <small style={{ color: 'var(--muted)' }}>Preferred: {appt.preferred_mode}</small>
                  </div>
                  <form action={cancelAppointment}>
                    <input type="hidden" name="appointment_id" value={appt.id} />
                    <button className="btn secondary" type="submit">Cancel</button>
                  </form>
                </div>
                {appt.scheduled_time && (
                  <p style={{ color: 'var(--muted)', marginTop: '0.35rem' }}>Scheduled {new Date(appt.scheduled_time).toLocaleString()}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

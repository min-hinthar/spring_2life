import { fetchAppointments, fetchProviders } from '@/lib/queries';
import { updateAppointmentStatus } from '@/lib/actions';
import { Appointment, Provider } from '@/lib/types';

export default async function AdminPage() {
  const providers: Provider[] = await fetchProviders();
  const appointments: Appointment[] = await fetchAppointments();

  return (
    <div className="container">
      <div className="flex" style={{ justifyContent: 'space-between' }}>
        <div>
          <div className="badge">Admin coordination</div>
          <h1 className="section-title" style={{ marginTop: '0.4rem' }}>Manage appointments</h1>
          <p style={{ color: 'var(--muted)' }}>Confirm, reschedule, or cancel patient requests with quick actions.</p>
        </div>
        <a href="/dashboard" className="btn secondary">Back to patients</a>
      </div>

      <section className="section card">
        <h3 className="section-title">Schedule or update</h3>
        <form action={updateAppointmentStatus} className="grid" style={{ gap: '0.75rem' }}>
          <div className="responsive-row">
            <div>
              <label htmlFor="appointment_id">Appointment ID</label>
              <input id="appointment_id" name="appointment_id" placeholder="appt-1" required />
            </div>
            <div>
              <label htmlFor="status">New status</label>
              <select id="status" name="status" defaultValue="confirmed">
                <option value="confirmed">Confirm</option>
                <option value="cancelled">Cancel</option>
                <option value="requested">Requested</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
          <div className="responsive-row">
            <div>
              <label htmlFor="scheduled_time">Scheduled time</label>
              <input id="scheduled_time" name="scheduled_time" type="datetime-local" />
            </div>
            <div>
              <label htmlFor="provider_id">Assign provider</label>
              <select id="provider_id" name="provider_id" defaultValue={providers[0]?.id}>
                {providers.map((provider) => (
                  <option key={provider.id} value={provider.id}>
                    {provider.name} · {provider.role}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button className="btn" type="submit">Update appointment</button>
        </form>
      </section>

      <section className="section card">
        <div className="flex" style={{ justifyContent: 'space-between' }}>
          <h3 className="section-title">Requests & schedule</h3>
          <div className="badge">Auto-refresh on actions</div>
        </div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>Status</th>
                <th>Type</th>
                <th>Patient</th>
                <th>Provider</th>
                <th>Requested</th>
                <th>Scheduled</th>
                <th>Mode</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt) => (
                <tr key={appt.id}>
                  <td><span className={`status ${appt.status}`}>{appt.status}</span></td>
                  <td>{appt.type}</td>
                  <td>{appt.patient_email || appt.patient_id}</td>
                  <td>{appt.provider_name || appt.provider_id}</td>
                  <td>{appt.requested_time ? new Date(appt.requested_time).toLocaleString() : '-'}</td>
                  <td>{appt.scheduled_time ? new Date(appt.scheduled_time).toLocaleString() : '-'}</td>
                  <td>{appt.preferred_mode}</td>
                  <td>{appt.notes || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

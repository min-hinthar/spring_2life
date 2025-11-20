import { updateAppointmentStatus } from '@/lib/actions';
import { requireAdmin } from '@/lib/auth';
import { fetchAdminAppointments, fetchProviders } from '@/lib/queries';
import { Appointment, Provider } from '@/lib/types';

export default async function AdminPage() {
  const { user } = await requireAdmin();
  const [providers, appointments] = await Promise.all([fetchProviders(), fetchAdminAppointments()]);

  return (
    <div className="page-stack">
      <section className="card">
        <div className="badge">Admin coordination</div>
        <div className="section-header">
          <div>
            <h1 className="section-title">Manage appointments</h1>
            <p className="muted">Confirm, reschedule, or cancel patient requests with quick actions.</p>
          </div>
          <div className="pill soft">Signed in as {user.email}</div>
        </div>
      </section>

      <section className="card">
        <div className="section-header">
          <div>
            <p className="eyebrow">Actions</p>
            <h3 className="section-title">Schedule or update</h3>
            <p className="muted">Server actions are gated by admin emails from environment variables.</p>
          </div>
          <div className="pill soft">{providers.length} providers</div>
        </div>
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
                {providers.map((provider: Provider) => (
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

      <section className="card">
        <div className="section-header">
          <h3 className="section-title">Requests & schedule</h3>
          <div className="pill soft">Auto-refresh on actions</div>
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
              {appointments.map((appt: Appointment) => (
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

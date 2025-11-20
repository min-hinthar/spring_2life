import { getAdminClient } from './supabaseAdmin';
import { Appointment, Provider } from './types';

const fallbackProviders: Provider[] = [
  { id: 'prov-1', name: 'Dr. Liana Rhodes', role: 'Therapist', specialty: 'CBT & Trauma', focus: 'Gentle mindfulness and trauma-informed care', accepts_new_clients: true, virtual: true },
  { id: 'prov-2', name: 'Dr. Mateo Chen', role: 'Psychiatrist', specialty: 'Mood & Anxiety', focus: 'Holistic medication management', accepts_new_clients: true, virtual: false },
  { id: 'prov-3', name: 'Priya Narayan, LCSW', role: 'Therapist', specialty: 'Relationships', focus: 'Couples and family systems', accepts_new_clients: false, virtual: true }
];

const fallbackAppointments: Appointment[] = [
  {
    id: 'appt-1',
    patient_id: 'demo-patient',
    patient_email: 'demo@patient.com',
    provider_id: 'prov-1',
    provider_name: 'Dr. Liana Rhodes',
    type: 'Therapy',
    status: 'confirmed',
    requested_time: new Date().toISOString(),
    scheduled_time: new Date(Date.now() + 86400000).toISOString(),
    preferred_mode: 'Video',
    notes: 'Focus on anxiety coping skills'
  }
];

export async function fetchProviders(): Promise<Provider[]> {
  try {
    const supabase = getAdminClient();
    const { data, error } = await supabase.from('providers').select('*');
    if (error) throw error;
    return data as Provider[];
  } catch (error) {
    console.warn('Using fallback providers:', error);
    return fallbackProviders;
  }
}

export async function fetchAppointments(): Promise<Appointment[]> {
  try {
    const supabase = getAdminClient();
    const { data, error } = await supabase
      .from('appointments')
      .select('*, provider:providers(name), profile:profiles(email)')
      .order('created_at', { ascending: false })
      .limit(25);
    if (error) throw error;
    return (data || []).map((row: any) => ({
      id: row.id,
      patient_id: row.patient_id,
      patient_email: row.profile?.email,
      provider_id: row.provider_id,
      provider_name: row.provider?.name,
      type: row.type,
      status: row.status,
      requested_time: row.requested_time,
      scheduled_time: row.scheduled_time,
      preferred_mode: row.preferred_mode,
      notes: row.notes
    }));
  } catch (error) {
    console.warn('Using fallback appointments:', error);
    return fallbackAppointments;
  }
}

import { getAdminClient } from './supabaseAdmin';
import { Appointment, Profile, Provider } from './types';

const fallbackProviders: Provider[] = [
  {
    id: 'prov-1',
    name: 'Dr. Liana Rhodes',
    role: 'Therapist',
    specialty: 'CBT & Trauma',
    focus: 'Gentle mindfulness and trauma-informed care',
    accepts_new_clients: true,
    virtual: true,
    slug: 'dr-liana-rhodes',
  },
  {
    id: 'prov-2',
    name: 'Dr. Mateo Chen',
    role: 'Psychiatrist',
    specialty: 'Mood & Anxiety',
    focus: 'Holistic medication management',
    accepts_new_clients: true,
    virtual: false,
    slug: 'dr-mateo-chen',
  },
  {
    id: 'prov-3',
    name: 'Priya Narayan, LCSW',
    role: 'Therapist',
    specialty: 'Relationships',
    focus: 'Couples and family systems',
    accepts_new_clients: false,
    virtual: true,
    slug: 'priya-narayan-lcsw',
  },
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
    notes: 'Focus on anxiety coping skills',
  },
];

function toSlug(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
}

function mapProviders(data: Provider[] = []): Provider[] {
  return data.map((provider) => ({ ...provider, slug: provider.slug || toSlug(provider.name) }));
}

export async function fetchProviders(): Promise<Provider[]> {
  try {
    const supabase = getAdminClient();
    const { data, error } = await supabase.from('providers').select('*');
    if (error) throw error;
    return mapProviders(data as Provider[]);
  } catch (error) {
    console.warn('Using fallback providers:', error);
    return fallbackProviders;
  }
}

export async function fetchProviderById(idOrSlug: string): Promise<Provider | null> {
  try {
    const supabase = getAdminClient();
    const { data, error } = await supabase
      .from('providers')
      .select('*')
      .or(`id.eq.${idOrSlug},slug.eq.${idOrSlug}`)
      .maybeSingle();
    if (error) throw error;
    if (!data) return null;
    return mapProviders([data as Provider])[0];
  } catch (error) {
    console.warn('Provider lookup fallback:', error);
    const providers = fallbackProviders;
    return providers.find((p) => p.id === idOrSlug || p.slug === idOrSlug) || null;
  }
}

export async function fetchProfileForUser(userId: string): Promise<Profile | null> {
  try {
    const supabase = getAdminClient();
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();
    if (error) throw error;
    return (data as Profile) || null;
  } catch (error) {
    console.warn('Profile lookup fallback:', error);
    return null;
  }
}

export async function fetchAppointmentsForUser(userId: string): Promise<Appointment[]> {
  try {
    const supabase = getAdminClient();
    const { data: profileRow, error: profileError } = await supabase
      .from('profiles')
      .select('id')
      .eq('user_id', userId)
      .maybeSingle();
    if (profileError) throw profileError;
    const profileId = profileRow?.id;

    const query = supabase
      .from('appointments')
      .select('*, provider:providers(name)')
      .order('created_at', { ascending: false })
      .limit(25);

    if (profileId) {
      query.eq('patient_id', profileId);
    }

    const { data, error } = await query;
    if (error) throw error;

    return (data || []).map((row: any) => ({
      id: row.id,
      patient_id: row.patient_id,
      patient_email: row.patient_email,
      provider_id: row.provider_id,
      provider_name: row.provider?.name,
      type: row.type,
      status: row.status,
      requested_time: row.requested_time,
      scheduled_time: row.scheduled_time,
      preferred_mode: row.preferred_mode,
      notes: row.notes,
    }));
  } catch (error) {
    console.warn('Using fallback appointments:', error);
    return fallbackAppointments;
  }
}

export async function fetchAdminAppointments(): Promise<Appointment[]> {
  try {
    const supabase = getAdminClient();
    const { data, error } = await supabase
      .from('appointments')
      .select('*, provider:providers(name), profile:profiles(email)')
      .order('created_at', { ascending: false })
      .limit(50);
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
      notes: row.notes,
    }));
  } catch (error) {
    console.warn('Using fallback appointments:', error);
    return fallbackAppointments;
  }
}

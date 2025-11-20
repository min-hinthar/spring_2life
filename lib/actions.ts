'use server';

import { revalidatePath } from 'next/cache';
import { getAdminClient } from './supabaseAdmin';
import { Appointment, Profile } from './types';
import { requireAdmin, requireUser } from './auth';

async function getProfileForUserId(userId: string) {
  const supabase = getAdminClient();
  const { data, error } = await supabase
    .from('profiles')
    .select('id, email')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) throw error;
  return data as { id: string; email: string } | null;
}

export async function upsertProfile(formData: FormData) {
  const { user } = await requireUser();
  const payload: Profile = {
    full_name: String(formData.get('full_name') || ''),
    email: user.email || String(formData.get('email') || ''),
    phone: String(formData.get('phone') || ''),
    personal_story: String(formData.get('personal_story') || ''),
    emergency_contact: String(formData.get('emergency_contact') || ''),
    communication_preferences: String(formData.get('communication_preferences') || ''),
  };

  try {
    const supabase = getAdminClient();
    const existing = await getProfileForUserId(user.id);
    const profilePayload = { ...payload, user_id: user.id, id: existing?.id };
    const { error } = await supabase.from('profiles').upsert(profilePayload, { onConflict: 'user_id' });
    if (error) throw error;
  } catch (error) {
    console.error('Profile upsert failed', error);
    throw new Error('We could not save your profile. Please try again.');
  }

  revalidatePath('/dashboard');
}

export async function bookAppointment(formData: FormData) {
  const { user } = await requireUser();
  const appointment: Partial<Appointment> = {
    patient_id: '',
    patient_email: user.email || undefined,
    provider_id: String(formData.get('provider_id') || ''),
    type: String(formData.get('type') || 'Therapy'),
    status: 'requested',
    requested_time: String(formData.get('requested_time') || new Date().toISOString()),
    preferred_mode: String(formData.get('preferred_mode') || 'Video'),
    notes: String(formData.get('notes') || ''),
  };

  try {
    const supabase = getAdminClient();
    const profile = await getProfileForUserId(user.id);
    if (!profile) throw new Error('Create your patient profile before booking.');

    appointment.patient_id = profile.id;

    const { error } = await supabase.from('appointments').insert(appointment);
    if (error) throw error;
  } catch (error) {
    console.error('Booking failed', error);
    throw new Error('Unable to submit the request.');
  }

  revalidatePath('/dashboard');
}

export async function updateAppointmentStatus(formData: FormData) {
  const { user } = await requireAdmin();
  const id = String(formData.get('appointment_id'));
  const status = String(formData.get('status')) as Appointment['status'];
  const scheduled_time = formData.get('scheduled_time')?.toString();
  const provider_id = String(formData.get('provider_id') || '');

  try {
    const supabase = getAdminClient();
    const updatePayload = { status, scheduled_time: scheduled_time || null, provider_id: provider_id || null };
    const { error } = await supabase.from('appointments').update(updatePayload).eq('id', id);
    if (error) throw error;
    console.info(`Admin ${user.email} updated appointment ${id}`);
  } catch (error) {
    console.error('Update failed', error);
    throw new Error('Unable to update appointment.');
  }

  revalidatePath('/admin');
  revalidatePath('/dashboard');
}

export async function cancelAppointment(formData: FormData) {
  const { user } = await requireUser();
  const id = String(formData.get('appointment_id'));
  try {
    const supabase = getAdminClient();
    const profile = await getProfileForUserId(user.id);
    const { data: appt, error: apptError } = await supabase
      .from('appointments')
      .select('id, patient_id')
      .eq('id', id)
      .maybeSingle();

    if (apptError) throw apptError;
    if (profile && appt?.patient_id && appt.patient_id !== profile.id) {
      throw new Error('You can only cancel your own appointments.');
    }

    const { error } = await supabase
      .from('appointments')
      .update({ status: 'cancelled' })
      .eq('id', id);
    if (error) throw error;
  } catch (error) {
    console.error('Cancel failed', error);
    throw new Error('Unable to cancel appointment.');
  }

  revalidatePath('/dashboard');
}

export async function uploadDocument(formData: FormData) {
  const { user } = await requireUser();
  const file = formData.get('document') as File | null;
  const email = user.email || String(formData.get('patient_email') || '');
  if (!file) throw new Error('No file provided');

  const bucket = process.env.NEXT_PUBLIC_SUPABASE_BUCKET || 'patient-files';

  try {
    const supabase = getAdminClient();
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const timestamp = Date.now();
    const filePath = `${email || 'anonymous'}/${timestamp}-${file.name}`;
    const { error } = await supabase.storage.from(bucket).upload(filePath, buffer, {
      contentType: file.type,
      upsert: true,
    });
    if (error) throw error;
  } catch (error) {
    console.error('Upload failed', error);
    throw new Error('Unable to upload file.');
  }

  revalidatePath('/dashboard');
}

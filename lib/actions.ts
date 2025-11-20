'use server';

import { revalidatePath } from 'next/cache';
import { getAdminClient } from './supabaseAdmin';
import { Appointment, Profile } from './types';

export async function upsertProfile(formData: FormData) {
  const payload: Profile = {
    full_name: String(formData.get('full_name') || ''),
    email: String(formData.get('email') || ''),
    phone: String(formData.get('phone') || ''),
    personal_story: String(formData.get('personal_story') || ''),
    emergency_contact: String(formData.get('emergency_contact') || ''),
    communication_preferences: String(formData.get('communication_preferences') || ''),
  };

  try {
    const supabase = getAdminClient();
    const { error } = await supabase.from('profiles').upsert(payload);
    if (error) throw error;
  } catch (error) {
    console.error('Profile upsert failed', error);
    throw new Error('We could not save your profile. Please try again.');
  }

  revalidatePath('/dashboard');
}

export async function bookAppointment(formData: FormData) {
  const appointment: Partial<Appointment> = {
    patient_id: String(formData.get('patient_id') || ''),
    patient_email: String(formData.get('patient_email') || ''),
    provider_id: String(formData.get('provider_id') || ''),
    type: String(formData.get('type') || 'Therapy'),
    status: 'requested',
    requested_time: String(formData.get('requested_time') || new Date().toISOString()),
    preferred_mode: String(formData.get('preferred_mode') || 'Video'),
    notes: String(formData.get('notes') || ''),
  };

  try {
    const supabase = getAdminClient();
    const { error } = await supabase.from('appointments').insert(appointment);
    if (error) throw error;
  } catch (error) {
    console.error('Booking failed', error);
    throw new Error('Unable to submit the request.');
  }

  revalidatePath('/dashboard');
}

export async function updateAppointmentStatus(formData: FormData) {
  const id = String(formData.get('appointment_id'));
  const status = String(formData.get('status')) as Appointment['status'];
  const scheduled_time = formData.get('scheduled_time')?.toString();

  try {
    const supabase = getAdminClient();
    const { error } = await supabase
      .from('appointments')
      .update({ status, scheduled_time })
      .eq('id', id);
    if (error) throw error;
  } catch (error) {
    console.error('Update failed', error);
    throw new Error('Unable to update appointment.');
  }

  revalidatePath('/admin');
  revalidatePath('/dashboard');
}

export async function cancelAppointment(formData: FormData) {
  const id = String(formData.get('appointment_id'));
  try {
    const supabase = getAdminClient();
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
  const file = formData.get('document') as File | null;
  const email = String(formData.get('patient_email') || '');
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

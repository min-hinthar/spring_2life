export type Profile = {
  id?: string;
  user_id?: string;
  full_name: string;
  email: string;
  phone?: string;
  personal_story?: string;
  emergency_contact?: string;
  communication_preferences?: string;
};

export type Provider = {
  id: string;
  name: string;
  role: 'Therapist' | 'Psychiatrist';
  specialty: string;
  focus: string;
  accepts_new_clients: boolean;
  virtual: boolean;
  slug?: string;
};

export type Appointment = {
  id: string;
  patient_id: string;
  patient_email?: string;
  provider_id: string;
  provider_name?: string;
  type: string;
  status: 'requested' | 'confirmed' | 'cancelled' | 'completed';
  requested_time?: string;
  scheduled_time?: string;
  preferred_mode?: string;
  notes?: string;
};

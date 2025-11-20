import { redirect } from 'next/navigation';
import { User } from '@supabase/supabase-js';
import { getServerClient, ServerSupabase } from './supabaseServer';

function parseAdminEmails(): string[] {
  return (process.env.ADMIN_EMAILS || '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export async function requireUser(): Promise<{ supabase: ServerSupabase; user: User }> {
  const supabase = getServerClient();
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    redirect('/?auth=required');
  }

  return { supabase, user: data.user };
}

export function assertAdmin(user: User) {
  const adminEmails = parseAdminEmails();
  const email = user.email?.toLowerCase();

  if (!email || !adminEmails.includes(email)) {
    redirect('/dashboard?auth=forbidden');
  }
}

export async function requireAdmin(): Promise<{ supabase: ServerSupabase; user: User }> {
  const { supabase, user } = await requireUser();
  assertAdmin(user);
  return { supabase, user };
}

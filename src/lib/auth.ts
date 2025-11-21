import { SupabaseClient } from "@supabase/supabase-js";
import { getServerClient } from "@/lib/supabaseClient";
import { NextResponse } from "next/server";

export async function getSessionProfile() {
  const supabase = getServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) return null;

  const { data } = await supabase.from("profiles").select("id, role, full_name, email").eq("id", session.user.id).single();
  return data;
}

export async function requireRole(supabase: SupabaseClient, roles: string[]) {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (!profile || !roles.includes(profile.role)) throw new Error("Not authorized");
}

export async function requireAuth() {
  const supabase = getServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session) return NextResponse.redirect("/(auth)/sign-in");
}

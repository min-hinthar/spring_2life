import { createBrowserSupabaseClient, createServerSupabaseClient } from "@supabase/auth-helpers-nextjs";
import { cookies, headers } from "next/headers";
import { type SupabaseClient } from "@supabase/supabase-js";

export function getBrowserClient() {
  return createBrowserSupabaseClient();
}

export function getServerClient(): SupabaseClient {
  return createServerSupabaseClient({
    cookies,
    headers,
  });
}

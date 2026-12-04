import { NextResponse } from "next/server";
import { readDatabase } from "@/lib/db";
import { getSupabaseConfig, supabaseRest } from "@/lib/supabaseRest";

export const dynamic = "force-dynamic";

export async function GET() {
  const sb = getSupabaseConfig();
  let supabaseReachable = false;
  let supabaseError: string | null = null;

  if (sb.enabled) {
    try {
      await supabaseRest("settings?select=id&limit=1");
      supabaseReachable = true;
    } catch (err) {
      supabaseError = err instanceof Error ? err.message : "Connection failed";
    }
  }

  const db = await readDatabase();
  return NextResponse.json({
    ok: true,
    mode: sb.enabled ? "supabase" : "local",
    supabaseConfigured: sb.enabled,
    keyType: sb.keyType,
    supabaseReachable,
    supabaseError,
    notices: db.notices.length,
    events: db.events.length,
    gallery: db.gallery.length,
  });
}

import { NextResponse } from "next/server";
import { readDatabase } from "@/lib/db";

export async function GET() {
  const db = await readDatabase();
  return NextResponse.json({
    ok: true,
    notices: db.notices.length,
    events: db.events.length,
    gallery: db.gallery.length,
    enquiries: db.enquiries.length,
  });
}

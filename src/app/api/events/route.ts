import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { createEvent, getEvents } from "@/lib/db";

export async function GET() {
  const events = await getEvents();
  return NextResponse.json({ events });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const title = String(body.title ?? "").trim();
    const date = String(body.date ?? "").trim();
    const time = String(body.time ?? "").trim() || "9:00 AM – 1:00 PM";
    const venue = String(body.venue ?? "").trim() || "School Campus";
    const description = String(body.description ?? "").trim();
    const tag = String(body.tag ?? "").trim() || "Event";

    if (!title || !date) {
      return NextResponse.json(
        { error: "Event title and date are required." },
        { status: 400 }
      );
    }

    const event = await createEvent({
      title,
      date,
      time,
      venue,
      description: description || title,
      tag,
    });
    return NextResponse.json({ event }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}

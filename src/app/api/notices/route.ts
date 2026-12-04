import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/auth";
import { createNotice, getNotices } from "@/lib/db";
import type { NoticeCategory } from "@/lib/types";

export const dynamic = "force-dynamic";

const VALID_CATEGORIES: NoticeCategory[] = [
  "Urgent",
  "Admission",
  "Exam",
  "Holiday",
  "Event",
  "General",
];

export async function GET() {
  const notices = await getNotices();
  return NextResponse.json({ notices });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const title = String(body.title ?? "").trim();
    const description = String(body.description ?? "").trim();
    const category = VALID_CATEGORIES.includes(body.category)
      ? (body.category as NoticeCategory)
      : "General";
    const date =
      String(body.date ?? "").trim() || new Date().toISOString().slice(0, 10);
    const pinned = Boolean(body.pinned);
    const attachmentUrl = body.attachmentUrl
      ? String(body.attachmentUrl).trim()
      : undefined;

    if (!title || !description) {
      return NextResponse.json(
        { error: "Title and description are required." },
        { status: 400 }
      );
    }

    const notice = await createNotice({
      title,
      description,
      category,
      date,
      pinned,
      attachmentUrl,
    });
    revalidatePath("/");
    revalidatePath("/notices");
    return NextResponse.json({ notice }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}

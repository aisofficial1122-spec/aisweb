import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteNotice, updateNotice } from "@/lib/db";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  try {
    const body = await req.json();
    const updated = await updateNotice(id, {
      ...(body.title !== undefined ? { title: String(body.title).trim() } : {}),
      ...(body.description !== undefined
        ? { description: String(body.description).trim() }
        : {}),
      ...(body.category !== undefined ? { category: body.category } : {}),
      ...(body.date !== undefined ? { date: String(body.date) } : {}),
      ...(body.pinned !== undefined ? { pinned: Boolean(body.pinned) } : {}),
      ...(body.attachmentUrl !== undefined
        ? { attachmentUrl: String(body.attachmentUrl).trim() || undefined }
        : {}),
    });
    if (!updated) {
      return NextResponse.json({ error: "Notice not found" }, { status: 404 });
    }
    return NextResponse.json({ notice: updated });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await context.params;
  const ok = await deleteNotice(id);
  if (!ok) {
    return NextResponse.json({ error: "Notice not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}

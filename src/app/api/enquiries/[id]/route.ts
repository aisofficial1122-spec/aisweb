import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { deleteEnquiry, updateEnquiryStatus } from "@/lib/db";
import type { EnquiryStatus } from "@/lib/types";

const VALID_STATUSES: EnquiryStatus[] = [
  "New",
  "Contacted",
  "Scheduled",
  "Admitted",
  "Closed",
];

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
    if (!VALID_STATUSES.includes(body.status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }
    const updated = await updateEnquiryStatus(id, body.status);
    if (!updated) {
      return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
    }
    return NextResponse.json({ enquiry: updated });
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
  const ok = await deleteEnquiry(id);
  if (!ok) {
    return NextResponse.json({ error: "Enquiry not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}

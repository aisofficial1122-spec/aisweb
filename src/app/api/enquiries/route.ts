import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { createEnquiry, getEnquiries } from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const enquiries = await getEnquiries();
  return NextResponse.json({ enquiries });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const type = body.type === "contact" ? "contact" : "admission";
    const studentName = String(body.studentName ?? "").trim();
    const parentName = String(body.parentName ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const email = body.email ? String(body.email).trim() : undefined;
    const gradeApplying = body.gradeApplying
      ? String(body.gradeApplying).trim()
      : undefined;
    const message = String(body.message ?? "").trim();

    if (!parentName || !phone || (type === "admission" && !studentName)) {
      return NextResponse.json(
        { error: "Please fill in the required name and phone number fields." },
        { status: 400 }
      );
    }

    const enquiry = await createEnquiry({
      type,
      studentName: studentName || parentName,
      parentName,
      phone,
      email,
      gradeApplying,
      message: message || "Requested callback regarding admission details.",
    });

    return NextResponse.json({ enquiry }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}

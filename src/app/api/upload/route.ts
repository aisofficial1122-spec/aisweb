import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { isAdminAuthenticated } from "@/lib/auth";
import { getSupabaseConfig, supabaseStorageUpload } from "@/lib/supabaseRest";

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "application/pdf",
    ];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Only JPG, PNG, WEBP, GIF or PDF files are allowed." },
        { status: 400 }
      );
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File size must be under 5 MB." },
        { status: 400 }
      );
    }

    const ext = path.extname(file.name) || ".bin";
    const safeName = `${Date.now()}-${crypto.randomUUID().slice(0, 6)}${ext.replace(/[^a-zA-Z0-9.]/g, "")}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    if (getSupabaseConfig().enabled) {
      const publicUrl = await supabaseStorageUpload(
        "school-media",
        safeName,
        buffer,
        file.type
      );
      return NextResponse.json({ url: publicUrl }, { status: 201 });
    }

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });
    await fs.writeFile(path.join(uploadsDir, safeName), buffer);

    return NextResponse.json({ url: `/uploads/${safeName}` }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}

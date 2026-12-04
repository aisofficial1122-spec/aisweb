import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/auth";
import { createGalleryItem, getGallery } from "@/lib/db";
import type { GalleryCategory } from "@/lib/types";

export const dynamic = "force-dynamic";

const VALID_GALLERY: GalleryCategory[] = [
  "Campus",
  "Smart Classes",
  "Labs",
  "Sports",
  "Events",
];

export async function GET() {
  const gallery = await getGallery();
  return NextResponse.json({ gallery });
}

export async function POST(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const title = String(body.title ?? "").trim();
    const caption = String(body.caption ?? "").trim();
    const imageUrl = String(body.imageUrl ?? "").trim();
    const category = VALID_GALLERY.includes(body.category)
      ? (body.category as GalleryCategory)
      : "Campus";

    if (!title || !imageUrl) {
      return NextResponse.json(
        { error: "Title and image are required." },
        { status: 400 }
      );
    }

    const item = await createGalleryItem({
      title,
      caption: caption || title,
      category,
      imageUrl,
    });
    return NextResponse.json({ item }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}

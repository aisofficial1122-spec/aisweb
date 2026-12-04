import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionCookieValue,
  getAuthenticatedAdminUser,
  updateAdminCredentialsInSupabase,
} from "@/lib/auth";

export async function POST(req: NextRequest) {
  const currentUser = await getAuthenticatedAdminUser();
  if (!currentUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const newUsername = String(body.newUsername ?? currentUser).trim();
    const newPassword = String(body.newPassword ?? "");

    const result = await updateAdminCredentialsInSupabase(
      currentUser,
      newUsername,
      newPassword
    );
    if (!result.ok) {
      return NextResponse.json(
        { error: result.error || "Could not update credentials" },
        { status: 400 }
      );
    }

    const token = createAdminSessionCookieValue(newUsername);
    const res = NextResponse.json({ ok: true, username: newUsername });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

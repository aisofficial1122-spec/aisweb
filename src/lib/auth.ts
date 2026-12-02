import crypto from "crypto";
import { cookies } from "next/headers";

const ADMIN_COOKIE_NAME = "ais_admin_session";
const DEFAULT_ADMIN_USER = process.env.ADMIN_USERNAME || "admin";
const DEFAULT_ADMIN_PASS = process.env.ADMIN_PASSWORD || "Ambition@2026";
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET || "ais-behsuma-local-secret-2026-kb";

function signToken(payload: string): string {
  const sig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

function verifyToken(token: string): boolean {
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expected = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("hex");
  try {
    const a = Buffer.from(sig, "hex");
    const b = Buffer.from(expected, "hex");
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    );
    return typeof decoded.exp === "number" && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

export function validateAdminCredentials(
  username: string,
  password: string
): boolean {
  return (
    username.trim() === DEFAULT_ADMIN_USER &&
    password === DEFAULT_ADMIN_PASS
  );
}

export function createAdminSessionCookieValue(username: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      user: username,
      role: "admin",
      exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
    })
  ).toString("base64url");
  return signToken(payload);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return false;
  return verifyToken(token);
}

export { ADMIN_COOKIE_NAME };

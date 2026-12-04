import crypto from "crypto";
import { cookies } from "next/headers";
import { getSupabaseConfig, supabaseRest } from "./supabaseRest";

const ADMIN_COOKIE_NAME = "ais_admin_session";
const DEFAULT_ADMIN_USER = process.env.ADMIN_USERNAME || "admin";
const DEFAULT_ADMIN_PASS = process.env.ADMIN_PASSWORD || "Ambition@2026";
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET || "ais-behsuma-local-secret-2026-kb";

interface DbAdminUser {
  id: string;
  username: string;
  password_hash: string;
  role: string;
}

export function hashPasswordScrypt(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

function verifyPasswordHash(password: string, storedHash: string): boolean {
  if (storedHash.startsWith("scrypt:")) {
    const parts = storedHash.split(":");
    if (parts.length !== 3) return false;
    const [, salt, hex] = parts;
    const derived = crypto.scryptSync(password, salt, 64);
    const stored = Buffer.from(hex, "hex");
    return (
      derived.length === stored.length &&
      crypto.timingSafeEqual(derived, stored)
    );
  }

  if (storedHash.startsWith("sha256:")) {
    const expectedHex = storedHash.slice("sha256:".length).toLowerCase();
    const actual = crypto.createHash("sha256").update(password).digest();
    const expected = Buffer.from(expectedHex, "hex");
    return (
      actual.length === expected.length &&
      crypto.timingSafeEqual(actual, expected)
    );
  }

  // Fallback plain comparison only if manually inserted without prefix
  const a = Buffer.from(password, "utf8");
  const b = Buffer.from(storedHash, "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function signToken(payload: string): string {
  const sig = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

function decodeValidToken(token: string): { user: string; exp: number } | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(payload)
    .digest("hex");
  try {
    const a = Buffer.from(sig, "hex");
    const b = Buffer.from(expected, "hex");
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    );
    if (typeof decoded.exp === "number" && decoded.exp > Date.now()) {
      return { user: String(decoded.user || "admin"), exp: decoded.exp };
    }
    return null;
  } catch {
    return null;
  }
}

export async function validateAdminCredentials(
  username: string,
  password: string
): Promise<boolean> {
  const cleanUser = username.trim();
  if (!cleanUser || !password) return false;

  if (getSupabaseConfig().enabled) {
    try {
      const matching = await supabaseRest<DbAdminUser[]>(
        `admin_users?username=eq.${encodeURIComponent(cleanUser)}&select=id,username,password_hash,role`
      );
      if (matching[0]) {
        return verifyPasswordHash(password, matching[0].password_hash);
      }

      // Check if admin_users table has any users at all; only fall back if table is empty
      const anyUsers = await supabaseRest<{ id: string }[]>(
        "admin_users?select=id&limit=1"
      );
      if (anyUsers.length > 0) {
        return false;
      }
    } catch {
      // If table not created yet, fall back to env credentials below
    }
  }

  return cleanUser === DEFAULT_ADMIN_USER && password === DEFAULT_ADMIN_PASS;
}

export async function updateAdminCredentialsInSupabase(
  currentUsername: string,
  newUsername: string,
  newPassword: string
): Promise<{ ok: boolean; error?: string }> {
  if (!getSupabaseConfig().enabled) {
    return {
      ok: false,
      error:
        "Supabase is not connected yet. Add NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY first.",
    };
  }

  const cleanNewUser = newUsername.trim();
  if (!cleanNewUser || newPassword.length < 6) {
    return {
      ok: false,
      error: "Username is required and password must be at least 6 characters.",
    };
  }

  const passwordHash = hashPasswordScrypt(newPassword);

  const existing = await supabaseRest<DbAdminUser[]>(
    `admin_users?username=eq.${encodeURIComponent(currentUsername)}&select=id`
  );

  if (existing[0]) {
    await supabaseRest(
      `admin_users?id=eq.${encodeURIComponent(existing[0].id)}`,
      {
        method: "PATCH",
        prefer: "return=representation",
        body: {
          username: cleanNewUser,
          password_hash: passwordHash,
        },
      }
    );
  } else {
    await supabaseRest("admin_users", {
      method: "POST",
      prefer: "return=representation",
      body: {
        id: `adm-${crypto.randomUUID().slice(0, 8)}`,
        username: cleanNewUser,
        password_hash: passwordHash,
        role: "admin",
      },
    });
  }

  return { ok: true };
}

export function createAdminSessionCookieValue(username: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      user: username,
      role: "admin",
      exp: Date.now() + 1000 * 60 * 60 * 24 * 7,
    })
  ).toString("base64url");
  return signToken(payload);
}

export async function getAuthenticatedAdminUser(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;
  const decoded = decodeValidToken(token);
  return decoded ? decoded.user : null;
}

export async function isAdminAuthenticated(): Promise<boolean> {
  return Boolean(await getAuthenticatedAdminUser());
}

export { ADMIN_COOKIE_NAME };

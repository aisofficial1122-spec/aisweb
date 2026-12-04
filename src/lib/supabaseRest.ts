export function getSupabaseConfig() {
  const url = (
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL ||
    ""
  )
    .trim()
    .replace(/\/+$/, "");
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  return {
    enabled: Boolean(url && serviceKey),
    url,
    serviceKey,
  };
}

export async function supabaseRest<T>(
  pathWithQuery: string,
  options: {
    method?: "GET" | "POST" | "PATCH" | "DELETE";
    body?: unknown;
    prefer?: string;
  } = {}
): Promise<T> {
  const { enabled, url, serviceKey } = getSupabaseConfig();
  if (!enabled) {
    throw new Error("Supabase is not configured");
  }

  const headers: Record<string, string> = {
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
  };

  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  if (options.prefer) {
    headers["Prefer"] = options.prefer;
  }

  const res = await fetch(`${url}/rest/v1/${pathWithQuery}`, {
    method: options.method ?? "GET",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    cache: "no-store",
  });

  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Supabase REST error ${res.status}: ${text}`);
  }

  if (!text) return [] as unknown as T;
  return JSON.parse(text) as T;
}

export async function supabaseStorageUpload(
  bucket: string,
  objectPath: string,
  buffer: Buffer,
  contentType: string
): Promise<string> {
  const { enabled, url, serviceKey } = getSupabaseConfig();
  if (!enabled) {
    throw new Error("Supabase is not configured");
  }

  const res = await fetch(
    `${url}/storage/v1/object/${encodeURIComponent(bucket)}/${objectPath}`,
    {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": contentType,
        "x-upsert": "true",
      },
      body: new Uint8Array(buffer),
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase Storage upload error ${res.status}: ${errText}`);
  }

  return `${url}/storage/v1/object/public/${bucket}/${objectPath}`;
}

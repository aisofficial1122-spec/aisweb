import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import type {
  SchoolDatabase,
  Notice,
  NoticeCategory,
  Enquiry,
  EnquiryStatus,
  GalleryItem,
  GalleryCategory,
  SchoolEvent,
  SiteSettings,
} from "./types";
import { getSupabaseConfig, supabaseRest } from "./supabaseRest";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "school-db.json");

const DEFAULT_DB: SchoolDatabase = {
  settings: {
    schoolName: "Ambition International School",
    motto: "Knowledge Beyond Boundaries",
    admissionBannerOpen: true,
    admissionSessionLabel: "Admissions Open 2026–27 (Nursery to Class XII)",
    tickerText:
      "Admissions Open for Academic Session 2026–27 (Nursery to Class XII) • CBSE Affiliation No. 2132294 • Smart Digital Classrooms & Composite Science Labs • Campus Tour Mon–Sat 8:30 AM – 2:30 PM",
    phonePrimary: "+91 98370 00000",
    phoneSecondary: "+91 97190 00000",
    email: "aisbehsuma@gmail.com",
    address: "Meerut-Bijnor Road, Behsuma, Meerut, Uttar Pradesh – 250401",
    principalName: "Mr. Vivek Bhatnagar",
    principalQualification: "M.Sc., B.Ed.",
    principalMessage:
      "At Ambition International School, we believe education is not just about memorizing textbooks—it is about igniting curiosity, building character, and equipping every child with 21st-century skills. Guided by our motto 'Knowledge Beyond Boundaries', our dedicated educators blend CBSE academic rigor with smart digital classrooms, sports, and value-based mentorship so every student thrives with confidence.",
    officeHours: "Monday – Saturday: 8:00 AM to 2:30 PM",
  },
  notices: [],
  events: [
    {
      id: "evt-1",
      title: "Navonmesh Science & Innovation Expo",
      date: "2026-12-14",
      time: "9:30 AM – 1:30 PM",
      venue: "School Main Auditorium & Science Block",
      description:
        "Live student science experiments, math puzzles, robotics demos, and parent showcase.",
      tag: "Academic Expo",
      createdAt: "2026-11-20T09:00:00.000Z",
    },
    {
      id: "evt-2",
      title: "Inter-House Annual Sports Meet",
      date: "2026-12-21",
      time: "8:30 AM – 2:00 PM",
      venue: "Ambition Sports Ground",
      description:
        "Track & field races, basketball finals, march past, and medal ceremony.",
      tag: "Sports",
      createdAt: "2026-11-21T09:00:00.000Z",
    },
    {
      id: "evt-3",
      title: "Foundational Stage Orientation & Campus Tour",
      date: "2026-12-28",
      time: "10:00 AM – 12:30 PM",
      venue: "Pre-Primary Activity Wing",
      description:
        "Open house for prospective parents of Nursery, LKG, UKG & Primary classes.",
      tag: "Admissions",
      createdAt: "2026-11-22T09:00:00.000Z",
    },
  ],
  gallery: [
    {
      id: "gal-1",
      title: "Ambition Main Campus",
      caption:
        "Spacious green campus on Meerut-Bijnor Road, Behsuma with modern academic blocks.",
      category: "Campus",
      imageUrl: "/images/hero-campus.jpg",
      createdAt: "2026-11-15T08:00:00.000Z",
    },
    {
      id: "gal-2",
      title: "Interactive Smart Classrooms",
      caption:
        "Audio-visual smart boards making every CBSE concept engaging and crystal clear.",
      category: "Smart Classes",
      imageUrl: "/images/smart-class.jpg",
      createdAt: "2026-11-16T08:00:00.000Z",
    },
    {
      id: "gal-3",
      title: "Composite Science & IT Labs",
      caption:
        "Hands-on Physics, Chemistry, Biology, and Computer learning facilities.",
      category: "Labs",
      imageUrl: "/images/science-lab.jpg",
      createdAt: "2026-11-17T08:00:00.000Z",
    },
    {
      id: "gal-4",
      title: "Sports & Athletics Arena",
      caption:
        "Dedicated outdoor grounds and indoor activity zones for holistic fitness.",
      category: "Sports",
      imageUrl: "/images/sports-arena.jpg",
      createdAt: "2026-11-18T08:00:00.000Z",
    },
    {
      id: "gal-5",
      title: "Central Reading Library",
      caption:
        "Bright collaborative library space inspiring reading and academic research.",
      category: "Campus",
      imageUrl: "/images/students-library.jpg",
      createdAt: "2026-11-19T08:00:00.000Z",
    },
  ],
  enquiries: [],
};

// ---------------- SUPABASE ROW MAPPERS ----------------
interface DbNoticeRow {
  id: string;
  title: string;
  description: string;
  category: NoticeCategory;
  date: string;
  pinned: boolean;
  attachment_url?: string | null;
  created_at: string;
}

interface DbEnquiryRow {
  id: string;
  type: "admission" | "contact";
  student_name: string;
  parent_name: string;
  phone: string;
  email?: string | null;
  grade_applying?: string | null;
  message: string;
  status: EnquiryStatus;
  created_at: string;
}

interface DbGalleryRow {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  image_url: string;
  created_at: string;
}

interface DbEventRow {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  tag: string;
  created_at: string;
}

interface DbSettingsRow {
  id: string;
  school_name: string;
  motto: string;
  admission_banner_open: boolean;
  admission_session_label: string;
  ticker_text: string;
  phone_primary: string;
  phone_secondary: string;
  email: string;
  address: string;
  principal_name: string;
  principal_qualification: string;
  principal_message: string;
  office_hours: string;
}

function mapNotice(r: DbNoticeRow): Notice {
  return {
    id: r.id,
    title: r.title,
    description: r.description,
    category: r.category,
    date: r.date,
    pinned: Boolean(r.pinned),
    attachmentUrl: r.attachment_url ?? undefined,
    createdAt: r.created_at,
  };
}

function mapEnquiry(r: DbEnquiryRow): Enquiry {
  return {
    id: r.id,
    type: r.type,
    studentName: r.student_name,
    parentName: r.parent_name,
    phone: r.phone,
    email: r.email ?? undefined,
    gradeApplying: r.grade_applying ?? undefined,
    message: r.message,
    status: r.status,
    createdAt: r.created_at,
  };
}

function mapGallery(r: DbGalleryRow): GalleryItem {
  return {
    id: r.id,
    title: r.title,
    caption: r.caption,
    category: r.category,
    imageUrl: r.image_url,
    createdAt: r.created_at,
  };
}

function mapEvent(r: DbEventRow): SchoolEvent {
  return {
    id: r.id,
    title: r.title,
    date: r.date,
    time: r.time,
    venue: r.venue,
    description: r.description,
    tag: r.tag,
    createdAt: r.created_at,
  };
}

function mapSettings(r: DbSettingsRow): SiteSettings {
  return {
    schoolName: r.school_name,
    motto: r.motto,
    admissionBannerOpen: r.admission_banner_open,
    admissionSessionLabel: r.admission_session_label,
    tickerText: r.ticker_text,
    phonePrimary: r.phone_primary,
    phoneSecondary: r.phone_secondary,
    email: r.email,
    address: r.address,
    principalName: r.principal_name,
    principalQualification: r.principal_qualification,
    principalMessage: r.principal_message,
    officeHours: r.office_hours,
  };
}

// ---------------- LOCAL JSON FALLBACK ----------------
let writeQueue: Promise<void> = Promise.resolve();
let memoryDb: SchoolDatabase | null = null;

async function ensureDbExists(): Promise<void> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    try {
      await fs.access(DB_PATH);
    } catch {
      await fs.writeFile(DB_PATH, JSON.stringify(DEFAULT_DB, null, 2), "utf8");
    }
  } catch {
    if (!memoryDb) {
      memoryDb = structuredClone(DEFAULT_DB);
    }
  }
}

export async function readDatabase(): Promise<SchoolDatabase> {
  if (getSupabaseConfig().enabled) {
    const [notices, enquiries, gallery, events, settings] = await Promise.all([
      getNotices(),
      getEnquiries().catch(() => []),
      getGallery(),
      getEvents(),
      getSettings(),
    ]);
    return { notices, enquiries, gallery, events, settings };
  }

  if (memoryDb) return memoryDb;
  await ensureDbExists();
  if (memoryDb) return memoryDb;
  try {
    const raw = await fs.readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<SchoolDatabase>;
    return {
      notices: parsed.notices ?? DEFAULT_DB.notices,
      enquiries: parsed.enquiries ?? DEFAULT_DB.enquiries,
      gallery: parsed.gallery ?? DEFAULT_DB.gallery,
      events: parsed.events ?? DEFAULT_DB.events,
      settings: { ...DEFAULT_DB.settings, ...(parsed.settings ?? {}) },
    };
  } catch {
    return DEFAULT_DB;
  }
}

async function writeDatabase(db: SchoolDatabase): Promise<void> {
  memoryDb = db;
  try {
    await ensureDbExists();
    const tmpPath = `${DB_PATH}.${crypto.randomUUID()}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(db, null, 2), "utf8");
    await fs.rename(tmpPath, DB_PATH);
  } catch {
    // Graceful no-op on read-only serverless hosts
  }
}

async function mutateDatabase<T>(
  mutator: (db: SchoolDatabase) => T | Promise<T>
): Promise<T> {
  let result!: T;
  const run = async () => {
    const db = await readDatabase();
    result = await mutator(db);
    await writeDatabase(db);
  };
  writeQueue = writeQueue.then(run, run);
  await writeQueue;
  return result;
}

// ---------- NOTICES ----------
export async function getNotices(): Promise<Notice[]> {
  if (getSupabaseConfig().enabled) {
    try {
      const rows = await supabaseRest<DbNoticeRow[]>(
        "notices?select=*&order=pinned.desc,date.desc,created_at.desc"
      );
      return rows.map(mapNotice);
    } catch (err) {
      console.error("Supabase getNotices error:", err);
      return DEFAULT_DB.notices;
    }
  }
  const db = await readDatabase();
  return [...db.notices].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt);
  });
}

export async function createNotice(
  input: Omit<Notice, "id" | "createdAt">
): Promise<Notice> {
  if (getSupabaseConfig().enabled) {
    const rows = await supabaseRest<DbNoticeRow[]>("notices", {
      method: "POST",
      prefer: "return=representation",
      body: {
        id: `not-${crypto.randomUUID().slice(0, 8)}`,
        title: input.title,
        description: input.description,
        category: input.category,
        date: input.date,
        pinned: input.pinned,
        attachment_url: input.attachmentUrl ?? null,
      },
    });
    return mapNotice(rows[0]);
  }
  return mutateDatabase((db) => {
    const notice: Notice = {
      ...input,
      id: `not-${crypto.randomUUID().slice(0, 8)}`,
      createdAt: new Date().toISOString(),
    };
    db.notices.unshift(notice);
    return notice;
  });
}

export async function updateNotice(
  id: string,
  patch: Partial<Omit<Notice, "id" | "createdAt">>
): Promise<Notice | null> {
  if (getSupabaseConfig().enabled) {
    const body: Record<string, unknown> = {};
    if (patch.title !== undefined) body.title = patch.title;
    if (patch.description !== undefined) body.description = patch.description;
    if (patch.category !== undefined) body.category = patch.category;
    if (patch.date !== undefined) body.date = patch.date;
    if (patch.pinned !== undefined) body.pinned = patch.pinned;
    if (patch.attachmentUrl !== undefined)
      body.attachment_url = patch.attachmentUrl || null;

    const rows = await supabaseRest<DbNoticeRow[]>(
      `notices?id=eq.${encodeURIComponent(id)}`,
      { method: "PATCH", prefer: "return=representation", body }
    );
    return rows[0] ? mapNotice(rows[0]) : null;
  }
  return mutateDatabase((db) => {
    const idx = db.notices.findIndex((n) => n.id === id);
    if (idx === -1) return null;
    db.notices[idx] = { ...db.notices[idx], ...patch };
    return db.notices[idx];
  });
}

export async function deleteNotice(id: string): Promise<boolean> {
  if (getSupabaseConfig().enabled) {
    const rows = await supabaseRest<DbNoticeRow[]>(
      `notices?id=eq.${encodeURIComponent(id)}`,
      { method: "DELETE", prefer: "return=representation" }
    );
    return rows.length > 0;
  }
  return mutateDatabase((db) => {
    const before = db.notices.length;
    db.notices = db.notices.filter((n) => n.id !== id);
    return db.notices.length < before;
  });
}

// ---------- ENQUIRIES ----------
export async function getEnquiries(): Promise<Enquiry[]> {
  if (getSupabaseConfig().enabled) {
    const rows = await supabaseRest<DbEnquiryRow[]>(
      "enquiries?select=*&order=created_at.desc"
    );
    return rows.map(mapEnquiry);
  }
  const db = await readDatabase();
  return [...db.enquiries].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function createEnquiry(
  input: Omit<Enquiry, "id" | "status" | "createdAt">
): Promise<Enquiry> {
  if (getSupabaseConfig().enabled) {
    const rows = await supabaseRest<DbEnquiryRow[]>("enquiries", {
      method: "POST",
      prefer: "return=representation",
      body: {
        id: `enq-${crypto.randomUUID().slice(0, 8)}`,
        type: input.type,
        student_name: input.studentName,
        parent_name: input.parentName,
        phone: input.phone,
        email: input.email ?? null,
        grade_applying: input.gradeApplying ?? null,
        message: input.message,
        status: "New",
      },
    });
    return mapEnquiry(rows[0]);
  }
  return mutateDatabase((db) => {
    const enquiry: Enquiry = {
      ...input,
      id: `enq-${crypto.randomUUID().slice(0, 8)}`,
      status: "New",
      createdAt: new Date().toISOString(),
    };
    db.enquiries.unshift(enquiry);
    return enquiry;
  });
}

export async function updateEnquiryStatus(
  id: string,
  status: Enquiry["status"]
): Promise<Enquiry | null> {
  if (getSupabaseConfig().enabled) {
    const rows = await supabaseRest<DbEnquiryRow[]>(
      `enquiries?id=eq.${encodeURIComponent(id)}`,
      { method: "PATCH", prefer: "return=representation", body: { status } }
    );
    return rows[0] ? mapEnquiry(rows[0]) : null;
  }
  return mutateDatabase((db) => {
    const idx = db.enquiries.findIndex((e) => e.id === id);
    if (idx === -1) return null;
    db.enquiries[idx].status = status;
    return db.enquiries[idx];
  });
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  if (getSupabaseConfig().enabled) {
    const rows = await supabaseRest<DbEnquiryRow[]>(
      `enquiries?id=eq.${encodeURIComponent(id)}`,
      { method: "DELETE", prefer: "return=representation" }
    );
    return rows.length > 0;
  }
  return mutateDatabase((db) => {
    const before = db.enquiries.length;
    db.enquiries = db.enquiries.filter((e) => e.id !== id);
    return db.enquiries.length < before;
  });
}

// ---------- GALLERY ----------
export async function getGallery(): Promise<GalleryItem[]> {
  if (getSupabaseConfig().enabled) {
    try {
      const rows = await supabaseRest<DbGalleryRow[]>(
        "gallery?select=*&order=created_at.desc"
      );
      return rows.map(mapGallery);
    } catch (err) {
      console.error("Supabase getGallery error:", err);
      return DEFAULT_DB.gallery;
    }
  }
  const db = await readDatabase();
  return [...db.gallery].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function createGalleryItem(
  input: Omit<GalleryItem, "id" | "createdAt">
): Promise<GalleryItem> {
  if (getSupabaseConfig().enabled) {
    const rows = await supabaseRest<DbGalleryRow[]>("gallery", {
      method: "POST",
      prefer: "return=representation",
      body: {
        id: `gal-${crypto.randomUUID().slice(0, 8)}`,
        title: input.title,
        caption: input.caption,
        category: input.category,
        image_url: input.imageUrl,
      },
    });
    return mapGallery(rows[0]);
  }
  return mutateDatabase((db) => {
    const item: GalleryItem = {
      ...input,
      id: `gal-${crypto.randomUUID().slice(0, 8)}`,
      createdAt: new Date().toISOString(),
    };
    db.gallery.unshift(item);
    return item;
  });
}

export async function deleteGalleryItem(id: string): Promise<boolean> {
  if (getSupabaseConfig().enabled) {
    const rows = await supabaseRest<DbGalleryRow[]>(
      `gallery?id=eq.${encodeURIComponent(id)}`,
      { method: "DELETE", prefer: "return=representation" }
    );
    return rows.length > 0;
  }
  return mutateDatabase((db) => {
    const before = db.gallery.length;
    db.gallery = db.gallery.filter((g) => g.id !== id);
    return db.gallery.length < before;
  });
}

// ---------- EVENTS ----------
export async function getEvents(): Promise<SchoolEvent[]> {
  if (getSupabaseConfig().enabled) {
    try {
      const rows = await supabaseRest<DbEventRow[]>(
        "events?select=*&order=date.asc"
      );
      return rows.map(mapEvent);
    } catch (err) {
      console.error("Supabase getEvents error:", err);
      return DEFAULT_DB.events;
    }
  }
  const db = await readDatabase();
  return [...db.events].sort((a, b) => a.date.localeCompare(b.date));
}

export async function createEvent(
  input: Omit<SchoolEvent, "id" | "createdAt">
): Promise<SchoolEvent> {
  if (getSupabaseConfig().enabled) {
    const rows = await supabaseRest<DbEventRow[]>("events", {
      method: "POST",
      prefer: "return=representation",
      body: {
        id: `evt-${crypto.randomUUID().slice(0, 8)}`,
        title: input.title,
        date: input.date,
        time: input.time,
        venue: input.venue,
        description: input.description,
        tag: input.tag,
      },
    });
    return mapEvent(rows[0]);
  }
  return mutateDatabase((db) => {
    const evt: SchoolEvent = {
      ...input,
      id: `evt-${crypto.randomUUID().slice(0, 8)}`,
      createdAt: new Date().toISOString(),
    };
    db.events.push(evt);
    return evt;
  });
}

export async function deleteEvent(id: string): Promise<boolean> {
  if (getSupabaseConfig().enabled) {
    const rows = await supabaseRest<DbEventRow[]>(
      `events?id=eq.${encodeURIComponent(id)}`,
      { method: "DELETE", prefer: "return=representation" }
    );
    return rows.length > 0;
  }
  return mutateDatabase((db) => {
    const before = db.events.length;
    db.events = db.events.filter((e) => e.id !== id);
    return db.events.length < before;
  });
}

// ---------- SETTINGS ----------
export async function getSettings(): Promise<SiteSettings> {
  if (getSupabaseConfig().enabled) {
    try {
      const rows = await supabaseRest<DbSettingsRow[]>(
        "settings?id=eq.default&select=*"
      );
      if (rows[0]) return mapSettings(rows[0]);
    } catch {
      return DEFAULT_DB.settings;
    }
    return DEFAULT_DB.settings;
  }
  const db = await readDatabase();
  return db.settings;
}

export async function updateSettings(
  patch: Partial<SiteSettings>
): Promise<SiteSettings> {
  if (getSupabaseConfig().enabled) {
    const body: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };
    if (patch.schoolName !== undefined) body.school_name = patch.schoolName;
    if (patch.motto !== undefined) body.motto = patch.motto;
    if (patch.admissionBannerOpen !== undefined)
      body.admission_banner_open = patch.admissionBannerOpen;
    if (patch.admissionSessionLabel !== undefined)
      body.admission_session_label = patch.admissionSessionLabel;
    if (patch.tickerText !== undefined) body.ticker_text = patch.tickerText;
    if (patch.phonePrimary !== undefined)
      body.phone_primary = patch.phonePrimary;
    if (patch.phoneSecondary !== undefined)
      body.phone_secondary = patch.phoneSecondary;
    if (patch.email !== undefined) body.email = patch.email;
    if (patch.address !== undefined) body.address = patch.address;
    if (patch.principalName !== undefined)
      body.principal_name = patch.principalName;
    if (patch.principalQualification !== undefined)
      body.principal_qualification = patch.principalQualification;
    if (patch.principalMessage !== undefined)
      body.principal_message = patch.principalMessage;
    if (patch.officeHours !== undefined) body.office_hours = patch.officeHours;

    const rows = await supabaseRest<DbSettingsRow[]>(
      "settings?id=eq.default",
      { method: "PATCH", prefer: "return=representation", body }
    );
    return rows[0] ? mapSettings(rows[0]) : await getSettings();
  }
  return mutateDatabase((db) => {
    db.settings = { ...db.settings, ...patch };
    return db.settings;
  });
}

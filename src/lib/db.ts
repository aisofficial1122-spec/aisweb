import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import type {
  SchoolDatabase,
  Notice,
  Enquiry,
  GalleryItem,
  SchoolEvent,
  SiteSettings,
} from "./types";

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
  ],
  enquiries: [
    {
      id: "enq-sample-1",
      type: "admission",
      studentName: "Aarav Sharma",
      parentName: "Rajesh Sharma",
      phone: "9837123456",
      email: "rajesh.sharma@example.com",
      gradeApplying: "Class VI",
      message: "Looking for admission in Class 6 for the upcoming session and transport availability from Mawana road.",
      status: "New",
      createdAt: "2026-12-01T10:15:00.000Z",
    },
  ],
};

// Simple in-process write mutex + Vercel read-only fallback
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
    // On read-only serverless filesystems (e.g. Vercel), fall back to memoryDb
    if (!memoryDb) {
      memoryDb = structuredClone(DEFAULT_DB);
    }
  }
}

export async function readDatabase(): Promise<SchoolDatabase> {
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
    // Graceful no-op on read-only serverless hosts like Vercel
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
  const db = await readDatabase();
  return [...db.notices].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt);
  });
}

export async function createNotice(
  input: Omit<Notice, "id" | "createdAt">
): Promise<Notice> {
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
  return mutateDatabase((db) => {
    const idx = db.notices.findIndex((n) => n.id === id);
    if (idx === -1) return null;
    db.notices[idx] = { ...db.notices[idx], ...patch };
    return db.notices[idx];
  });
}

export async function deleteNotice(id: string): Promise<boolean> {
  return mutateDatabase((db) => {
    const before = db.notices.length;
    db.notices = db.notices.filter((n) => n.id !== id);
    return db.notices.length < before;
  });
}

// ---------- ENQUIRIES ----------
export async function getEnquiries(): Promise<Enquiry[]> {
  const db = await readDatabase();
  return [...db.enquiries].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function createEnquiry(
  input: Omit<Enquiry, "id" | "status" | "createdAt">
): Promise<Enquiry> {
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
  return mutateDatabase((db) => {
    const idx = db.enquiries.findIndex((e) => e.id === id);
    if (idx === -1) return null;
    db.enquiries[idx].status = status;
    return db.enquiries[idx];
  });
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  return mutateDatabase((db) => {
    const before = db.enquiries.length;
    db.enquiries = db.enquiries.filter((e) => e.id !== id);
    return db.enquiries.length < before;
  });
}

// ---------- GALLERY ----------
export async function getGallery(): Promise<GalleryItem[]> {
  const db = await readDatabase();
  return [...db.gallery].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function createGalleryItem(
  input: Omit<GalleryItem, "id" | "createdAt">
): Promise<GalleryItem> {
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
  return mutateDatabase((db) => {
    const before = db.gallery.length;
    db.gallery = db.gallery.filter((g) => g.id !== id);
    return db.gallery.length < before;
  });
}

// ---------- EVENTS ----------
export async function getEvents(): Promise<SchoolEvent[]> {
  const db = await readDatabase();
  return [...db.events].sort((a, b) => a.date.localeCompare(b.date));
}

export async function createEvent(
  input: Omit<SchoolEvent, "id" | "createdAt">
): Promise<SchoolEvent> {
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
  return mutateDatabase((db) => {
    const before = db.events.length;
    db.events = db.events.filter((e) => e.id !== id);
    return db.events.length < before;
  });
}

// ---------- SETTINGS ----------
export async function getSettings(): Promise<SiteSettings> {
  const db = await readDatabase();
  return db.settings;
}

export async function updateSettings(
  patch: Partial<SiteSettings>
): Promise<SiteSettings> {
  return mutateDatabase((db) => {
    db.settings = { ...db.settings, ...patch };
    return db.settings;
  });
}

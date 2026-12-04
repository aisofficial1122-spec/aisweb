"use client";

import React, { useEffect, useState } from "react";
import {
  Bell,
  CalendarDays,
  CheckCircle2,
  Download,
  Edit3,
  Images,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Pin,
  Plus,
  Settings,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
import type {
  Enquiry,
  EnquiryStatus,
  GalleryCategory,
  GalleryItem,
  Notice,
  NoticeCategory,
  SchoolEvent,
  SiteSettings,
} from "@/lib/types";

type AdminTab = "notices" | "enquiries" | "gallery" | "events" | "settings";

const NOTICE_CATS: NoticeCategory[] = [
  "Urgent",
  "Admission",
  "Exam",
  "Holiday",
  "Event",
  "General",
];

const GALLERY_CATS: GalleryCategory[] = [
  "Campus",
  "Smart Classes",
  "Labs",
  "Sports",
  "Events",
];

const ENQUIRY_STATUSES: EnquiryStatus[] = [
  "New",
  "Contacted",
  "Scheduled",
  "Admitted",
  "Closed",
];

export function AdminDashboardClient({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<AdminTab>("notices");
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [notices, setNotices] = useState<Notice[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [events, setEvents] = useState<SchoolEvent[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  // Notice Form State
  const [editingNoticeId, setEditingNoticeId] = useState<string | null>(null);
  const [nTitle, setNTitle] = useState("");
  const [nDesc, setNDesc] = useState("");
  const [nCat, setNCat] = useState<NoticeCategory>("General");
  const [nDate, setNDate] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [nPinned, setNPinned] = useState(false);
  const [nAttachment, setNAttachment] = useState("");
  const [savingNotice, setSavingNotice] = useState(false);

  // Gallery Form State
  const [gTitle, setGTitle] = useState("");
  const [gCaption, setGCaption] = useState("");
  const [gCat, setGCat] = useState<GalleryCategory>("Campus");
  const [gUrl, setGUrl] = useState("");
  const [uploadingFile, setUploadingFile] = useState(false);

  // Event Form State
  const [eTitle, setETitle] = useState("");
  const [eDate, setEDate] = useState("");
  const [eTime, setETime] = useState("9:30 AM – 1:30 PM");
  const [eVenue, setEVenue] = useState("School Campus");
  const [eTag, setETag] = useState("Event");
  const [eDesc, setEDesc] = useState("");

  // Admin Credentials Update State
  const [newAdminUser, setNewAdminUser] = useState("admin");
  const [newAdminPass, setNewAdminPass] = useState("");
  const [savingCreds, setSavingCreds] = useState(false);
  const [dbHealth, setDbHealth] = useState<{
    mode: string;
    keyType?: string;
    supabaseReachable: boolean;
    supabaseError: string | null;
  } | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }

  async function loadAllData() {
    setLoadingData(true);
    try {
      const [nRes, eRes, gRes, evRes, sRes, hRes] = await Promise.all([
        fetch("/api/notices", { cache: "no-store" }),
        fetch("/api/enquiries", { cache: "no-store" }),
        fetch("/api/gallery", { cache: "no-store" }),
        fetch("/api/events", { cache: "no-store" }),
        fetch("/api/settings", { cache: "no-store" }),
        fetch("/api/health", { cache: "no-store" }),
      ]);
      if (nRes.ok) setNotices((await nRes.json()).notices ?? []);
      if (eRes.ok) setEnquiries((await eRes.json()).enquiries ?? []);
      if (gRes.ok) setGallery((await gRes.json()).gallery ?? []);
      if (evRes.ok) setEvents((await evRes.json()).events ?? []);
      if (sRes.ok) setSettings((await sRes.json()).settings ?? null);
      if (hRes.ok) setDbHealth(await hRes.json());
    } finally {
      setLoadingData(false);
    }
  }

  useEffect(() => {
    if (authenticated) {
      loadAllData();
    }
  }, [authenticated]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Login failed");
      } else {
        setAuthenticated(true);
        setPassword("");
      }
    } catch {
      setAuthError("Network error while logging in.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
  }

  // ---- NOTICE HANDLERS ----
  function resetNoticeForm() {
    setEditingNoticeId(null);
    setNTitle("");
    setNDesc("");
    setNCat("General");
    setNDate(new Date().toISOString().slice(0, 10));
    setNPinned(false);
    setNAttachment("");
  }

  async function handleSaveNotice(e: React.FormEvent) {
    e.preventDefault();
    setSavingNotice(true);
    try {
      const url = editingNoticeId
        ? `/api/notices/${editingNoticeId}`
        : "/api/notices";
      const method = editingNoticeId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: nTitle,
          description: nDesc,
          category: nCat,
          date: nDate,
          pinned: nPinned,
          attachmentUrl: nAttachment || undefined,
        }),
      });
      if (res.ok) {
        showToast(
          editingNoticeId
            ? "Notice updated successfully!"
            : "New notice published live!"
        );
        resetNoticeForm();
        await loadAllData();
      }
    } finally {
      setSavingNotice(false);
    }
  }

  function startEditNotice(n: Notice) {
    setEditingNoticeId(n.id);
    setNTitle(n.title);
    setNDesc(n.description);
    setNCat(n.category);
    setNDate(n.date);
    setNPinned(n.pinned);
    setNAttachment(n.attachmentUrl ?? "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDeleteNotice(id: string) {
    const res = await fetch(`/api/notices/${id}`, { method: "DELETE" });
    if (res.ok) {
      setNotices((prev) => prev.filter((n) => n.id !== id));
      showToast("Notice deleted.");
    }
  }

  async function handleTogglePin(n: Notice) {
    const res = await fetch(`/api/notices/${n.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pinned: !n.pinned }),
    });
    if (res.ok) {
      await loadAllData();
      showToast(n.pinned ? "Notice unpinned." : "Notice pinned to top!");
    }
  }

  // ---- UPLOAD HELPER ----
  async function handleFileUpload(
    file: File,
    onSuccess: (url: string) => void
  ) {
    setUploadingFile(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        onSuccess(data.url);
        showToast("File uploaded locally!");
      } else {
        showToast(data.error || "Upload failed");
      }
    } finally {
      setUploadingFile(false);
    }
  }

  // ---- ENQUIRY HANDLERS ----
  async function handleStatusChange(id: string, status: EnquiryStatus) {
    const res = await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
      showToast("Enquiry status updated.");
    }
  }

  async function handleDeleteEnquiry(id: string) {
    const res = await fetch(`/api/enquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      showToast("Enquiry removed.");
    }
  }

  function exportEnquiriesCsv() {
    const headers = [
      "Type",
      "Student Name",
      "Parent Name",
      "Phone",
      "Email",
      "Class",
      "Status",
      "Message",
      "Date",
    ];
    const rows = enquiries.map((e) =>
      [
        e.type,
        e.studentName,
        e.parentName,
        e.phone,
        e.email ?? "",
        e.gradeApplying ?? "",
        e.status,
        `"${(e.message ?? "").replace(/"/g, '""')}"`,
        e.createdAt.slice(0, 10),
      ].join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ais-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // ---- GALLERY HANDLERS ----
  async function handleAddGallery(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: gTitle,
        caption: gCaption,
        category: gCat,
        imageUrl: gUrl,
      }),
    });
    if (res.ok) {
      setGTitle("");
      setGCaption("");
      setGUrl("");
      showToast("Photo added to Gallery!");
      await loadAllData();
    }
  }

  async function handleDeleteGallery(id: string) {
    const res = await fetch(`/api/gallery/${id}`, { method: "DELETE" });
    if (res.ok) {
      setGallery((prev) => prev.filter((g) => g.id !== id));
      showToast("Gallery item deleted.");
    }
  }

  // ---- EVENT HANDLERS ----
  async function handleAddEvent(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: eTitle,
        date: eDate,
        time: eTime,
        venue: eVenue,
        tag: eTag,
        description: eDesc,
      }),
    });
      if (res.ok) {
        setETitle("");
        setEDate("");
        setEDesc("");
        showToast("Event added!");
        await loadAllData();
      } else {
        const d = await res.json().catch(() => ({}));
        showToast(d.error || "Could not add event.");
      }
  }

  async function handleDeleteEvent(id: string) {
    const res = await fetch(`/api/events/${id}`, { method: "DELETE" });
    if (res.ok) {
      setEvents((prev) => prev.filter((ev) => ev.id !== id));
      showToast("Event deleted.");
    } else {
      const d = await res.json().catch(() => ({}));
      showToast(d.error || "Could not delete event.");
    }
  }

  // ---- SETTINGS HANDLER ----
  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    if (!settings) return;
    const res = await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (res.ok) {
      showToast("Website settings saved & live!");
    }
  }

  async function handleUpdateCredentials(e: React.FormEvent) {
    e.preventDefault();
    setSavingCreds(true);
    try {
      const res = await fetch("/api/auth/credentials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          newUsername: newAdminUser,
          newPassword: newAdminPass,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setNewAdminPass("");
        showToast("Admin username & password saved in Supabase!");
      } else {
        showToast(data.error || "Could not update credentials.");
      }
    } finally {
      setSavingCreds(false);
    }
  }

  // ---------- LOGIN VIEW ----------
  if (!authenticated) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-12 bg-brand-ice">
        <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-glass p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-full mx-auto p-1 bg-gradient-to-tr from-brand-blue to-brand-orange">
              <img
                src="/ambition.jfif"
                alt="AIS Logo"
                className="w-full h-full rounded-full object-cover bg-white"
              />
            </div>
            <h1 className="font-display font-extrabold text-2xl text-brand-navy">
              Portal Login
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Sign in with your authorized school credentials.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {authError && (
              <div className="text-xs sm:text-sm bg-red-50 border border-red-200 text-red-700 px-3.5 py-2.5 rounded-xl">
                {authError}
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-blue outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-blue outline-none text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full btn-shimmer bg-gradient-to-r from-brand-navy to-brand-blue text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 text-sm"
            >
              {loggingIn ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Lock className="w-4 h-4" />
              )}
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ---------- DASHBOARD VIEW ----------
  return (
    <div className="bg-brand-ice min-h-[80vh] pb-16">
      {/* Toast Notification (Animation 13) */}
      {toast && (
        <div className="fixed top-20 right-4 z-50 bg-brand-navy text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2 text-sm font-semibold animate-slide-up border border-amber-300/30">
          <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Admin Top Header */}
      <div className="bg-brand-navy text-white py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-brand-amber shrink-0" />
            <div>
              <h1 className="font-display font-extrabold text-xl sm:text-2xl">
                AIS Admin Control Panel
              </h1>
              <p className="text-xs text-slate-300">
                Manage Notices, Admission Enquiries, Events, Gallery &amp; Live
                Ticker
              </p>
              {dbHealth && (
                <div className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      dbHealth.supabaseReachable
                        ? "bg-emerald-400"
                        : "bg-amber-400"
                    }`}
                  />
                  {dbHealth.supabaseReachable
                    ? "Cloud DB: Supabase Connected"
                    : dbHealth.keyType === "publishable_wrong_key"
                      ? "Wrong Key: Use service_role or sb_secret key (not sb_publishable)"
                      : dbHealth.supabaseError
                        ? `Supabase Error: ${dbHealth.supabaseError}`
                        : `Storage Mode: ${dbHealth.mode} (Add Supabase keys on Vercel)`}
                </div>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl text-xs font-bold transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>

      {/* Responsive Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <div className="flex overflow-x-auto gap-2 pb-2 no-scrollbar">
          {[
            {
              id: "notices" as AdminTab,
              label: `Notices (${notices.length})`,
              icon: Bell,
            },
            {
              id: "enquiries" as AdminTab,
              label: `Enquiries (${enquiries.length})`,
              icon: Inbox,
            },
            {
              id: "gallery" as AdminTab,
              label: `Gallery (${gallery.length})`,
              icon: Images,
            },
            {
              id: "events" as AdminTab,
              label: `Events (${events.length})`,
              icon: CalendarDays,
            },
            {
              id: "settings" as AdminTab,
              label: "Ticker & Settings",
              icon: Settings,
            },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  active
                    ? "bg-brand-blue text-white shadow-card"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {loadingData && (
          <div className="py-10 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-brand-blue" />
            Loading local database...
          </div>
        )}

        {/* TAB 1: NOTICES MANAGER */}
        {!loadingData && tab === "notices" && (
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveNotice}
              className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-lg text-brand-navy">
                  {editingNoticeId ? "Edit Notice" : "Publish New Notice"}
                </h2>
                {editingNoticeId && (
                  <button
                    type="button"
                    onClick={resetNoticeForm}
                    className="text-xs font-semibold text-red-600 underline"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Notice Title *
                </label>
                <input
                  type="text"
                  required
                  value={nTitle}
                  onChange={(e) => setNTitle(e.target.value)}
                  placeholder="e.g. Winter Vacation Circular 2026"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-brand-blue"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={nCat}
                    onChange={(e) => setNCat(e.target.value as NoticeCategory)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    {NOTICE_CATS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Notice Date
                  </label>
                  <input
                    type="date"
                    value={nDate}
                    onChange={(e) => setNDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Details / Circular Content *
                </label>
                <textarea
                  rows={4}
                  required
                  value={nDesc}
                  onChange={(e) => setNDesc(e.target.value)}
                  placeholder="Write full notice details for parents & students..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm outline-none focus:border-brand-blue resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Attachment PDF / Image (Optional)
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={nAttachment}
                    onChange={(e) => setNAttachment(e.target.value)}
                    placeholder="/uploads/... or URL"
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                  <label className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    {uploadingFile ? "Uploading..." : "Upload File"}
                    <input
                      type="file"
                      accept=".pdf,image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleFileUpload(f, setNAttachment);
                      }}
                    />
                  </label>
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={nPinned}
                  onChange={(e) => setNPinned(e.target.checked)}
                  className="w-4 h-4 accent-brand-orange"
                />
                Pin this notice to the top of Home &amp; Notices page
              </label>

              <button
                type="submit"
                disabled={savingNotice}
                className="w-full btn-shimmer bg-gradient-to-r from-brand-orange to-brand-amber text-white font-bold py-3 rounded-xl shadow-glow flex items-center justify-center gap-2 text-sm"
              >
                <Plus className="w-4 h-4" />
                {editingNoticeId ? "Update Notice" : "Publish Notice Live"}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {notices.map((n) => (
                <div
                  key={n.id}
                  className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 shadow-sm"
                >
                  <div className="space-y-1 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold bg-blue-50 text-brand-blue px-2.5 py-0.5 rounded-full">
                        {n.category}
                      </span>
                      <span className="text-slate-400">{n.date}</span>
                      {n.pinned && (
                        <span className="font-bold text-brand-crimson bg-red-50 px-2 py-0.5 rounded-full">
                          Pinned
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-bold text-base text-brand-navy">
                      {n.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2">
                      {n.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleTogglePin(n)}
                      title="Pin / Unpin"
                      className={`p-2 rounded-xl border ${
                        n.pinned
                          ? "bg-red-50 border-red-200 text-brand-crimson"
                          : "bg-slate-50 border-slate-200 text-slate-500"
                      }`}
                    >
                      <Pin className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => startEditNotice(n)}
                      title="Edit Notice"
                      className="p-2 rounded-xl bg-blue-50 border border-blue-200 text-brand-blue"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteNotice(n.id)}
                      title="Delete Notice"
                      className="p-2 rounded-xl bg-red-50 border border-red-200 text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: ENQUIRIES INBOX */}
        {!loadingData && tab === "enquiries" && (
          <div className="mt-4 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200">
              <div className="text-sm font-bold text-brand-navy">
                Admission &amp; Contact Submissions ({enquiries.length})
              </div>
              <button
                type="button"
                onClick={exportEnquiriesCsv}
                className="inline-flex items-center justify-center gap-2 bg-brand-navy text-white text-xs font-bold px-4 py-2.5 rounded-xl"
              >
                <Download className="w-4 h-4 text-amber-300" />
                Export CSV
              </button>
            </div>

            {enquiries.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center text-slate-500 text-sm border border-slate-200">
                No enquiries received yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {enquiries.map((eq) => (
                  <div
                    key={eq.id}
                    className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                          eq.type === "admission"
                            ? "bg-orange-100 text-brand-orange"
                            : "bg-blue-100 text-brand-blue"
                        }`}
                      >
                        {eq.type} {eq.gradeApplying ? `• ${eq.gradeApplying}` : ""}
                      </span>
                      <span className="text-xs text-slate-400">
                        {eq.createdAt.slice(0, 10)}
                      </span>
                    </div>
                    <div>
                      <div className="font-display font-bold text-base text-brand-navy">
                        {eq.studentName}{" "}
                        {eq.studentName !== eq.parentName && (
                          <span className="text-xs font-normal text-slate-500">
                            (Parent: {eq.parentName})
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-semibold text-brand-blue mt-0.5">
                        📞 {eq.phone} {eq.email ? `• ✉️ ${eq.email}` : ""}
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 bg-brand-ice p-3 rounded-xl">
                      {eq.message}
                    </p>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <select
                        value={eq.status}
                        onChange={(e) =>
                          handleStatusChange(
                            eq.id,
                            e.target.value as EnquiryStatus
                          )
                        }
                        className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                      >
                        {ENQUIRY_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            Status: {st}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => handleDeleteEnquiry(eq.id)}
                        className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100"
                        title="Delete enquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: GALLERY MANAGER */}
        {!loadingData && tab === "gallery" && (
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleAddGallery}
              className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 space-y-4"
            >
              <h2 className="font-display font-bold text-lg text-brand-navy">
                Add Photo to Gallery
              </h2>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Photo Title *
                </label>
                <input
                  type="text"
                  required
                  value={gTitle}
                  onChange={(e) => setGTitle(e.target.value)}
                  placeholder="e.g. Annual Sports Day 2026"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Category
                </label>
                <select
                  value={gCat}
                  onChange={(e) => setGCat(e.target.value as GalleryCategory)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  {GALLERY_CATS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Upload Image or Paste URL *
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    required
                    value={gUrl}
                    onChange={(e) => setGUrl(e.target.value)}
                    placeholder="/uploads/... or /images/..."
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                  <label className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    {uploadingFile ? "Uploading..." : "Upload Photo"}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleFileUpload(f, setGUrl);
                      }}
                    />
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Short Caption
                </label>
                <textarea
                  rows={2}
                  value={gCaption}
                  onChange={(e) => setGCaption(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full btn-shimmer bg-brand-orange text-white font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Gallery Photo
              </button>
            </form>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {gallery.map((g) => (
                <div
                  key={g.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
                >
                  <img
                    src={g.imageUrl}
                    alt={g.title}
                    className="w-full h-40 object-cover bg-slate-100"
                  />
                  <div className="p-4 flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-brand-orange">
                        {g.category}
                      </span>
                      <div className="font-display font-bold text-sm text-brand-navy">
                        {g.title}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteGallery(g.id)}
                      className="p-2 rounded-xl bg-red-50 text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: EVENTS MANAGER */}
        {!loadingData && tab === "events" && (
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleAddEvent}
              className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 space-y-4"
            >
              <h2 className="font-display font-bold text-lg text-brand-navy">
                Add Upcoming Event
              </h2>
              <input
                type="text"
                required
                value={eTitle}
                onChange={(e) => setETitle(e.target.value)}
                placeholder="Event Title *"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="date"
                  required
                  value={eDate}
                  onChange={(e) => setEDate(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  type="text"
                  value={eTag}
                  onChange={(e) => setETag(e.target.value)}
                  placeholder="Tag (e.g. Sports)"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <input
                type="text"
                value={eTime}
                onChange={(e) => setETime(e.target.value)}
                placeholder="Time"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
              <input
                type="text"
                value={eVenue}
                onChange={(e) => setEVenue(e.target.value)}
                placeholder="Venue"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
              <textarea
                rows={2}
                value={eDesc}
                onChange={(e) => setEDesc(e.target.value)}
                placeholder="Description"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm resize-none"
              />
              <button
                type="submit"
                className="w-full btn-shimmer bg-brand-blue text-white font-bold py-3 rounded-xl text-sm"
              >
                Publish Event
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="bg-white rounded-2xl border border-slate-200 p-4 flex items-start justify-between gap-4"
                >
                  <div>
                    <div className="text-xs font-bold text-brand-orange">
                      {ev.date} • {ev.tag}
                    </div>
                    <div className="font-display font-bold text-base text-brand-navy">
                      {ev.title}
                    </div>
                    <div className="text-xs text-slate-500">
                      {ev.venue} ({ev.time})
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteEvent(ev.id)}
                    className="p-2 rounded-xl bg-red-50 text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: SETTINGS & LIVE TICKER */}
        {!loadingData && tab === "settings" && settings && (
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveSettings}
            className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-sm"
          >
            <h2 className="font-display font-bold text-xl text-brand-navy">
              Live Ticker, Admission Banner &amp; School Info
            </h2>

            <label className="flex items-center gap-2.5 text-sm font-bold text-brand-navy bg-brand-ice p-3.5 rounded-xl cursor-pointer">
              <input
                type="checkbox"
                checked={settings.admissionBannerOpen}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    admissionBannerOpen: e.target.checked,
                  })
                }
                className="w-4 h-4 accent-brand-orange"
              />
              Show &ldquo;Admissions Open&rdquo; Live Badge on Home Hero
            </label>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Admission Session Label
              </label>
              <input
                type="text"
                value={settings.admissionSessionLabel}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    admissionSessionLabel: e.target.value,
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Top Scrolling Live Ticker Text
              </label>
              <textarea
                rows={2}
                value={settings.tickerText}
                onChange={(e) =>
                  setSettings({ ...settings, tickerText: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Primary Phone
                </label>
                <input
                  type="text"
                  value={settings.phonePrimary}
                  onChange={(e) =>
                    setSettings({ ...settings, phonePrimary: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Official Email
                </label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) =>
                    setSettings({ ...settings, email: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Principal&apos;s Message
              </label>
              <textarea
                rows={4}
                value={settings.principalMessage}
                onChange={(e) =>
                  setSettings({ ...settings, principalMessage: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <button
              type="submit"
              className="btn-shimmer bg-gradient-to-r from-brand-navy to-brand-blue text-white font-bold px-7 py-3 rounded-xl text-sm"
            >
              Save All Settings
            </button>
          </form>

          <form
            onSubmit={handleUpdateCredentials}
            className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-sm"
          >
            <div className="flex items-center gap-2 text-brand-navy">
              <Lock className="w-5 h-5 text-brand-orange" />
              <h2 className="font-display font-bold text-xl">
                Admin Login Credentials
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Update your Admin username and password stored securely in
              Supabase (<code>admin_users</code> table).
            </p>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Admin Username *
              </label>
              <input
                type="text"
                required
                value={newAdminUser}
                onChange={(e) => setNewAdminUser(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                New Password (min 6 chars) *
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={newAdminPass}
                onChange={(e) => setNewAdminPass(e.target.value)}
                placeholder="Enter new strong password"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={savingCreds}
              className="w-full btn-shimmer bg-brand-orange text-white font-bold px-6 py-3 rounded-xl text-sm disabled:opacity-70"
            >
              {savingCreds ? "Saving..." : "Update Admin Login"}
            </button>
          </form>
          </div>
        )}
      </div>
    </div>
  );
}

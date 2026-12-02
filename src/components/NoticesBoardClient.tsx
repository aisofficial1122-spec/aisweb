"use client";

import React, { useMemo, useState } from "react";
import { Search, Pin, Calendar, FileText, ExternalLink } from "lucide-react";
import type { Notice, NoticeCategory } from "@/lib/types";

const CATEGORIES: ("All" | NoticeCategory)[] = [
  "All",
  "Urgent",
  "Admission",
  "Exam",
  "Holiday",
  "Event",
  "General",
];

const BADGE_COLORS: Record<string, string> = {
  Urgent: "bg-red-100 text-red-700 border-red-200",
  Admission: "bg-orange-100 text-orange-700 border-orange-200",
  Exam: "bg-indigo-100 text-indigo-700 border-indigo-200",
  Holiday: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Event: "bg-purple-100 text-purple-700 border-purple-200",
  General: "bg-blue-100 text-blue-700 border-blue-200",
};

export function NoticesBoardClient({ notices }: { notices: Notice[] }) {
  const [selectedCat, setSelectedCat] = useState<"All" | NoticeCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notices.filter((n) => {
      const catMatch = selectedCat === "All" || n.category === selectedCat;
      const textMatch =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.description.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [notices, selectedCat, query]);

  return (
    <div className="space-y-6">
      {/* Search + Category Pills */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notices by keyword, exam, holiday..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none text-sm"
          />
        </div>
        <div className="flex overflow-x-auto gap-2 pb-1 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                selectedCat === cat
                  ? "bg-brand-navy text-white shadow-sm"
                  : "bg-brand-ice text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Notices List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
          No notices found matching your filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((n) => (
            <article
              key={n.id}
              className="card-lift bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-xs font-bold px-3 py-0.5 rounded-full border ${
                      BADGE_COLORS[n.category] ?? BADGE_COLORS.General
                    }`}
                  >
                    {n.category}
                  </span>
                  {n.pinned && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-crimson bg-red-50 px-2.5 py-0.5 rounded-full">
                      <Pin className="w-3 h-3" /> Pinned
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Calendar className="w-3.5 h-3.5 text-brand-orange" />
                  {n.date}
                </div>
              </div>

              <h2 className="font-display font-bold text-lg sm:text-xl text-brand-navy">
                {n.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {n.description}
              </p>

              {n.attachmentUrl && (
                <div className="pt-2">
                  <a
                    href={n.attachmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue bg-blue-50 hover:bg-blue-100 px-3.5 py-2 rounded-xl transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    View Attached Circular / File
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

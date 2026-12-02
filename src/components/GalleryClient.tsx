"use client";

import React, { useMemo, useState } from "react";
import { X, ZoomIn } from "lucide-react";
import type { GalleryCategory, GalleryItem } from "@/lib/types";

const CATS: ("All" | GalleryCategory)[] = [
  "All",
  "Campus",
  "Smart Classes",
  "Labs",
  "Sports",
  "Events",
];

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const [cat, setCat] = useState<"All" | GalleryCategory>("All");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filtered = useMemo(() => {
    return cat === "All" ? items : items.filter((i) => i.category === cat);
  }, [items, cat]);

  return (
    <div className="space-y-8">
      {/* Filter Pills */}
      <div className="flex overflow-x-auto gap-2 pb-1 justify-start sm:justify-center no-scrollbar">
        {CATS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
              cat === c
                ? "bg-brand-navy text-white shadow-sm"
                : "bg-brand-ice text-slate-700 hover:bg-slate-200"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="bg-brand-ice rounded-3xl p-10 text-center text-slate-500 text-sm">
          No photos in this category yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item)}
              className="group text-left bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-card hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-brand-navy flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                  <ZoomIn className="w-4 h-4" />
                </div>
                <span className="absolute bottom-3 left-3 text-[11px] font-bold bg-brand-navy/85 text-amber-300 px-3 py-1 rounded-full">
                  {item.category}
                </span>
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="font-display font-bold text-base sm:text-lg text-brand-navy">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Animation 12: Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-brand-navy/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-black max-h-[70vh] flex items-center justify-center">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.title}
                className="w-full max-h-[70vh] object-contain"
              />
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 text-brand-navy flex items-center justify-center shadow-lg hover:bg-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6">
              <span className="text-xs font-bold text-brand-orange uppercase tracking-wider">
                {activeItem.category}
              </span>
              <h3 className="font-display font-bold text-xl text-brand-navy mt-1">
                {activeItem.title}
              </h3>
              <p className="text-sm text-slate-600 mt-1">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

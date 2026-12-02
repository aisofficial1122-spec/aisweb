import React from "react";
import { Images } from "lucide-react";
import { getGallery } from "@/lib/db";
import { GalleryClient } from "@/components/GalleryClient";
import { LAUNCH_PAGES } from "@/lib/launchConfig";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  if (!LAUNCH_PAGES.gallery) {
    return <div className="min-h-[75vh] bg-white" />;
  }
  const gallery = await getGallery();

  return (
    <div className="pb-12">
      <section className="bg-gradient-to-r from-brand-navy to-indigo-800 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/15 text-amber-300 px-3.5 py-1 rounded-full">
            <Images className="w-3.5 h-3.5" />
            Campus Moments
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl mt-3">
            Photo &amp; Activity Gallery
          </h1>
          <p className="text-slate-200 text-sm sm:text-lg max-w-3xl mt-2">
            Glimpses of our smart classrooms, labs, sports tournaments, and
            vibrant student celebrations.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <GalleryClient items={gallery} />
      </section>
    </div>
  );
}

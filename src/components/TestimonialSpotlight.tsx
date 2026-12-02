"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Quote, Play, ChevronRight } from "lucide-react";
import { LAUNCH_PAGES } from "@/lib/launchConfig";

const STORIES = [
  {
    quote:
      "Anyone who steps onto campus feels welcomed and inspired—there is a joyful balance of smart learning, labs, sports, and caring teachers.",
    author: "Mrs. Sunita Choudhary",
    sub: "Parent of Class V Student",
    image: "/images/smart-class.jpg",
  },
  {
    quote:
      "Having a CBSE Senior Secondary campus with proper Physics, Chemistry, and IT labs right here in Behsuma gives our children confident board preparation.",
    author: "Mr. Arvind Kumar",
    sub: "Parent of Class XI (Science) Student",
    image: "/images/science-lab.jpg",
  },
  {
    quote:
      "From morning assembly to outdoor basketball and athletics, Ambition builds real character and confidence in every child.",
    author: "Mrs. Neha Tyagi",
    sub: "Parent of Class II & VIII Students",
    image: "/images/sports-arena.jpg",
  },
];

export function TestimonialSpotlight() {
  const [idx, setIdx] = useState(0);
  const current = STORIES[idx];

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[440px]">
      {/* Left Brand-Navy Quote Panel (Overlake Green Panel Equivalent) */}
      <div className="bg-brand-navy text-white px-6 py-14 sm:px-14 sm:py-20 flex flex-col justify-between gap-8">
        <div className="max-w-lg space-y-6">
          <div className="w-11 h-11 rounded-full bg-brand-amber text-brand-navy flex items-center justify-center shadow-md">
            <Quote className="w-5 h-5 fill-current" />
          </div>

          <blockquote
            key={current.author}
            className="font-serif text-xl sm:text-3xl leading-snug text-white animate-slide-up"
          >
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="border-t border-dashed border-white/25 pt-5 flex items-center justify-between gap-4 flex-wrap">
            <div>
              <div className="font-display font-bold text-sm sm:text-base text-white">
                {current.author}
              </div>
              <div className="text-xs text-amber-200">{current.sub}</div>
            </div>
            <Link
              href="/admissions#enquiry-form"
              className="inline-flex items-center gap-1.5 border border-white/35 hover:bg-white hover:text-brand-navy text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors"
            >
              Join Our Community
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Minimal Slider Dots */}
        <div className="flex items-center gap-2">
          {STORIES.map((s, i) => (
            <button
              key={s.author}
              type="button"
              onClick={() => setIdx(i)}
              aria-label={`Story ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === idx ? "w-8 bg-brand-amber" : "w-3 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Right Full-Bleed Campus Photo with Blue Wash + Explore Badge */}
      <Link
        href={LAUNCH_PAGES.gallery ? "/gallery" : "/admissions"}
        className="group relative min-h-[280px] lg:min-h-full overflow-hidden bg-brand-blue flex items-center justify-center"
      >
        <img
          src={current.image}
          alt={current.author}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-brand-navy/55 group-hover:bg-brand-navy/40 transition-colors" />

        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className="w-20 h-20 rounded-full bg-brand-amber text-brand-navy flex items-center justify-center shadow-2xl ring-8 ring-white/90 group-hover:scale-110 transition-transform">
            <Play className="w-8 h-8 fill-current ml-1" />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-white bg-brand-navy/70 px-3.5 py-1 rounded-full">
            {LAUNCH_PAGES.gallery ? "Explore Campus Gallery" : "Explore Admissions"}
          </span>
        </div>
      </Link>
    </section>
  );
}

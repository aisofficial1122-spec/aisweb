"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

const SLIDES = [
  {
    eyebrow: "At Ambition, we're all about",
    headline: "Growing bright minds and big hearts.",
    image: "/images/hero-campus.jpg",
    alt: "Ambition International School lush campus",
  },
  {
    eyebrow: "At Ambition, we're all about",
    headline: "Nurturing curious learners through smart classrooms.",
    image: "/images/smart-class.jpg",
    alt: "Smart digital classroom at Ambition International School",
  },
  {
    eyebrow: "At Ambition, we're all about",
    headline: "Hands-on discovery in science, IT, and sports.",
    image: "/images/science-lab.jpg",
    alt: "Composite science and IT laboratory",
  },
];

export function OverlakeHero({
  admissionOpen,
  admissionLabel,
}: {
  admissionOpen: boolean;
  admissionLabel: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const active = SLIDES[index];

  return (
    <section className="relative overflow-hidden bg-brand-navy text-white pt-6 pb-14 sm:pt-10 sm:pb-20">
      {/* Subtle Decorative Tree / Horizon Silhouette at Bottom Corners (Overlake vibe) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 160"
        className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-24 sm:h-36 text-[#061A42] opacity-80"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,160 L0,90 L25,55 L48,95 L72,40 L98,100 L125,65 L150,115 L180,160 Z M1260,160 L1290,85 L1318,42 L1346,98 L1375,55 L1405,105 L1440,68 L1440,160 Z"
        />
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Optional Clean Admission Pill */}
        {admissionOpen && (
          <div className="mb-4 sm:mb-6 flex justify-start">
            <Link
              href="/admissions#enquiry-form"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-amber-300/35 rounded-full px-3.5 py-1 text-xs font-semibold text-amber-200 transition-colors"
            >
              <span className="h-2 w-2 rounded-full bg-brand-amber animate-pulse" />
              <span>{admissionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* Asymmetric Editorial Hero Grid */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-0">
          {/* Right / Main Large Framed Photo (appears first visually on desktop, clean top on mobile) */}
          <div className="lg:col-span-9 lg:col-start-4 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl aspect-[16/10] sm:aspect-[16/9] bg-[#061A42] order-1 lg:order-2">
            {SLIDES.map((slide, i) => (
              <img
                key={slide.image}
                src={slide.image}
                alt={slide.alt}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                  i === index ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/85 via-brand-navy/30 to-transparent lg:from-brand-navy/75 lg:via-brand-navy/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 via-transparent to-transparent lg:hidden" />

            {/* Slide Indicator Pills */}
            <div className="absolute bottom-3.5 right-4 flex items-center gap-1.5 z-10">
              {SLIDES.map((s, i) => (
                <button
                  key={s.image}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Hero slide ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? "w-7 bg-brand-amber" : "w-2 bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Left Overlapping Serif Headline */}
          <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 relative z-10 order-2 lg:order-1 space-y-4 sm:space-y-5 lg:pr-6">
            <p className="font-serif text-sm sm:text-base text-amber-200/95 tracking-wide">
              {active.eyebrow}
            </p>
            <h1
              key={active.headline}
              className="font-serif font-normal text-3xl sm:text-5xl lg:text-[54px] leading-[1.12] text-white drop-shadow-sm hero-stagger-1"
            >
              {active.headline}
            </h1>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/admissions#enquiry-form"
                className="btn-shimmer bg-brand-amber hover:bg-amber-400 text-brand-navy font-bold px-6 py-3 rounded-full text-sm inline-flex items-center gap-2 shadow-glow"
              >
                <Sparkles className="w-4 h-4" />
                Apply for Admission
              </Link>
              <Link
                href="/about"
                className="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-5 py-3 rounded-full text-sm transition-colors"
              >
                Discover AIS
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

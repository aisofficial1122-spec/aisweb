"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { LAUNCH_PAGES } from "@/lib/launchConfig";

const TABS = [
  {
    id: "local",
    label: "Behsuma Campus",
    cardTitle: "Spacious Learning Campus",
    cardText:
      "Located right on Meerut–Bijnor Road, Behsuma — away from city congestion, with airy classrooms, Composite Science & IT labs, and open green sports grounds.",
    ctaLabel: LAUNCH_PAGES.facilities ? "Explore Facilities" : "About Our Campus",
    ctaHref: LAUNCH_PAGES.facilities ? "/facilities" : "/about",
  },
  {
    id: "regional",
    label: "Meerut Region",
    cardTitle: "Safe Bus Connectivity",
    cardText:
      "Dedicated school bus routes smoothly connect Behsuma, Mawana, Hastinapur, Parikshitgarh, and nearby Meerut-Bijnor corridor towns directly to our campus gate.",
    ctaLabel: LAUNCH_PAGES.contact ? "Enquire Transport" : "Admission Enquiry",
    ctaHref: LAUNCH_PAGES.contact ? "/contact" : "/admissions#enquiry-form",
  },
  {
    id: "global",
    label: "CBSE & Beyond",
    cardTitle: "Knowledge Beyond Boundaries",
    cardText:
      "Affiliated to CBSE New Delhi (Code 2132294) from Nursery to Class XII, combining NCERT academic mastery with smart classrooms, Olympiads, and sports.",
    ctaLabel: "View Academics",
    ctaHref: "/academics",
  },
];

export function CampusExplorer() {
  const [activeTab, setActiveTab] = useState("local");
  const current = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <section className="bg-brand-cream py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Heading & Short Editorial Intro */}
        <div className="max-w-3xl space-y-4">
          <h2 className="font-serif text-3xl sm:text-5xl text-brand-navy leading-tight">
            Students find room to grow, wonder, and discover at Ambition.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Whether exploring science experiments, debating in smart
            classrooms, or sprinting across our green sports ground in Behsuma,
            students broaden their horizons in a safe, welcoming campus.
          </p>
        </div>

        {/* Clean Pill Tabs (Local / Regional / Global style) */}
        <div className="flex flex-wrap gap-2.5">
          {TABS.map((t) => {
            const active = t.id === activeTab;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all ${
                  active
                    ? "bg-brand-amber text-brand-navy border-brand-amber shadow-sm"
                    : "bg-white text-slate-700 border-slate-200 hover:border-brand-blue/40"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Illustrated Campus & Connectivity Map + Overlapping Editorial Card */}
        <div className="relative rounded-3xl overflow-hidden bg-[#D9E8CB] border border-slate-200/80 shadow-card min-h-[380px] sm:min-h-[430px] flex flex-col justify-end">
          {/* Illustrated Vector Campus Map SVG */}
          <svg
            viewBox="0 0 1000 480"
            className="absolute inset-0 w-full h-full object-cover"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <rect width="1000" height="480" fill="#DDECCB" />
            {/* Green Campus Zones */}
            <path
              d="M320,60 L820,60 L860,340 L720,410 L350,390 Z"
              fill="#87BA63"
              opacity="0.7"
            />
            <circle cx="570" cy="230" r="130" fill="#73AA4E" opacity="0.6" />
            {/* Meerut-Bijnor Highway Curve */}
            <path
              d="M0,120 Q280,190 480,250 T1000,340"
              fill="none"
              stroke="#E5E7EB"
              strokeWidth="16"
            />
            <path
              d="M0,120 Q280,190 480,250 T1000,340"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="2.5"
              strokeDasharray="8 6"
            />
            {/* Campus Buildings */}
            <rect x="520" y="130" width="90" height="45" rx="6" fill="#9A3412" />
            <rect x="630" y="170" width="60" height="75" rx="6" fill="#9A3412" />
            <rect x="490" y="210" width="55" height="60" rx="6" fill="#9A3412" />
            <rect x="670" y="280" width="110" height="42" rx="6" fill="#9A3412" />
            {/* Sports Oval */}
            <ellipse
              cx="770"
              cy="130"
              rx="65"
              ry="38"
              fill="#65A30D"
              stroke="#FEF08A"
              strokeWidth="3"
            />
          </svg>

          {/* Distance Ribbons (Top-Left, Overlake Style) */}
          <div className="relative z-10 p-5 sm:p-8 flex flex-col gap-2 items-start pointer-events-none mb-auto">
            <span className="bg-brand-amber text-brand-navy font-serif font-bold text-xs sm:text-sm px-4 py-1.5 rounded-r-full shadow-md -rotate-2">
              On Meerut–Bijnor Rd, Behsuma
            </span>
            <span className="bg-sky-500 text-white font-serif font-semibold text-xs sm:text-sm px-4 py-1.5 rounded-r-full shadow-md rotate-1">
              15 min from Mawana
            </span>
            <span className="bg-brand-crimson text-white font-serif font-semibold text-xs sm:text-sm px-4 py-1.5 rounded-r-full shadow-md -rotate-1">
              35 min from Meerut City
            </span>
          </div>

          {/* Center Crest Pin */}
          <div className="hidden sm:flex absolute top-1/2 left-[56%] -translate-x-1/2 -translate-y-1/2 z-10 w-20 h-20 rounded-full bg-brand-navy p-1.5 shadow-2xl border-2 border-white">
            <img
              src="/ambition.jfif"
              alt="AIS Campus Location"
              className="w-full h-full rounded-full object-cover bg-white"
            />
          </div>

          {/* Overlapping Clean White Card (Bottom-Left) */}
          <div className="relative z-20 m-4 sm:m-8 sm:max-w-md bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-glass border border-slate-100 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-brand-orange uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              {current.label}
            </div>
            <h3 className="font-serif text-xl sm:text-2xl text-brand-navy">
              {current.cardTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {current.cardText}
            </p>
            <Link
              href={current.ctaHref}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-blue hover:text-brand-orange pt-1 transition-colors"
            >
              {current.ctaLabel} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

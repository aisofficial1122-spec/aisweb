"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Baby,
  BookOpen,
  Microscope,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const WINGS = [
  {
    id: "foundational",
    name: "Foundational Wing",
    grades: "Nursery – Class II",
    badge: "NEP 2020 Play-Way",
    color: "from-orange-500 to-amber-500",
    pillBg: "bg-orange-50 text-orange-700 border-orange-200",
    icon: Baby,
    summary:
      "Joyful, activity-based learning that builds phonics, numeracy, fine motor skills, storytelling, and social confidence in vibrant, child-safe classrooms.",
    highlights: [
      "Play-way & Montessori inspired activity corners",
      "Smart audio-visual rhymes, phonics & vocabulary",
      "Art, craft, music, dance & indoor splash/play zones",
      "Warm teacher-to-student care & health check-ups",
    ],
    image: "/images/smart-class.jpg",
  },
  {
    id: "preparatory",
    name: "Preparatory Wing",
    grades: "Classes III – V",
    badge: "Concept Mastery",
    color: "from-brand-blue to-indigo-600",
    pillBg: "bg-blue-50 text-brand-blue border-blue-200",
    icon: BookOpen,
    summary:
      "Transitioning from learning-to-read to reading-to-learn through interactive smart boards, hands-on math kits, environmental discovery, and coding basics.",
    highlights: [
      "CBSE integrated English, Hindi, Math & EVS modules",
      "Hands-on Math Lab & Computer literacy sessions",
      "Public speaking, Olympiad foundation & reading hour",
      "Regular parent-teacher growth milestones",
    ],
    image: "/images/hero-campus.jpg",
  },
  {
    id: "middle",
    name: "Middle Wing",
    grades: "Classes VI – VIII",
    badge: "STEM & Analytical",
    color: "from-indigo-600 to-purple-600",
    pillBg: "bg-indigo-50 text-indigo-700 border-indigo-200",
    icon: Microscope,
    summary:
      "Structured CBSE discipline paired with Composite Science Lab experiments, IT & robotics projects, critical reasoning, and competitive sports.",
    highlights: [
      "Dedicated Physics, Chemistry & Biology lab practicals",
      "Computer programming, logical reasoning & Olympiads",
      "Debates, Model UN, inter-house sports & cultural clubs",
      "Personalized academic mentoring & remedial support",
    ],
    image: "/images/science-lab.jpg",
  },
  {
    id: "senior",
    name: "Senior Secondary",
    grades: "Classes IX – XII",
    badge: "Board & Career Prep",
    color: "from-emerald-600 to-teal-600",
    pillBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: GraduationCap,
    summary:
      "Focused CBSE Board excellence across Science, Commerce, and Humanities streams with career counseling, mock boards, and practical mastery.",
    highlights: [
      "Streams: Science (PCM/PCB), Commerce & Humanities",
      "Full-scale CBSE Board mock test series & lab prep",
      "CUET / JEE / NEET foundational guidance & library access",
      "Leadership council, seminars & holistic college readiness",
    ],
    image: "/images/hero-campus.jpg",
  },
];

export function AcademicWingsTabs() {
  const [activeId, setActiveId] = useState(WINGS[0].id);
  const current = WINGS.find((w) => w.id === activeId) ?? WINGS[0];

  return (
    <div className="space-y-6">
      {/* Mobile Horizontal Scrollable Pill Tabs / Desktop Centered Grid */}
      <div className="flex overflow-x-auto pb-2 sm:pb-0 sm:justify-center gap-2.5 no-scrollbar">
        {WINGS.map((wing) => {
          const Icon = wing.icon;
          const active = wing.id === activeId;
          return (
            <button
              key={wing.id}
              type="button"
              onClick={() => setActiveId(wing.id)}
              className={`shrink-0 flex items-center gap-2.5 px-4 py-3 rounded-2xl border text-left transition-all duration-300 ${
                active
                  ? "bg-brand-navy text-white border-brand-navy shadow-card scale-[1.02]"
                  : "bg-white text-slate-700 border-slate-200 hover:border-brand-blue/40 hover:bg-brand-ice"
              }`}
            >
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                  active
                    ? `bg-gradient-to-br ${wing.color} text-white`
                    : "bg-slate-100 text-brand-blue"
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-bold text-sm leading-tight">
                  {wing.name}
                </div>
                <div
                  className={`text-[11px] ${
                    active ? "text-amber-300" : "text-slate-500"
                  }`}
                >
                  {wing.grades}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Tab Content Card (Animation 10) */}
      <div
        key={current.id}
        className="bg-white rounded-3xl border border-slate-200/80 shadow-glass overflow-hidden grid grid-cols-1 lg:grid-cols-12 animate-slide-up"
      >
        <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[280px] bg-slate-100">
          <img
            src={current.image}
            alt={current.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="inline-block bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
              {current.grades}
            </span>
            <h4 className="font-display font-bold text-xl">{current.name}</h4>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${current.pillBg}`}
            >
              {current.badge}
            </span>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {current.summary}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {current.highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-start gap-2.5 text-sm text-slate-700 bg-brand-ice/70 p-3 rounded-xl"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100">
            <Link
              href="/academics"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:text-brand-orange transition-colors"
            >
              Explore Full CBSE Curriculum <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/admissions#enquiry-form"
              className="ml-auto inline-flex items-center gap-1.5 btn-shimmer bg-brand-orange text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl"
            >
              Apply for {current.grades}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

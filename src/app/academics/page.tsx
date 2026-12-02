import React from "react";
import Link from "next/link";
import {
  BookOpen,
  Cpu,
  FlaskConical,
  GraduationCap,
  Layers,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { AcademicWingsTabs } from "@/components/AcademicWingsTabs";
import { Reveal } from "@/components/Reveal";

const STREAMS = [
  {
    name: "Science Stream (PCM / PCB)",
    color: "from-brand-blue to-indigo-600",
    subjects: [
      "English Core",
      "Physics",
      "Chemistry",
      "Mathematics / Biology",
      "Computer Science / Physical Education",
    ],
  },
  {
    name: "Commerce Stream",
    color: "from-brand-orange to-amber-500",
    subjects: [
      "English Core",
      "Accountancy",
      "Business Studies",
      "Economics",
      "Mathematics / Informatics Practices / PE",
    ],
  },
  {
    name: "Humanities / Arts Stream",
    color: "from-emerald-600 to-teal-600",
    subjects: [
      "English Core",
      "History",
      "Political Science",
      "Geography / Economics",
      "Hindi / Physical Education",
    ],
  },
];

export default function AcademicsPage() {
  return (
    <div className="pb-12">
      <section className="bg-gradient-to-r from-brand-navy to-indigo-800 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center sm:text-left">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/15 text-amber-300 px-3.5 py-1 rounded-full">
            <BookOpen className="w-3.5 h-3.5" />
            CBSE &amp; NEP 2020 Aligned
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl mt-3">
            Academics &amp; Curriculum
          </h1>
          <p className="text-slate-200 text-sm sm:text-lg max-w-3xl mt-2">
            A structured, joyful, and future-ready learning pathway from Nursery
            through Class XII across Science, Commerce, and Humanities.
          </p>
        </div>
      </section>

      {/* Interactive Wings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <Reveal>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy text-center mb-8">
            Stage-by-Stage Learning Wings
          </h2>
        </Reveal>
        <AcademicWingsTabs />
      </section>

      {/* Teaching Methodology Pillars */}
      <section className="bg-brand-ice py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy">
                Our Pedagogical Pillars
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Moving beyond rote memorization to conceptual clarity and
                practical application.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Smart Visual Pedagogy",
                desc: "Every concept is reinforced using 3D animations, smart-board simulations, and interactive classroom quizzes.",
                icon: Cpu,
              },
              {
                title: "Experiential Lab Learning",
                desc: "Weekly science, mathematics activity, and IT lab sessions ensure students learn by doing and observing.",
                icon: FlaskConical,
              },
              {
                title: "Continuous Mentoring",
                desc: "Regular formative assessments, doubt-clearing clinics, and transparent parent-teacher reviews.",
                icon: Layers,
              },
            ].map((p, idx) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delayMs={idx * 70}>
                  <div className="card-lift bg-white rounded-3xl p-6 border border-slate-200 h-full space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 text-brand-blue flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-brand-navy">
                      {p.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Senior Secondary Streams */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-orange bg-orange-50 px-3 py-1 rounded-full">
                <GraduationCap className="w-3.5 h-3.5" />
                Classes XI &amp; XII
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy mt-2">
                Senior Secondary CBSE Streams
              </h2>
            </div>
            <Link
              href="/admissions#enquiry-form"
              className="inline-flex items-center gap-1.5 btn-shimmer bg-brand-orange text-white font-bold px-5 py-2.5 rounded-xl text-sm self-start sm:self-auto"
            >
              <Sparkles className="w-4 h-4" />
              Enquire for Class XI
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STREAMS.map((stream, idx) => (
            <Reveal key={stream.name} delayMs={idx * 70}>
              <div className="card-lift bg-white rounded-3xl border border-slate-200 overflow-hidden h-full flex flex-col">
                <div
                  className={`bg-gradient-to-r ${stream.color} text-white px-6 py-4 font-display font-bold text-lg`}
                >
                  {stream.name}
                </div>
                <div className="p-6 space-y-2.5 flex-1">
                  {stream.subjects.map((sub) => (
                    <div
                      key={sub}
                      className="flex items-center gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0" />
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

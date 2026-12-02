import React from "react";
import {
  ClipboardCheck,
  FileText,
  GraduationCap,
  CalendarCheck,
  CheckCircle2,
  UserCheck,
} from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";

const STEPS = [
  {
    step: "01",
    title: "Online / Campus Enquiry",
    desc: "Fill out the quick Admission Enquiry form below or visit the Admissions Office on Meerut-Bijnor Road, Behsuma.",
    icon: FileText,
  },
  {
    step: "02",
    title: "Campus Tour & Counseling",
    desc: "Meet our Admissions Counselor, explore smart classrooms & labs, and understand fee & transport options.",
    icon: UserCheck,
  },
  {
    step: "03",
    title: "Student Interaction",
    desc: "Friendly age-appropriate readiness interaction (for Nursery–Class IX) or Class X board marks review (Class XI).",
    icon: CalendarCheck,
  },
  {
    step: "04",
    title: "Document Verification & Enrollment",
    desc: "Submit required documents and confirm admission to welcome your child to Ambition International School.",
    icon: ClipboardCheck,
  },
];

const DOCUMENTS = [
  "Birth Certificate (issued by Municipal Corporation / Gram Panchayat)",
  "4 Recent Passport-Size Photographs of the Student",
  "2 Passport-Size Photographs each of Mother & Father / Guardian",
  "Aadhaar Card copy of Student and Parents",
  "Previous Class Report Card / Mark Sheet (for Class I & above)",
  "Transfer Certificate (TC) from previous recognized school (Class II & above)",
];

export default function AdmissionsPage() {
  return (
    <div className="pb-12">
      <section className="bg-gradient-to-r from-brand-navy via-brand-blue to-orange-600 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/15 text-amber-200 px-3.5 py-1 rounded-full">
            <GraduationCap className="w-3.5 h-3.5" />
            Academic Session 2026–27
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl mt-3">
            Admissions Open (Nursery – Class XII)
          </h1>
          <p className="text-slate-100 text-sm sm:text-lg max-w-3xl mt-2">
            A transparent, parent-friendly 4-step admission process designed for
            your convenience.
          </p>
        </div>
      </section>

      {/* Animation 11: Step-by-Step Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <Reveal>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy text-center mb-10">
            4 Simple Steps to Join AIS
          </h2>
        </Reveal>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.step} delayMs={idx * 90}>
                <div className="card-lift relative bg-white rounded-3xl border border-slate-200 p-6 h-full flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl bg-brand-blue text-white flex items-center justify-center shadow-md">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-display font-extrabold text-3xl text-slate-200">
                      {s.step}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-brand-navy mt-1">
                    {s.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Enquiry Form + Documents Checklist */}
      <section
        id="enquiry-form"
        className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        <Reveal direction="left" className="lg:col-span-7">
          <EnquiryForm
            mode="admission"
            title="Online Admission Enquiry Form"
            subtitle="Submit this form and our Admissions Desk will connect with you within 24 hours."
          />
        </Reveal>

        <Reveal direction="right" className="lg:col-span-5 space-y-6">
          <div className="bg-brand-ice rounded-3xl border border-slate-200 p-6 sm:p-7 space-y-4">
            <h3 className="font-display font-bold text-xl text-brand-navy">
              Documents Required at Admission
            </h3>
            <ul className="space-y-3">
              {DOCUMENTS.map((doc) => (
                <li
                  key={doc}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0 mt-1" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-brand-navy text-white rounded-3xl p-6 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Minimum Age Criteria (As of 31st March)
            </div>
            <div className="text-sm text-slate-200 space-y-1 pt-1">
              <div>• Nursery: 3+ Years</div>
              <div>• LKG: 4+ Years | UKG: 5+ Years</div>
              <div>• Class I: 6+ Years (aligned with NEP 2020)</div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import {
  Award,
  Building2,
  Compass,
  Eye,
  FileCheck2,
  Quote,
  Sparkles,
} from "lucide-react";
import { getSettings } from "@/lib/db";
import { Reveal } from "@/components/Reveal";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const settings = await getSettings();

  const disclosureRows = [
    { label: "Name of the School", value: settings.schoolName },
    { label: "CBSE Affiliation Number", value: "2132294" },
    { label: "UDISE Code", value: "09071201313" },
    { label: "Year of Establishment", value: "2013" },
    {
      label: "Society / Trust",
      value: "Shanti Vidya Educational & Social Welfare Society",
    },
    { label: "School Level & Medium", value: "Senior Secondary (Nursery–XII), English Medium" },
    {
      label: "Principal",
      value: `${settings.principalName} (${settings.principalQualification})`,
    },
    { label: "Complete Address", value: settings.address },
    { label: "Official Email", value: settings.email },
  ];

  return (
    <div className="pb-12">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-brand-navy to-brand-blue text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center sm:text-left">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/15 text-amber-300 px-3.5 py-1 rounded-full">
            <Building2 className="w-3.5 h-3.5" />
            Since 2013 • CBSE Affiliated
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl mt-3">
            About {settings.schoolName}
          </h1>
          <p className="text-slate-200 text-sm sm:text-lg max-w-3xl mt-2">
            Empowering young minds in Behsuma, Meerut with global outlook,
            scientific curiosity, and timeless Indian values —{" "}
            <strong className="text-amber-300">{settings.motto}</strong>.
          </p>
        </div>
      </section>

      {/* Legacy & Campus Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <Reveal direction="left" className="lg:col-span-6">
          <div className="relative rounded-3xl overflow-hidden shadow-glass border border-slate-200">
            <img
              src="/images/hero-campus.jpg"
              alt="Ambition International School Campus"
              className="w-full h-72 sm:h-96 object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-brand-navy/90 backdrop-blur-sm text-white px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold">
              CBSE Affiliation No: 2132294 • Est. 2013
            </div>
          </div>
        </Reveal>

        <Reveal direction="right" className="lg:col-span-6 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
            Our Heritage
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy">
            Nurturing Leaders Under Shanti Vidya Educational &amp; Social Welfare Society
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Established in 2013 on the Meerut-Bijnor Road in Behsuma, Ambition
            International School is a co-educational Senior Secondary English-medium
            day school affiliated to the Central Board of Secondary Education
            (CBSE), New Delhi.
          </p>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Our campus blends modern smart digital classrooms, well-equipped
            science, mathematics, and computer laboratories, a central reading
            library, and lush sports grounds to nurture every student&apos;s
            intellectual, physical, and creative potential.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="bg-brand-ice rounded-2xl p-4 border border-slate-200">
              <div className="flex items-center gap-2 font-display font-bold text-brand-navy mb-1">
                <Eye className="w-4 h-4 text-brand-blue" /> Our Vision
              </div>
              <p className="text-xs sm:text-sm text-slate-600">
                To ignite lifelong curiosity and build confident, compassionate
                global citizens rooted in integrity.
              </p>
            </div>
            <div className="bg-brand-ice rounded-2xl p-4 border border-slate-200">
              <div className="flex items-center gap-2 font-display font-bold text-brand-navy mb-1">
                <Compass className="w-4 h-4 text-brand-orange" /> Our Mission
              </div>
              <p className="text-xs sm:text-sm text-slate-600">
                To deliver accessible, futuristic CBSE education through smart
                pedagogy, labs, sports, and personal mentorship.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Principal's Desk */}
      <section className="bg-brand-ice py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="bg-white rounded-3xl border border-slate-200 shadow-glass p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-4 flex flex-col items-center text-center">
                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full p-1.5 bg-gradient-to-tr from-brand-blue via-brand-orange to-brand-amber shadow-lg">
                  <img
                    src="/ambition.jfif"
                    alt="School Crest"
                    className="w-full h-full rounded-full object-cover bg-white"
                  />
                </div>
                <h3 className="font-display font-bold text-lg text-brand-navy mt-4">
                  {settings.principalName}
                </h3>
                <p className="text-xs font-semibold text-brand-orange">
                  Principal ({settings.principalQualification})
                </p>
              </div>
              <div className="md:col-span-8 space-y-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-blue-50 text-brand-blue px-3 py-1 rounded-full">
                  <Sparkles className="w-3.5 h-3.5" />
                  From the Principal&apos;s Desk
                </span>
                <Quote className="w-8 h-8 text-brand-amber/60" />
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {settings.principalMessage}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mandatory Public Disclosure Summary */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16">
        <Reveal>
          <div className="flex items-center gap-2 mb-6">
            <FileCheck2 className="w-6 h-6 text-brand-blue" />
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy">
              CBSE Affiliation &amp; School Profile
            </h2>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
            <div className="divide-y divide-slate-100">
              {disclosureRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 sm:grid-cols-12 px-5 py-3.5 text-sm hover:bg-brand-ice/50 transition-colors"
                >
                  <div className="sm:col-span-5 font-semibold text-slate-600">
                    {row.label}
                  </div>
                  <div className="sm:col-span-7 font-bold text-brand-navy mt-0.5 sm:mt-0">
                    {row.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/admissions#enquiry-form"
              className="inline-flex items-center gap-2 btn-shimmer bg-gradient-to-r from-brand-orange to-brand-amber text-white font-bold px-7 py-3.5 rounded-2xl shadow-glow"
            >
              <Award className="w-5 h-5" />
              Enquire for Admission 2026–27
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

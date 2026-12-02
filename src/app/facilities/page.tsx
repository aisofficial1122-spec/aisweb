import React from "react";
import Link from "next/link";
import {
  MonitorPlay,
  FlaskConical,
  Cpu,
  BookOpen,
  Trophy,
  Music,
  Bus,
  HeartPulse,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { LAUNCH_PAGES } from "@/lib/launchConfig";

const FACILITIES = [
  {
    title: "Smart Digital Classrooms",
    desc: "Interactive audio-visual smart boards, ergonomic furniture, and sunlit ventilation to make every lesson engaging.",
    icon: MonitorPlay,
    image: "/images/smart-class.jpg",
    color: "text-brand-blue bg-blue-50",
  },
  {
    title: "Composite Science & Math Labs",
    desc: "Dedicated Physics, Chemistry, Biology, and Mathematics activity labs stocked with modern apparatus for CBSE practicals.",
    icon: FlaskConical,
    image: "/images/science-lab.jpg",
    color: "text-brand-orange bg-orange-50",
  },
  {
    title: "Computer & IT Innovation Lab",
    desc: "High-speed workstations with modern educational software, coding modules, and practical IT instruction from Primary onwards.",
    icon: Cpu,
    image: "/images/science-lab.jpg",
    color: "text-brand-orchid bg-indigo-50",
  },
  {
    title: "Outdoor Sports & Athletics Arena",
    desc: "Lush green playground with basketball court, athletics track, cricket/football turf, and indoor games room.",
    icon: Trophy,
    image: "/images/sports-arena.jpg",
    color: "text-brand-emerald bg-emerald-50",
  },
];

const EXTRA_AMENITIES = [
  {
    title: "Central Reading Library",
    desc: "Rich collection of CBSE reference books, encyclopedias, storybooks, and newspapers.",
    icon: BookOpen,
  },
  {
    title: "Music, Dance & Art Studio",
    desc: "Dedicated creative spaces for vocal/instrumental music, classical & folk dance, and fine arts.",
    icon: Music,
  },
  {
    title: "Safe School Transport",
    desc: "Well-maintained buses covering Behsuma, Mawana, Hastinapur, and Meerut-Bijnor Road routes.",
    icon: Bus,
  },
  {
    title: "Health Check-up & Medical Room",
    desc: "First-aid infirmary and regular periodic health, dental, and vision check-up camps.",
    icon: HeartPulse,
  },
  {
    title: "24x7 CCTV & Campus Security",
    desc: "Verified support staff, gated campus entry logs, and CCTV surveillance across corridors.",
    icon: ShieldCheck,
  },
];

export default function FacilitiesPage() {
  if (!LAUNCH_PAGES.facilities) {
    return <div className="min-h-[75vh] bg-white" />;
  }
  return (
    <div className="pb-12">
      <section className="bg-gradient-to-r from-brand-navy to-brand-blue text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/15 text-amber-300 px-3.5 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            Campus Infrastructure
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl mt-3">
            Facilities &amp; Campus Life
          </h1>
          <p className="text-slate-200 text-sm sm:text-lg max-w-3xl mt-2">
            Every corner of Ambition International School is thoughtfully built
            to inspire learning, creativity, fitness, and student safety.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {FACILITIES.map((fac, idx) => {
            const Icon = fac.icon;
            return (
              <Reveal key={fac.title} delayMs={idx * 70}>
                <div className="card-lift bg-white rounded-3xl border border-slate-200 overflow-hidden h-full flex flex-col">
                  <div className="h-56 sm:h-64 overflow-hidden bg-slate-100">
                    <img
                      src={fac.image}
                      alt={fac.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 space-y-3 flex-1">
                    <div
                      className={`w-11 h-11 rounded-2xl inline-flex items-center justify-center ${fac.color}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h2 className="font-display font-bold text-xl text-brand-navy">
                      {fac.title}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {fac.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-brand-ice py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-brand-navy text-center mb-8">
              Essential Student Amenities
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {EXTRA_AMENITIES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 60}>
                  <div className="card-lift bg-white rounded-2xl p-5 border border-slate-200 flex items-start gap-4 h-full">
                    <div className="w-11 h-11 rounded-xl bg-brand-navy text-amber-300 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-base text-brand-navy">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 btn-shimmer bg-gradient-to-r from-brand-orange to-brand-amber text-white font-bold px-7 py-3.5 rounded-2xl shadow-glow"
            >
              Book a Campus Tour
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

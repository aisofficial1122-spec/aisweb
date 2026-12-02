import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  CalendarDays,
  FlaskConical,
  GraduationCap,
  MapPin,
  MonitorPlay,
  Pin,
  Sparkles,
  Users,
} from "lucide-react";
import { getEvents, getNotices, getSettings } from "@/lib/db";
import { LAUNCH_PAGES } from "@/lib/launchConfig";
import { EditorialStat, Reveal } from "@/components/Reveal";
import { OverlakeHero } from "@/components/OverlakeHero";
import { CampusExplorer } from "@/components/CampusExplorer";
import { TestimonialSpotlight } from "@/components/TestimonialSpotlight";

export const dynamic = "force-dynamic";

const ARCHED_FEATURES = [
  {
    title: "Smart Digital Classrooms",
    subtitle: "Interactive Visual Learning",
    desc: "Audio-visual smart boards and interactive CBSE modules turn every topic into an engaging, memorable classroom experience.",
    image: "/images/smart-class.jpg",
    href: LAUNCH_PAGES.facilities ? "/facilities" : "/academics",
    archClass: "rounded-tr-[140px] rounded-tl-3xl",
  },
  {
    title: "Science, Robotics & IT Labs",
    subtitle: "Hands-On Discovery",
    desc: "Dedicated Physics, Chemistry, Biology, Math, and Computer labs equip students with practical curiosity from Primary to Class XII.",
    image: "/images/science-lab.jpg",
    href: "/academics",
    archClass: "rounded-t-[160px]",
  },
  {
    title: "Sports & Holistic Growth",
    subtitle: "Beyond Textbooks",
    desc: "Expansive outdoor playgrounds, athletics tracks, basketball, music, and dance nurture teamwork, fitness, and confidence.",
    image: "/images/sports-arena.jpg",
    href: LAUNCH_PAGES.gallery ? "/gallery" : "/about",
    archClass: "rounded-tl-[140px] rounded-tr-3xl",
  },
];

const BADGE_COLORS: Record<string, string> = {
  Urgent: "bg-red-100 text-red-700",
  Admission: "bg-orange-100 text-orange-700",
  Exam: "bg-indigo-100 text-indigo-700",
  Holiday: "bg-emerald-100 text-emerald-700",
  Event: "bg-purple-100 text-purple-700",
  General: "bg-blue-100 text-blue-700",
};

export default async function HomePage() {
  const [settings, notices, events] = await Promise.all([
    getSettings(),
    getNotices(),
    getEvents(),
  ]);

  const topNotices = notices.slice(0, 4);
  const topEvents = events.slice(0, 3);

  return (
    <div className="bg-brand-cream">
      {/* 1. OVERLAKE-STYLE ASYMMETRIC PHOTO-FIRST HERO */}
      <OverlakeHero
        admissionOpen={settings.admissionBannerOpen}
        admissionLabel={settings.admissionSessionLabel}
      />

      {/* 2. ABOUT AMBITION — CLEAN EDITORIAL PHOTO COLLAGE */}
      <section className="bg-brand-cream py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10 sm:space-y-12">
          <Reveal>
            <div className="max-w-3xl space-y-3">
              <div className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                About Ambition
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl text-brand-navy leading-[1.15]">
                We&apos;re a school where curiosity thrives, connections deepen,
                and character flourishes.
              </h2>
            </div>
          </Reveal>

          {/* Spacious 3-Photo Editorial Grid (Minimal text, big photos) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            <Reveal className="md:col-span-6">
              <Link
                href="/academics"
                className="group relative block rounded-3xl overflow-hidden shadow-card aspect-[4/3] md:h-full md:aspect-auto md:min-h-[340px] bg-slate-200"
              >
                <img
                  src="/images/students-library.jpg"
                  alt="Students collaborating in school library"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white flex items-center justify-between">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-amber-300 font-bold">
                      Nursery – Class XII
                    </div>
                    <div className="font-serif text-lg sm:text-xl">
                      CBSE Academic Excellence
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-amber-300 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </Reveal>

            <Reveal delayMs={80} className="md:col-span-3">
              <Link
                href={LAUNCH_PAGES.facilities ? "/facilities" : "/academics"}
                className="group relative block rounded-3xl overflow-hidden shadow-card aspect-[4/3] md:h-full md:aspect-auto md:min-h-[340px] bg-slate-200"
              >
                <img
                  src="/images/smart-class.jpg"
                  alt="Smart Digital Classrooms"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-[11px] uppercase tracking-wider text-amber-300 font-bold">
                    Digital Learning
                  </div>
                  <div className="font-serif text-lg">Smart Classrooms</div>
                </div>
              </Link>
            </Reveal>

            <Reveal delayMs={160} className="md:col-span-3">
              <Link
                href={LAUNCH_PAGES.gallery ? "/gallery" : "/about"}
                className="group relative block rounded-3xl overflow-hidden shadow-card aspect-[4/3] md:h-full md:aspect-auto md:min-h-[340px] bg-slate-200"
              >
                <img
                  src="/images/sports-arena.jpg"
                  alt="Outdoor Sports Playground"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-[11px] uppercase tracking-wider text-amber-300 font-bold">
                    Athletics &amp; Clubs
                  </div>
                  <div className="font-serif text-lg">Sports &amp; Growth</div>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. AMBITION AT A GLANCE — 2x2 GIANT SERIF STATS + SCHOOL CREST */}
      <section className="bg-brand-mint py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="space-y-4">
            <div className="text-xs sm:text-sm font-serif text-brand-orange tracking-wide">
              A Bird&apos;s Eye View of Ambition
            </div>
            <div className="border-t border-dashed border-brand-navy/20" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
              <EditorialStat
                value={13}
                suffix="+"
                label="Years of nurturing confident CBSE learners in Behsuma since 2013"
                iconBg="bg-brand-orange"
                icon={<Award className="w-4 h-4" />}
              />
              <EditorialStat
                value={12}
                suffix=""
                label="Grades from Nursery to Class XII across Science, Commerce & Humanities"
                iconBg="bg-sky-500"
                icon={<GraduationCap className="w-4 h-4" />}
              />
              <EditorialStat
                value={30}
                suffix="+"
                label="Smart digital classrooms, Composite Science, Math & IT labs"
                iconBg="bg-brand-amber"
                icon={<MonitorPlay className="w-4 h-4" />}
              />
              <EditorialStat
                value={100}
                suffix="%"
                label="Focus on conceptual clarity, student safety & holistic values"
                iconBg="bg-brand-emerald"
                icon={<Users className="w-4 h-4" />}
              />
            </div>

            {/* Right Emblem / Crest Artwork (Overlake Owl Circle Equivalent) */}
            <Reveal direction="right" className="lg:col-span-4 flex justify-center">
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-gradient-to-br from-emerald-500/20 via-sky-500/20 to-amber-400/25 flex items-center justify-center p-5">
                <div className="w-full h-full rounded-full bg-white p-2 shadow-glass border-4 border-white overflow-hidden">
                  <img
                    src="/ambition.jfif"
                    alt="Ambition International School Crest"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE CAMPUS & CONNECTIVITY MAP */}
      <CampusExplorer />

      {/* 5. OUR CAMPUS — SPLIT PHOTO & EDITORIAL STORY */}
      <section className="bg-brand-cream pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <Reveal direction="left" className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-card aspect-[4/3] bg-slate-200">
              <img
                src="/images/hero-campus.jpg"
                alt="Ambition International School Main Campus"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </Reveal>

          <Reveal direction="right" className="lg:col-span-6 space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-brand-orange">
              Our Campus
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-navy leading-tight">
              A vibrant campus where smart classrooms meet open green grounds.
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Set along Meerut–Bijnor Road in Behsuma, our English-medium CBSE
              campus offers sunlit classrooms, hands-on laboratories, a central
              library, and open playfields so learning thrives indoors and out.
            </p>
            <div className="pt-2">
              <Link
                href={LAUNCH_PAGES.facilities ? "/facilities" : "/about"}
                className="inline-flex items-center gap-2 font-semibold text-sm text-brand-blue hover:text-brand-orange transition-colors"
              >
                {LAUNCH_PAGES.facilities ? "Explore All Facilities" : "Read About Our Campus"}{" "}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. ONLY AT AMBITION — ARCHED PHOTO FEATURE CARDS (Overlake Style) */}
      <section className="bg-brand-cream pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <div className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                Only at Ambition
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl text-brand-navy leading-tight">
                Where dynamic, authentic experiences shape tomorrow&apos;s
                leaders.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {ARCHED_FEATURES.map((feat, i) => (
              <Reveal key={feat.title} delayMs={i * 80}>
                <Link
                  href={feat.href}
                  className="group block relative pb-6"
                >
                  <div
                    className={`overflow-hidden ${feat.archClass} aspect-[4/3] bg-slate-200 shadow-card`}
                  >
                    <img
                      src={feat.image}
                      alt={feat.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  <div className="relative -mt-10 mx-3 sm:mx-4 bg-white rounded-2xl p-5 shadow-glass border border-slate-100 space-y-1.5">
                    <h3 className="font-serif text-xl text-brand-navy group-hover:text-brand-blue transition-colors">
                      {feat.title}
                    </h3>
                    <div className="text-xs font-bold text-brand-orange">
                      {feat.subtitle}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                      {feat.desc}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLEAN DYNAMIC NOTICE BOARD & UPCOMING EVENTS (Only when Notices are launched) */}
      {LAUNCH_PAGES.notices && (
        <section className="bg-white py-14 sm:py-20 border-t border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-brand-orange flex items-center gap-1.5">
                <Bell className="w-3.5 h-3.5" />
                School Updates
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl text-brand-navy mt-1">
                Notice Board &amp; Upcoming Events
              </h2>
            </div>
            <Link
              href="/notices"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:text-brand-orange"
            >
              View Notice Board <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Notices: Empty clean state until Admin posts */}
            <div className="lg:col-span-7">
              {topNotices.length === 0 ? (
                <div className="rounded-3xl bg-brand-cream border border-slate-200/80 p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="font-serif text-lg text-brand-navy">
                      No new notices published right now.
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600">
                      Official circulars &amp; updates published from the Admin
                      Portal will appear here immediately.
                    </p>
                  </div>
                  <Link
                    href="/admin"
                    className="shrink-0 text-xs font-bold text-brand-blue bg-white border border-slate-200 px-4 py-2 rounded-full hover:border-brand-blue"
                  >
                    Admin Login
                  </Link>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {topNotices.map((n) => (
                    <div
                      key={n.id}
                      className="card-lift bg-brand-cream/70 rounded-2xl border border-slate-200/80 p-4 sm:p-5 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={`font-bold px-2.5 py-0.5 rounded-full ${
                            BADGE_COLORS[n.category] ?? BADGE_COLORS.General
                          }`}
                        >
                          {n.category}
                        </span>
                        {n.pinned && (
                          <span className="inline-flex items-center gap-1 font-bold text-brand-crimson">
                            <Pin className="w-3 h-3" /> Pinned
                          </span>
                        )}
                        <span className="text-slate-400">{n.date}</span>
                      </div>
                      <h3 className="font-serif text-lg text-brand-navy">
                        {n.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-2">
                        {n.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Upcoming Events Column */}
            <div className="lg:col-span-5 space-y-3">
              {topEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="bg-brand-mint/70 rounded-2xl border border-slate-200/70 p-4 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[11px] font-bold text-brand-orange uppercase tracking-wider">
                      <CalendarDays className="w-3.5 h-3.5" />
                      <span>{evt.date}</span>
                      <span>•</span>
                      <span>{evt.tag}</span>
                    </div>
                    <div className="font-serif text-base text-brand-navy">
                      {evt.title}
                    </div>
                    <div className="text-xs text-slate-600 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                      <span>
                        {evt.venue} • {evt.time}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      )}

      {/* 8. SPLIT BLUE TESTIMONIAL & GALLERY SPOTLIGHT (Overlake Bottom Band) */}
      <TestimonialSpotlight />

      {/* 9. CLEAN ADMISSIONS CTA */}
      <section className="bg-brand-cream py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <div className="text-xs font-bold uppercase tracking-widest text-brand-orange">
            Admissions Open 2026–27
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-brand-navy leading-tight">
            Come see Ambition International School in person.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            Visit our campus on Meerut–Bijnor Road, Behsuma or submit an online
            admission enquiry in under a minute.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/admissions#enquiry-form"
              className="w-full sm:w-auto btn-shimmer bg-brand-amber hover:bg-amber-400 text-brand-navy font-bold px-8 py-3.5 rounded-full inline-flex items-center justify-center gap-2 shadow-glow"
            >
              <Sparkles className="w-4 h-4" />
              Apply / Enquire Online
            </Link>
            <Link
              href={LAUNCH_PAGES.contact ? "/contact" : "/about"}
              className="w-full sm:w-auto bg-white hover:bg-slate-50 border border-slate-300 text-brand-navy font-semibold px-7 py-3.5 rounded-full inline-flex items-center justify-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-brand-blue" />
              {LAUNCH_PAGES.contact ? "Schedule a Campus Tour" : "Explore School Profile"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

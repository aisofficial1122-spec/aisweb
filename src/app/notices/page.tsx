import React from "react";
import { Bell, CalendarDays, MapPin } from "lucide-react";
import { getEvents, getNotices } from "@/lib/db";
import { NoticesBoardClient } from "@/components/NoticesBoardClient";
import { LAUNCH_PAGES } from "@/lib/launchConfig";

export const dynamic = "force-dynamic";

export default async function NoticesPage() {
  if (!LAUNCH_PAGES.notices) {
    return <div className="min-h-[75vh] bg-white" />;
  }
  const [notices, events] = await Promise.all([getNotices(), getEvents()]);

  return (
    <div className="pb-12">
      <section className="bg-gradient-to-r from-brand-navy to-brand-blue text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/15 text-amber-300 px-3.5 py-1 rounded-full">
            <Bell className="w-3.5 h-3.5" />
            Official School Circulars
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl mt-3">
            Notice Board &amp; Events
          </h1>
          <p className="text-slate-200 text-sm sm:text-lg max-w-3xl mt-2">
            Stay updated with real-time school circulars, exam dates, holiday
            announcements, and upcoming campus events.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8">
          <NoticesBoardClient notices={notices} />
        </div>

        <aside id="events" className="lg:col-span-4 space-y-4">
          <div className="bg-brand-ice rounded-3xl border border-slate-200 p-6 space-y-4">
            <h2 className="font-display font-bold text-xl text-brand-navy flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-brand-orange" />
              Upcoming Events
            </h2>
            {events.length === 0 ? (
              <p className="text-sm text-slate-500">
                No upcoming events scheduled right now.
              </p>
            ) : (
              <div className="space-y-3.5">
                {events.map((evt) => (
                  <div
                    key={evt.id}
                    className="bg-white rounded-2xl p-4 border border-slate-200 space-y-1.5 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold bg-orange-100 text-brand-orange px-2.5 py-0.5 rounded-full">
                        {evt.tag}
                      </span>
                      <span className="text-xs font-bold text-brand-blue">
                        {evt.date}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-base text-brand-navy">
                      {evt.title}
                    </h3>
                    <p className="text-xs text-slate-600">{evt.description}</p>
                    <div className="text-xs text-slate-500 flex items-center gap-1 pt-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                      <span>
                        {evt.venue} • {evt.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </section>
    </div>
  );
}

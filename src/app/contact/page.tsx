import React from "react";
import { MapPin, Phone, Mail, Clock, Navigation } from "lucide-react";
import { getSettings } from "@/lib/db";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { LAUNCH_PAGES } from "@/lib/launchConfig";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  if (!LAUNCH_PAGES.contact) {
    return <div className="min-h-[75vh] bg-white" />;
  }
  const settings = await getSettings();

  return (
    <div className="pb-12">
      <section className="bg-gradient-to-r from-brand-navy to-brand-blue text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/15 text-amber-300 px-3.5 py-1 rounded-full">
            <MapPin className="w-3.5 h-3.5" />
            Behsuma, Meerut
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl mt-3">
            Contact &amp; Visit Us
          </h1>
          <p className="text-slate-200 text-sm sm:text-lg max-w-3xl mt-2">
            We welcome parents and families to visit our campus on
            Meerut-Bijnor Road, Behsuma or message us online.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <Reveal direction="left" className="lg:col-span-5 space-y-5">
          {[
            {
              title: "Campus Address",
              value: settings.address,
              icon: MapPin,
              color: "bg-blue-50 text-brand-blue",
            },
            {
              title: "Phone Numbers",
              value: `${settings.phonePrimary} / ${settings.phoneSecondary}`,
              icon: Phone,
              color: "bg-orange-50 text-brand-orange",
            },
            {
              title: "Email Address",
              value: settings.email,
              icon: Mail,
              color: "bg-indigo-50 text-brand-orchid",
            },
            {
              title: "School Office Timings",
              value: settings.officeHours,
              icon: Clock,
              color: "bg-emerald-50 text-brand-emerald",
            },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.title}
                className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex items-start gap-4 shadow-sm"
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${c.color}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {c.title}
                  </div>
                  <div className="font-semibold text-sm sm:text-base text-brand-navy mt-0.5">
                    {c.value}
                  </div>
                </div>
              </div>
            );
          })}

          <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-card bg-white">
            <div className="px-4 py-3 bg-brand-ice border-b border-slate-200 flex items-center justify-between text-xs font-bold text-brand-navy">
              <span className="flex items-center gap-1.5">
                <Navigation className="w-4 h-4 text-brand-orange" />
                Campus Location Map
              </span>
              <a
                href="https://maps.google.com/?q=Ambition+International+School+Behsuma+Meerut"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-blue underline"
              >
                Open in Maps
              </a>
            </div>
            <iframe
              title="Ambition International School Behsuma Map"
              src="https://www.google.com/maps?q=Ambition+International+School+Behsuma+Meerut&output=embed"
              className="w-full h-56 border-0"
              loading="lazy"
            />
          </div>
        </Reveal>

        <Reveal direction="right" className="lg:col-span-7">
          <EnquiryForm
            mode="contact"
            title="Send Us a Message"
            subtitle="Have a question about admissions, school transport, or documents? Write to our office."
          />
        </Reveal>
      </section>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  LogIn,
  Award,
  ArrowUpRight,
} from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { LAUNCH_PAGES } from "@/lib/launchConfig";

export function Footer({ settings }: { settings: SiteSettings }) {
  const quickLinks = [
    { href: "/", label: "Home", enabled: LAUNCH_PAGES.home },
    { href: "/about", label: "About & Principal's Desk", enabled: LAUNCH_PAGES.about },
    { href: "/academics", label: "CBSE Academics & Wings", enabled: LAUNCH_PAGES.academics },
    { href: "/admissions", label: "Admissions 2026–27", enabled: LAUNCH_PAGES.admissions },
    { href: "/facilities", label: "Smart Campus & Labs", enabled: LAUNCH_PAGES.facilities },
  ].filter((i) => i.enabled);

  const portalLinks = [
    { href: "/notices", label: "Notice Board & Circulars", enabled: LAUNCH_PAGES.notices },
    { href: "/gallery", label: "Campus Photo Gallery", enabled: LAUNCH_PAGES.gallery },
    { href: "/contact", label: "Contact & Route Map", enabled: LAUNCH_PAGES.contact },
    { href: "/admissions#enquiry-form", label: "Online Enquiry Form", enabled: LAUNCH_PAGES.admissions },
  ].filter((i) => i.enabled);

  return (
    <footer className="relative bg-brand-navy text-slate-200 pb-20 lg:pb-0">
      {/* Decorative Wave Divider */}
      <div className="overflow-hidden leading-none -mt-1">
        <svg
          viewBox="0 0 1440 70"
          className="w-full h-10 sm:h-14 fill-brand-cream bg-brand-navy"
          preserveAspectRatio="none"
        >
          <path d="M0,40 C360,90 1080,-10 1440,40 L1440,0 L0,0 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
        {/* Column 1: Crest & Identity */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/ambition.jfif"
              alt="Ambition International School Logo"
              className="w-14 h-14 rounded-full bg-white p-0.5 object-cover shadow-md"
            />
            <div>
              <h3 className="font-display font-bold text-lg text-white leading-tight">
                {settings.schoolName}
              </h3>
              <p className="text-xs text-amber-300 font-semibold">
                {settings.motto}
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            A CBSE Senior Secondary English-medium institution established in
            2013 under Shanti Vidya Educational &amp; Social Welfare Society,
            nurturing confident, future-ready learners.
          </p>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-xl px-3 py-2 text-xs font-semibold text-amber-200">
            <Award className="w-4 h-4 text-brand-amber shrink-0" />
            CBSE Aff. No: 2132294 | UDISE: 09071201313
          </div>
        </div>

        {/* Column 2: Explore Links */}
        <div>
          <h4 className="font-display font-bold text-white text-base mb-4">
            Quick Navigation
          </h4>
          <ul className="space-y-2.5 text-sm">
            {quickLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-slate-300 hover:text-brand-amber transition-colors inline-flex items-center gap-1.5"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-brand-orange" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Portals */}
        <div>
          <h4 className="font-display font-bold text-white text-base mb-4">
            Admissions &amp; Portal
          </h4>
          <ul className="space-y-2.5 text-sm">
            {portalLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-slate-300 hover:text-brand-amber transition-colors inline-flex items-center gap-1.5"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-brand-orange" />
                  {item.label}
                </Link>
              </li>
            ))}
            {LAUNCH_PAGES.admin && (
              <li className="pt-2">
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 bg-brand-orange hover:bg-orange-500 text-white font-semibold px-4 py-2 rounded-xl text-xs transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  Login
                </Link>
              </li>
            )}
          </ul>
        </div>

        {/* Column 4: Contact Info */}
        <div>
          <h4 className="font-display font-bold text-white text-base mb-4">
            Campus Contact
          </h4>
          <ul className="space-y-3 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-brand-amber shrink-0 mt-1" />
              <span>{settings.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-brand-amber shrink-0" />
              <a
                href={`tel:${settings.phonePrimary.replace(/\s+/g, "")}`}
                className="hover:text-white"
              >
                {settings.phonePrimary}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-brand-amber shrink-0" />
              <a href={`mailto:${settings.email}`} className="hover:text-white">
                {settings.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-brand-amber shrink-0 mt-1" />
              <span>{settings.officeHours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} {settings.schoolName}, Behsuma,
            Meerut. All rights reserved.
          </div>
          <div>Managed by Shanti Vidya Educational &amp; Social Welfare Society</div>
        </div>
      </div>
    </footer>
  );
}

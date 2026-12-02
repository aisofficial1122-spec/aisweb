"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  LogIn,
  ChevronRight,
  GraduationCap,
  CalendarDays,
  Images,
  Bell,
  Building2,
  MapPin,
} from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { LAUNCH_PAGES } from "@/lib/launchConfig";

const ALL_UTILITY_LINKS = [
  { href: "/notices", label: "Notices", icon: Bell, enabled: LAUNCH_PAGES.notices },
  { href: "/facilities", label: "Campus", icon: Building2, enabled: LAUNCH_PAGES.facilities },
  { href: "/gallery", label: "Gallery", icon: Images, enabled: LAUNCH_PAGES.gallery },
  { href: "/admissions", label: "Apply", icon: GraduationCap, enabled: LAUNCH_PAGES.admissions },
  { href: "/contact", label: "Contact", icon: MapPin, enabled: LAUNCH_PAGES.contact },
];

const ALL_MAIN_LINKS = [
  { href: "/", label: "Home", enabled: LAUNCH_PAGES.home },
  { href: "/about", label: "About Us", enabled: LAUNCH_PAGES.about },
  { href: "/academics", label: "Academics", enabled: LAUNCH_PAGES.academics },
  { href: "/admissions", label: "Admissions", enabled: LAUNCH_PAGES.admissions },
  { href: "/facilities", label: "Campus Life", enabled: LAUNCH_PAGES.facilities },
];

const ALL_DRAWER_LINKS = [
  { href: "/", label: "Home", enabled: LAUNCH_PAGES.home },
  { href: "/about", label: "About Us", enabled: LAUNCH_PAGES.about },
  { href: "/academics", label: "Academics", enabled: LAUNCH_PAGES.academics },
  { href: "/admissions", label: "Admissions", enabled: LAUNCH_PAGES.admissions },
  { href: "/facilities", label: "Facilities & Campus", enabled: LAUNCH_PAGES.facilities },
  { href: "/notices", label: "Notices & Events", enabled: LAUNCH_PAGES.notices },
  { href: "/gallery", label: "Photo Gallery", enabled: LAUNCH_PAGES.gallery },
  { href: "/contact", label: "Contact Us", enabled: LAUNCH_PAGES.contact },
];

export function Navbar({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const utilityLinks = ALL_UTILITY_LINKS.filter((l) => l.enabled);
  const mainLinks = ALL_MAIN_LINKS.filter((l) => l.enabled);
  const drawerLinks = ALL_DRAWER_LINKS.filter((l) => l.enabled);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Clean Top Utility Strip */}
      <div className="bg-[#061A42] text-slate-200 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-9 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 truncate">
            <span className="font-semibold text-amber-300 shrink-0">
              CBSE Aff. 2132294
            </span>
            <span className="hidden sm:inline text-slate-400">•</span>
            <span className="hidden sm:inline truncate text-slate-300">
              Meerut-Bijnor Road, Behsuma
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden md:flex items-center gap-4">
              {utilityLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center gap-1 hover:text-amber-300 transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5 opacity-80" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
            {LAUNCH_PAGES.admin && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-1 text-amber-300 hover:text-white font-semibold transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Clean Brand Navbar */}
      <header
        className={`sticky top-0 z-40 bg-brand-navy text-white transition-all duration-300 border-b border-white/10 ${
          scrolled ? "shadow-glass py-2.5" : "py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 flex items-center justify-between gap-4">
          {/* Crest + School Name */}
          <Link href="/" className="flex items-center gap-3 group min-w-0">
            <div className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full p-0.5 bg-white shadow-sm group-hover:scale-105 transition-transform">
              <img
                src="/ambition.jfif"
                alt="Ambition International School Logo"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div className="min-w-0">
              <div className="font-serif font-bold text-sm sm:text-xl text-white leading-tight truncate">
                Ambition International School
              </div>
              <div className="text-[10px] sm:text-xs text-amber-200/90 tracking-wide truncate">
                Knowledge Beyond Boundaries • Est. 2013
              </div>
            </div>
          </Link>

          {/* Desktop Clean Links + Amber Menu/Inquire Pill */}
          <div className="flex items-center gap-2 sm:gap-6 shrink-0">
            <nav className="hidden lg:flex items-center gap-6">
              {mainLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-sm font-medium transition-colors ${
                      active
                        ? "text-brand-amber"
                        : "text-slate-100 hover:text-brand-amber"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/admissions#enquiry-form"
              className="hidden sm:inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-full transition-colors"
            >
              <CalendarDays className="w-4 h-4 text-brand-amber" />
              Inquire
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex items-center gap-2 bg-brand-amber hover:bg-amber-400 text-brand-navy font-bold text-xs sm:text-sm px-4 py-2 rounded-full shadow-sm active:scale-95 transition-all"
            >
              <span>Menu</span>
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Height Drawer Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-brand-navy/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative ml-auto w-[88%] max-w-sm bg-brand-cream h-full shadow-2xl flex flex-col overflow-y-auto animate-slide-up">
            <div className="p-5 bg-brand-navy text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src="/ambition.jfif"
                  alt="AIS Crest"
                  className="w-10 h-10 rounded-full bg-white p-0.5 object-cover"
                />
                <div>
                  <div className="font-serif font-bold text-base leading-tight">
                    Ambition International
                  </div>
                  <div className="text-[11px] text-amber-300">
                    CBSE Aff. 2132294
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 flex-1 space-y-1.5">
              {drawerLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl font-semibold text-base transition-colors ${
                      active
                        ? "bg-brand-navy text-white shadow-sm"
                        : "text-brand-navy hover:bg-white"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight
                      className={`w-4 h-4 ${
                        active ? "text-brand-amber" : "text-slate-400"
                      }`}
                    />
                  </Link>
                );
              })}

              <div className="pt-4 mt-4 border-t border-slate-200 space-y-2.5">
                <Link
                  href="/admissions#enquiry-form"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-brand-amber text-brand-navy font-bold shadow-sm"
                >
                  <GraduationCap className="w-5 h-5" />
                  Apply / Admission Enquiry
                </Link>
                {LAUNCH_PAGES.admin && (
                  <Link
                    href="/admin"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-brand-navy text-white font-semibold"
                  >
                    <LogIn className="w-5 h-5 text-amber-300" />
                    Login
                  </Link>
                )}
              </div>
            </div>

            <div className="p-4 bg-white border-t border-slate-200 text-xs text-slate-600 space-y-1">
              <div className="font-semibold text-brand-navy flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-brand-orange" />
                {settings.phonePrimary}
              </div>
              <div>{settings.address}</div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

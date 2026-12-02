"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUp, Phone, GraduationCap, BookOpen, LogIn } from "lucide-react";

export function GlobalChrome({ phonePrimary }: { phonePrimary: string }) {
  const [showPreloader, setShowPreloader] = useState(false);
  const [fadePreloader, setFadePreloader] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Animation 1: Fast Crest Preloader on first visit in session
  useEffect(() => {
    try {
      if (!sessionStorage.getItem("ais_intro_seen")) {
        setShowPreloader(true);
        const t1 = setTimeout(() => setFadePreloader(true), 420);
        const t2 = setTimeout(() => {
          setShowPreloader(false);
          sessionStorage.setItem("ais_intro_seen", "1");
        }, 720);
        return () => {
          clearTimeout(t1);
          clearTimeout(t2);
        };
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Animation 14: Scroll-to-Top Progress Ring
  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min((window.scrollY / docHeight) * 100, 100) : 0;
      setScrollPct(pct);
      setShowTopBtn(window.scrollY > 280);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (scrollPct / 100) * circumference;

  return (
    <>
      {showPreloader && (
        <div
          className={`fixed inset-0 z-[100] bg-brand-navy flex flex-col items-center justify-center transition-opacity duration-300 ${
            fadePreloader ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <div className="animate-crest flex flex-col items-center gap-3">
            <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-brand-orange via-brand-amber to-brand-sky shadow-2xl">
              <img
                src="/ambition.jfif"
                alt="Ambition International School"
                className="w-full h-full rounded-full object-cover bg-white"
              />
            </div>
            <div className="text-white font-display font-bold text-lg tracking-wide">
              Ambition International School
            </div>
            <div className="text-amber-300 text-xs uppercase tracking-widest">
              Knowledge Beyond Boundaries
            </div>
          </div>
        </div>
      )}

      {/* Scroll-to-Top Circular Progress Ring */}
      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-30 w-12 h-12 rounded-full bg-white shadow-glass flex items-center justify-center group hover:scale-105 transition-transform"
        >
          <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48">
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="3"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="#f97316"
              strokeWidth="3"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />
          </svg>
          <ArrowUp className="w-4 h-4 text-brand-navy absolute group-hover:-translate-y-0.5 transition-transform" />
        </button>
      )}

      {/* Mobile Sticky Quick-Action Dock */}
      <div className="fixed bottom-0 inset-x-0 z-30 lg:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-8px_24px_rgba(9,36,90,0.08)]">
        <div className="grid grid-cols-4 h-16 text-[11px] font-semibold">
          <a
            href={`tel:${phonePrimary.replace(/\s+/g, "")}`}
            className="flex flex-col items-center justify-center gap-1 text-brand-navy active:bg-slate-100"
          >
            <Phone className="w-4 h-4 text-brand-blue" />
            <span>Call</span>
          </a>
          <Link
            href="/academics"
            className="flex flex-col items-center justify-center gap-1 text-brand-navy active:bg-slate-100"
          >
            <BookOpen className="w-4 h-4 text-brand-crimson" />
            <span>Academics</span>
          </Link>
          <Link
            href="/admissions#enquiry-form"
            className="flex flex-col items-center justify-center gap-1 bg-gradient-to-r from-brand-orange to-brand-amber text-white font-bold"
          >
            <GraduationCap className="w-4 h-4" />
            <span>Enquire</span>
          </Link>
          <Link
            href="/admin"
            className="flex flex-col items-center justify-center gap-1 text-brand-navy active:bg-slate-100"
          >
            <LogIn className="w-4 h-4 text-brand-orchid" />
            <span>Login</span>
          </Link>
        </div>
      </div>
    </>
  );
}

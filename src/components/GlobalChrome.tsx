"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function GlobalChrome() {
  const [showPreloader, setShowPreloader] = useState(false);
  const [fadePreloader, setFadePreloader] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Animation 1: Crest Preloader on first visit in session (8 seconds)
  useEffect(() => {
    try {
      if (!sessionStorage.getItem("ais_intro_seen")) {
        setShowPreloader(true);
        const t1 = setTimeout(() => setFadePreloader(true), 7600);
        const t2 = setTimeout(() => {
          setShowPreloader(false);
          sessionStorage.setItem("ais_intro_seen", "1");
        }, 8000);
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
          className={`fixed inset-0 z-[100] bg-brand-navy flex flex-col items-center justify-center transition-opacity duration-400 ${
            fadePreloader ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <div className="animate-crest flex flex-col items-center gap-3 px-6 text-center">
            <div className="relative">
              <span className="absolute inset-0 rounded-full bg-brand-amber/40 animate-pulse-ring" />
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1 bg-gradient-to-tr from-brand-orange via-brand-amber to-brand-sky shadow-2xl">
                <img
                  src="/ambition.jfif"
                  alt="Ambition International School"
                  className="w-full h-full rounded-full object-cover bg-white"
                />
              </div>
            </div>
            <div className="text-white font-display font-bold text-lg sm:text-xl tracking-wide mt-1">
              Ambition International School
            </div>
            <div className="text-amber-300 text-xs uppercase tracking-widest">
              Knowledge Beyond Boundaries
            </div>
            <div className="w-40 h-1 rounded-full bg-white/15 overflow-hidden mt-2">
              <div
                className="h-full bg-gradient-to-r from-brand-orange to-brand-amber rounded-full transition-all ease-linear"
                style={{
                  width: fadePreloader ? "100%" : "0%",
                  animation: "preloaderProgress 7.6s linear forwards",
                }}
              />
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
          className="fixed bottom-5 sm:bottom-6 right-4 sm:right-6 z-30 w-12 h-12 rounded-full bg-white shadow-glass flex items-center justify-center group hover:scale-105 transition-transform"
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
    </>
  );
}

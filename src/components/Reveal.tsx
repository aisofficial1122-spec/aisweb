"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "left" | "right";
  delayMs?: number;
}

export function Reveal({
  children,
  className = "",
  direction = "up",
  delayMs = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const baseClass =
    direction === "left"
      ? "reveal-left"
      : direction === "right"
        ? "reveal-right"
        : "reveal-on-scroll";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`${baseClass} ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

interface CountUpStatProps {
  target: number;
  suffix?: string;
  label: string;
  sublabel?: string;
  accentClass?: string;
}

export function CountUpStat({
  target,
  suffix = "+",
  label,
  sublabel,
  accentClass = "text-brand-orange",
}: CountUpStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1100;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-center sm:text-left">
      <div
        className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight ${accentClass}`}
      >
        {count}
        {suffix}
      </div>
      <div className="mt-1 text-sm font-semibold text-slate-800">{label}</div>
      {sublabel && <div className="text-xs text-slate-500">{sublabel}</div>}
    </div>
  );
}

interface EditorialStatProps {
  value: number;
  suffix?: string;
  label: string;
  iconBg: string;
  icon: React.ReactNode;
}

export function EditorialStat({
  value,
  suffix = "",
  label,
  iconBg,
  icon,
}: EditorialStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1000;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setCount(Math.round(eased * value));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex items-center gap-3">
        <span
          className={`w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm ${iconBg}`}
        >
          {icon}
        </span>
        <span className="font-serif text-4xl sm:text-6xl text-brand-navy tracking-tight">
          {count}
          {suffix}
        </span>
      </div>
      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed pl-12 max-w-[240px]">
        {label}
      </p>
    </div>
  );
}

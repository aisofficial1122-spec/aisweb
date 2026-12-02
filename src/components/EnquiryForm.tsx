"use client";

import React, { useState } from "react";
import { CheckCircle2, Send, Loader2, AlertCircle } from "lucide-react";

interface EnquiryFormProps {
  mode?: "admission" | "contact";
  compact?: boolean;
  title?: string;
  subtitle?: string;
}

const GRADES = [
  "Nursery",
  "LKG",
  "UKG",
  "Class I",
  "Class II",
  "Class III",
  "Class IV",
  "Class V",
  "Class VI",
  "Class VII",
  "Class VIII",
  "Class IX",
  "Class XI (Science)",
  "Class XI (Commerce)",
  "Class XI (Humanities)",
];

export function EnquiryForm({
  mode = "admission",
  compact = false,
  title,
  subtitle,
}: EnquiryFormProps) {
  const [studentName, setStudentName] = useState("");
  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [gradeApplying, setGradeApplying] = useState("Nursery");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorText, setErrorText] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setStatus("idle");
    setErrorText("");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: mode,
          studentName: mode === "admission" ? studentName : parentName,
          parentName,
          phone,
          email,
          gradeApplying: mode === "admission" ? gradeApplying : undefined,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorText(data.error || "Could not submit enquiry.");
      } else {
        setStatus("success");
        setStudentName("");
        setParentName("");
        setPhone("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setStatus("error");
      setErrorText("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className={`bg-white rounded-3xl border border-slate-200/80 shadow-glass ${
        compact ? "p-5 sm:p-6" : "p-6 sm:p-8"
      }`}
    >
      {(title || subtitle) && (
        <div className="mb-5">
          {title && (
            <h3 className="font-display font-bold text-xl sm:text-2xl text-brand-navy">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-xs sm:text-sm text-slate-500 mt-1">{subtitle}</p>
          )}
        </div>
      )}

      {status === "success" ? (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3 animate-slide-up">
          <CheckCircle2 className="w-12 h-12 text-brand-emerald mx-auto" />
          <h4 className="font-display font-bold text-lg text-emerald-900">
            Enquiry Submitted Successfully!
          </h4>
          <p className="text-sm text-emerald-700">
            Thank you for reaching out to Ambition International School. Our
            admissions desk will call you shortly.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="text-xs font-bold text-brand-blue underline"
          >
            Submit another enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {status === "error" && (
            <div className="flex items-center gap-2 text-xs sm:text-sm bg-red-50 border border-red-200 text-red-700 px-3.5 py-2.5 rounded-xl">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorText}</span>
            </div>
          )}

          {mode === "admission" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Student Name *
                </label>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g. Aarav Verma"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Class Applying For *
                </label>
                <select
                  value={gradeApplying}
                  onChange={(e) => setGradeApplying(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none text-sm bg-white"
                >
                  {GRADES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {mode === "admission" ? "Parent / Guardian Name *" : "Your Name *"}
              </label>
              <input
                type="text"
                required
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                placeholder="e.g. Rajesh Verma"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Mobile Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none text-sm"
              />
            </div>
          </div>

          {!compact && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="parent@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none text-sm"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {mode === "admission"
                ? "Questions / Transport Route (Optional)"
                : "Your Message *"}
            </label>
            <textarea
              rows={compact ? 2 : 3}
              required={mode === "contact"}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                mode === "admission"
                  ? "Any queries about fee, transport or campus tour..."
                  : "Write your message for the school office..."
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none text-sm resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full btn-shimmer bg-gradient-to-r from-brand-orange to-brand-amber text-white font-bold py-3.5 px-6 rounded-xl shadow-glow flex items-center justify-center gap-2 text-sm sm:text-base disabled:opacity-70"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                {mode === "admission"
                  ? "Submit Admission Enquiry"
                  : "Send Message"}
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}

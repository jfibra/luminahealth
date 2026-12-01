"use client";

import React, { useState } from "react";
import { MapPin, Phone, Clock, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#14B8A6]">
              Clinic Locations
            </span>
            <h1 className="mt-2 font-clinic text-4xl font-bold text-[#0B3B49]">
              Contact Our Care Team
            </h1>
            <div className="mt-8 space-y-4 text-sm text-slate-600">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#14B8A6]" />
                <span>290 Boylston Street, Suite 400, Boston, MA 02116</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#14B8A6]" />
                <span>+1 (617) 555-0190 (24/7 Nurse Triage)</span>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-[#14B8A6]" />
                <span>Mon – Sat: 7:30 AM – 7:00 PM</span>
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs lg:col-span-7">
            {sent ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#14B8A6]" />
                <h2 className="mt-3 font-clinic text-2xl font-bold text-[#0B3B49]">
                  Message Received
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Demo confirmation: our patient coordinator would reply within
                  one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-5 rounded-full bg-[#0B3B49] px-6 py-2.5 text-xs font-semibold text-white"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required placeholder="Full Name *" className="h-11 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm outline-none" />
                  <input required type="email" placeholder="Email *" className="h-11 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm outline-none" />
                </div>
                <textarea
                  rows={5}
                  required
                  placeholder="How can our patient coordination team assist you?"
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm outline-none"
                />
                <button
                  type="submit"
                  className="h-12 w-full rounded-full bg-[#0B3B49] text-sm font-semibold text-white hover:bg-[#14B8A6]"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

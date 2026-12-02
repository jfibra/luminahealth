"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Clock, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div>
      <section className="border-b border-slate-200 bg-[#F5F7F9] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#28A7FB]">
            <Link href="/" className="hover:underline">Home</Link> / Contact
          </div>
          <h1 className="mt-2 font-clinic text-3xl font-bold text-[#252525] sm:text-4xl">
            Contact Our Care Team
          </h1>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#28A7FB]">
                Clinic Location
              </span>
              <h2 className="mt-2 font-clinic text-2xl font-bold text-[#252525]">
                Boston Back Bay Center
              </h2>
              <div className="mt-6 space-y-4 text-sm text-[#898989]">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#28A7FB]" />
                  <span>290 Boylston Street, Suite 400, Boston, MA 02116</span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#28A7FB]" />
                  <span>+1 (617) 555-0190 (24/7 Nurse Triage)</span>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-[#28A7FB]" />
                  <span>Mon – Sat: 7:30 AM – 7:00 PM</span>
                </p>
              </div>
            </div>

            <div className="border border-slate-200 bg-[#F5F7F9] p-8 lg:col-span-7">
              {sent ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#28A7FB]" />
                  <h2 className="mt-3 font-clinic text-2xl font-bold text-[#252525]">
                    Message Received
                  </h2>
                  <p className="mt-2 text-sm text-[#898989]">
                    Demo confirmation: our patient coordinator would reply within
                    one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-5 rounded-xs bg-[#28A7FB] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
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
                    <input required placeholder="Full Name *" className="h-11 rounded-xs border border-slate-200 bg-white px-4 text-sm outline-none focus:border-[#28A7FB]" />
                    <input required type="email" placeholder="Email *" className="h-11 rounded-xs border border-slate-200 bg-white px-4 text-sm outline-none focus:border-[#28A7FB]" />
                  </div>
                  <textarea
                    rows={5}
                    required
                    placeholder="How can our patient coordination team assist you?"
                    className="w-full rounded-xs border border-slate-200 bg-white p-4 text-sm outline-none focus:border-[#28A7FB]"
                  />
                  <button
                    type="submit"
                    className="h-12 w-full rounded-xs bg-[#28A7FB] text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#198CE0]"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

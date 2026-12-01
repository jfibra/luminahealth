"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeartPulse, MapPin, Phone, Mail, Search, Menu, X, ChevronRight } from "lucide-react";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Departments", href: "/services" },
  { label: "Doctors", href: "/doctors" },
  { label: "Appointments", href: "/appointments" },
  { label: "Our Clinic", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-xs">
      {/* Tier 1: Subtle Gray Utility Bar (The7 Medical) */}
      <div className="border-b border-slate-100 bg-[#F7F8FA] text-xs text-slate-500">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <Link href="/doctors" className="flex items-center gap-1.5 hover:text-[#28A7FB]">
              <Search className="h-3.5 w-3.5" /> Search
            </Link>
            <span className="hidden items-center gap-1.5 sm:flex">
              <Mail className="h-3.5 w-3.5" /> care@lumina-medical.demo
            </span>
          </div>
          <span className="text-[11px] font-medium text-slate-500">
            Mon – Sat: 7:30 AM – 7:00 PM • Telehealth Available
          </span>
        </div>
      </div>

      {/* Tier 2: Brand Logo + Address + Bold Phone (The7 Medical) */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <HeartPulse className="h-9 w-9 text-[#28A7FB]" />
            <div className="leading-tight">
              <span className="font-clinic block text-2xl font-bold tracking-tight text-[#1D2939]">
                LUMINA <span className="font-normal">MEDICAL</span>
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.26em] text-slate-500">
                A Passion For Healing
              </span>
            </div>
          </Link>

          <div className="hidden items-center gap-10 md:flex">
            <div className="flex items-start gap-2.5 text-xs text-slate-600">
              <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#1D2939]" />
              <div>
                <div className="font-semibold text-[#1D2939]">290 Boylston Street</div>
                <div>Boston, MA 02116</div>
              </div>
            </div>

            <div className="text-right">
              <div className="flex items-center justify-end gap-2 font-clinic text-xl font-semibold text-[#1D2939]">
                <Phone className="h-4.5 w-4.5 text-[#1D2939]" />
                617 555 019 00
              </div>
              <Link
                href="/appointments"
                className="inline-flex items-center gap-0.5 text-xs text-slate-500 underline underline-offset-4 hover:text-[#28A7FB]"
              >
                Request an appointment <ChevronRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="rounded border border-slate-200 p-2 text-[#1D2939] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Tier 3: Signature Divided-Cell Navigation Bar (The7 Medical) */}
      <div className="hidden border-b border-slate-200 bg-white md:block">
        <nav className="mx-auto grid max-w-7xl grid-cols-6 divide-x divide-slate-200 border-x border-slate-200">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`py-3.5 text-center text-sm font-semibold transition ${
                  active
                    ? "text-[#28A7FB]"
                    : "text-[#1D2939] hover:bg-[#F7F8FA] hover:text-[#28A7FB]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {open && (
        <div className="border-b border-slate-200 bg-white px-6 py-4 md:hidden">
          <nav className="flex flex-col space-y-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-sm font-semibold text-[#1D2939]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

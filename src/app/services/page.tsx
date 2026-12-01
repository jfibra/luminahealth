import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Calendar } from "lucide-react";
import { DEPARTMENTS } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Medical Specialties",
};

export default function ServicesPage() {
  return (
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#14B8A6]">
            Clinical Departments
          </span>
          <h1 className="mt-2 font-clinic text-4xl font-bold text-[#0B3B49] sm:text-5xl">
            Preventive &amp; Specialist Medicine
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Coordinated multidisciplinary care sharing a single electronic
            health record for seamless diagnostics and follow-up.
          </p>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {DEPARTMENTS.map((dept) => (
            <div
              key={dept.id}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-clinic text-2xl font-bold text-[#0B3B49]">
                  {dept.name}
                </h2>
                <span className="rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-semibold text-[#0B3B49]">
                  {dept.waitTime}
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-[#14B8A6]">
                {dept.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {dept.description}
              </p>
              <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                {dept.services.map((s) => (
                  <li key={s} className="flex items-center gap-2 text-sm text-[#0B3B49]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#14B8A6]" />
                    {s}
                  </li>
                ))}
              </ul>
              <Link
                href="/appointments"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0B3B49] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#14B8A6]"
              >
                <Calendar className="h-3.5 w-3.5" />
                Schedule Consultation
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

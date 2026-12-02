import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Calendar } from "lucide-react";
import { DEPARTMENTS } from "@/data/clinic";

export const metadata: Metadata = {
  title: "Medical Specialties",
};

export default function ServicesPage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-[#F5F7F9] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#28A7FB]">
            <Link href="/" className="hover:underline">Home</Link> / Departments
          </div>
          <h1 className="mt-2 font-clinic text-3xl font-bold text-[#252525] sm:text-4xl">
            Preventive &amp; Specialist Medicine
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#898989]">
            Coordinated multidisciplinary care sharing a single electronic
            health record for seamless diagnostics and follow-up.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 md:grid-cols-2">
            {DEPARTMENTS.map((dept) => (
              <div
                key={dept.id}
                className="border border-slate-200 bg-white p-8 shadow-xs transition hover:border-[#28A7FB]"
              >
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-clinic text-2xl font-bold text-[#252525]">
                    {dept.name}
                  </h2>
                  <span className="rounded-xs bg-[#28A7FB]/10 px-3 py-1 text-xs font-bold text-[#28A7FB]">
                    {dept.waitTime}
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-[#28A7FB]">
                  {dept.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#898989]">
                  {dept.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                  {dept.services.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-[#252525]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#28A7FB]" />
                      {s}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/appointments"
                  className="mt-6 inline-flex items-center gap-2 rounded-xs bg-[#28A7FB] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#198CE0]"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Schedule Consultation
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Lumina Health",
};

export default function AboutPage() {
  return (
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#14B8A6]">
              Our Philosophy
            </span>
            <h1 className="mt-2 font-clinic text-4xl font-bold text-[#0B3B49] sm:text-5xl">
              Calm, Evidence-Based Care Without the Rush
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Lumina Health Clinic was built around a simple premise: when
              physicians have time to listen and diagnostic tools are steps
              away, preventive outcomes dramatically improve.
            </p>
            <Link
              href="/appointments"
              className="mt-7 inline-block rounded-full bg-[#0B3B49] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#14B8A6]"
            >
              Schedule a Visit
            </Link>
          </div>
          <div className="overflow-hidden rounded-3xl lg:col-span-6">
            <img
              src="/images/clinic-atrium.jpg"
              alt="Lumina Health Atrium"
              className="h-[420px] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

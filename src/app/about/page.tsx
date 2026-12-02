import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Lumina Health",
};

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-[#F5F7F9] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#28A7FB]">
            <Link href="/" className="hover:underline">Home</Link> / About Clinic
          </div>
          <h1 className="mt-2 font-clinic text-3xl font-bold text-[#252525] sm:text-4xl">
            About Lumina Medical Center
          </h1>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#28A7FB]">
                Our Philosophy
              </span>
              <h2 className="mt-2 font-clinic text-3xl font-bold text-[#252525] sm:text-4xl">
                Calm, Evidence-Based Care Without the Rush
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#898989]">
                Lumina Health Clinic was built around a simple premise: when
                physicians have time to listen and diagnostic tools are steps
                away, preventive outcomes dramatically improve.
              </p>
              <Link
                href="/appointments"
                className="mt-7 inline-block rounded-xs bg-[#28A7FB] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#198CE0]"
              >
                Schedule a Visit
              </Link>
            </div>
            <div className="overflow-hidden border border-slate-200 lg:col-span-6">
              <img
                src="/images/clinic-atrium.jpg"
                alt="Lumina Health Atrium"
                className="h-[420px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

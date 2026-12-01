import Link from "next/link";
import { ArrowRight, Stethoscope, Calendar, ShieldCheck, Star } from "lucide-react";
import { DEPARTMENTS, DOCTORS } from "@/data/clinic";

export default function HomePage() {
  return (
    <>
      {/* Full-Width Clinical Hero matching The7 Medical */}
      <section className="relative overflow-hidden bg-[#F5F7FA] py-20 lg:py-28">
        <img
          src="/images/clinic-atrium.jpg"
          alt="Lumina Medical Center"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1D2939]/85 via-[#1D2939]/60 to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-white">
            <span className="inline-block rounded bg-[#28A7FB] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Boston&apos;s Preventive Health Leader
            </span>
            <h1 className="mt-4 font-clinic text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
              A True Devotion to Healing &amp; Longevity
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-200">
              Board-certified specialists, same-day primary visits, and on-site
              diagnostics working together for your long-term health.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/appointments"
                className="inline-flex items-center gap-2 rounded bg-[#28A7FB] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#198CE0]"
              >
                Request an Appointment <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/doctors"
                className="inline-flex items-center gap-2 rounded border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white hover:text-[#1D2939]"
              >
                Meet Our Doctors
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Signature 3-Column Clinical Action Strip (ABOUT US / DOCTORS / APPOINTMENTS) */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            {
              icon: ShieldCheck,
              title: "ABOUT US",
              desc: "Unhurried 45-minute visits, shared digital diagnostics, and accredited preventive care.",
              href: "/about",
              cta: "Our Clinic →",
            },
            {
              icon: Stethoscope,
              title: "DOCTORS",
              desc: "6 integrated departments led by fellowship-trained, board-certified physicians.",
              href: "/doctors",
              cta: "Find a Doctor →",
            },
            {
              icon: Calendar,
              title: "APPOINTMENTS",
              desc: "Same-day in-clinic visits or encrypted HD telehealth consultations.",
              href: "/appointments",
              cta: "Book Online →",
            },
          ].map((box) => (
            <div key={box.title} className="p-8">
              <box.icon className="h-7 w-7 text-[#28A7FB]" />
              <h2 className="mt-4 font-clinic text-lg font-bold tracking-wide text-[#1D2939]">
                {box.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{box.desc}</p>
              <Link
                href={box.href}
                className="mt-4 inline-block text-xs font-bold uppercase tracking-wider text-[#28A7FB] hover:underline"
              >
                {box.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Departments Grid */}
      <section className="bg-[#F5F7FA] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#28A7FB]">
                Clinical Specialties
              </span>
              <h2 className="mt-1 font-clinic text-3xl font-bold text-[#1D2939]">
                Our Medical Departments
              </h2>
            </div>
            <Link href="/services" className="text-sm font-semibold text-[#28A7FB] hover:underline">
              All Departments →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DEPARTMENTS.map((dept) => (
              <div key={dept.id} className="rounded-lg border border-slate-200 bg-white p-6">
                <span className="inline-block rounded bg-[#28A7FB]/10 px-2.5 py-1 text-[11px] font-bold text-[#28A7FB]">
                  {dept.waitTime}
                </span>
                <h3 className="mt-3 font-clinic text-xl font-bold text-[#1D2939]">
                  {dept.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{dept.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <h2 className="font-clinic text-3xl font-bold text-[#1D2939]">
              Our Specialists
            </h2>
            <Link href="/doctors" className="text-sm font-semibold text-[#28A7FB] hover:underline">
              Full Directory →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DOCTORS.slice(0, 3).map((doc) => (
              <div key={doc.id} className="rounded-lg border border-slate-200 bg-[#F5F7FA] p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#28A7FB] font-clinic font-bold text-white">
                    {doc.initials}
                  </div>
                  <span className="flex items-center gap-1 text-xs font-semibold text-[#1D2939]">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {doc.rating}
                  </span>
                </div>
                <h3 className="mt-4 font-clinic text-lg font-bold text-[#1D2939]">
                  {doc.name}, {doc.credentials}
                </h3>
                <p className="text-xs font-semibold text-[#28A7FB]">{doc.department}</p>
                <p className="mt-2 text-sm text-slate-600">{doc.bio}</p>
                <div className="mt-4 flex justify-between border-t border-slate-200 pt-3 text-xs">
                  <span className="font-semibold text-[#1D2939]">{doc.nextSlot}</span>
                  <Link href="/appointments" className="font-semibold text-[#28A7FB]">
                    Book →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

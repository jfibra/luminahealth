import Link from "next/link";
import {
  ArrowRight,
  Stethoscope,
  Calendar,
  ShieldCheck,
  Star,
  Activity,
  HeartPulse,
  Clock,
  Microscope,
  ClipboardCheck,
  UserCheck,
} from "lucide-react";
import { DEPARTMENTS, DOCTORS } from "@/data/clinic";

const PILLARS = [
  { icon: UserCheck, title: "Licensed Specialists", desc: "Fellowship-trained physicians collaborating across 6 integrated clinical departments." },
  { icon: Stethoscope, title: "Quick Examination", desc: "Unhurried 45-minute appointments with same-day diagnostic lab turnaround." },
  { icon: HeartPulse, title: "Preventive Cardiology", desc: "Advanced coronary calcium imaging, lipidomics, and metabolic longevity care." },
  { icon: Clock, title: "24/7 Nurse Triage", desc: "Direct clinician messaging and after-hours guidance whenever questions arise." },
  { icon: Microscope, title: "On-Site Diagnostics", desc: "Digital ultrasound, ECG, and comprehensive biomarker panels under one roof." },
  { icon: Activity, title: "Electrocardiography", desc: "Continuous cardiac rhythm monitoring and proactive preventive screening." },
];

export default function HomePage() {
  return (
    <>
      {/* Full-Width Clinical Hero matching Seven Medical */}
      <section className="relative overflow-hidden bg-[#1D2939] py-20 lg:py-28">
        <img
          src="/images/clinic-atrium.jpg"
          alt="Lumina Medical Center"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1D2939]/90 via-[#1D2939]/65 to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl text-white">
            <span className="inline-block rounded-xs bg-[#28A7FB] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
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
                className="inline-flex items-center gap-2 rounded-xs bg-[#28A7FB] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#198CE0]"
              >
                Request an Appointment <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/doctors"
                className="inline-flex items-center gap-2 rounded-xs border border-white/50 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white hover:text-[#252525]"
              >
                Meet Our Doctors
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Signature 3 Solid Sky-Blue Cards (ABOUT US / DOCTORS / APPOINTMENTS — Seven Medical) */}
      <section className="bg-[#F5F7F9] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-clinic text-3xl font-bold text-[#252525]">
              We are Boston&apos;s health care leader
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-relaxed text-[#898989]">
              Integrated preventive medicine, specialist diagnostics, and same-day care designed around unhurried physician partnerships.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "ABOUT US",
                desc: "Unhurried 45-minute visits, shared digital diagnostics, and accredited preventive care.",
                href: "/about",
                cta: "More Information",
              },
              {
                icon: Stethoscope,
                title: "DOCTORS",
                desc: "6 integrated departments led by fellowship-trained, board-certified physicians.",
                href: "/doctors",
                cta: "Meet Our Doctors",
              },
              {
                icon: Calendar,
                title: "APPOINTMENTS",
                desc: "Same-day in-clinic visits or encrypted HD telehealth consultations.",
                href: "/appointments",
                cta: "Appoint Consultation",
              },
            ].map((box) => (
              <div
                key={box.title}
                className="flex flex-col items-center bg-[#28A7FB] px-8 py-10 text-center text-white shadow-xs"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#28A7FB]">
                  <box.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-clinic text-lg font-bold uppercase tracking-wider">
                  {box.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/90">
                  {box.desc}
                </p>
                <Link
                  href={box.href}
                  className="mt-6 inline-block rounded-xs border border-white/80 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#28A7FB]"
                >
                  {box.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A True Devotion to Healing — 3x2 Clinical Feature Grid (Seven Medical) */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-clinic text-3xl font-bold text-[#252525]">
              A True Devotion to Healing
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm text-[#898989]">
              Every department shares a unified clinical record for faster diagnosis and seamless multidisciplinary follow-up.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((p) => (
              <div key={p.title} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xs bg-[#F5F7F9] text-[#28A7FB]">
                  <p.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-clinic text-base font-bold text-[#252525]">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#898989]">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Width Sky-Blue Consultation CTA Band (Signature Seven Medical) */}
      <section className="bg-[#28A7FB] py-11 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
          <div>
            <h2 className="font-clinic text-2xl font-bold sm:text-3xl">
              Are you ready for a consultation?
            </h2>
            <p className="mt-1 text-sm text-white/90">
              Your treatment will be performed by board-certified physicians. Schedule your appointment today.
            </p>
          </div>
          <Link
            href="/appointments"
            className="shrink-0 rounded-xs border-2 border-white px-7 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#28A7FB]"
          >
            Contact Us Today!
          </Link>
        </div>
      </section>

      {/* Hospital Departments Grid */}
      <section className="bg-[#F5F7F9] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-clinic text-3xl font-bold text-[#252525]">
              Hospital Departments
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#898989]">
              Six specialized clinical centers delivering preventive screening and evidence-based treatment.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DEPARTMENTS.map((dept) => (
              <div
                key={dept.id}
                className="flex flex-col justify-between border border-slate-200 bg-white p-6 transition hover:border-[#28A7FB]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <ClipboardCheck className="h-5 w-5 text-[#28A7FB]" />
                    <span className="rounded-xs bg-[#28A7FB]/10 px-2.5 py-1 text-[11px] font-bold text-[#28A7FB]">
                      {dept.waitTime}
                    </span>
                  </div>
                  <h3 className="mt-4 font-clinic text-lg font-bold text-[#252525]">
                    {dept.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#898989]">
                    {dept.description}
                  </p>
                </div>
                <Link
                  href="/services"
                  className="mt-5 inline-block text-xs font-bold uppercase tracking-wider text-[#28A7FB] hover:underline"
                >
                  View Details →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Better Doctors. Better Care (Seven Medical) */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-clinic text-3xl font-bold text-[#252525]">
              Better Doctors. Better Care
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#898989]">
              Meet our fellowship-trained physicians dedicated to proactive, compassionate patient care.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DOCTORS.slice(0, 3).map((doc) => (
              <div
                key={doc.id}
                className="border border-slate-200 bg-white p-6 text-center transition hover:border-[#28A7FB] hover:shadow-md"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#28A7FB] font-clinic text-xl font-bold text-white">
                  {doc.initials}
                </div>
                <h3 className="mt-4 font-clinic text-lg font-bold text-[#252525]">
                  {doc.name}, {doc.credentials}
                </h3>
                <p className="text-xs font-semibold text-[#28A7FB]">{doc.department}</p>
                <div className="mt-2 flex items-center justify-center gap-1 text-xs font-semibold text-[#252525]">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {doc.rating} • {doc.experience}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#898989]">{doc.bio}</p>
                <div className="mt-5 border-t border-slate-100 pt-4 text-xs">
                  <span className="font-semibold text-[#252525]">{doc.nextSlot}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/doctors"
              className="inline-block rounded-xs border border-[#28A7FB] px-7 py-2.5 text-xs font-bold uppercase tracking-wider text-[#28A7FB] transition hover:bg-[#28A7FB] hover:text-white"
            >
              All Our Doctors
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { Heart, ShieldCheck, Stethoscope, Award } from "lucide-react";

const STATS = [
  { icon: Heart, value: "48,000+", label: "PATIENTS CARED FOR" },
  { icon: ShieldCheck, value: "6", label: "CLINICAL DEPARTMENTS" },
  { icon: Stethoscope, value: "32", label: "BOARD-CERTIFIED DOCTORS" },
  { icon: Award, value: "18", label: "MEDICAL ACCREDITATIONS" },
];

export function Footer() {
  return (
    <footer>
      {/* Signature Seven Medical Sky-Blue Metrics Bar */}
      <div className="bg-[#28A7FB] py-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 text-center sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col items-center">
              <s.icon className="h-7 w-7 text-white/90" />
              <div className="mt-3 font-clinic text-3xl font-bold">{s.value}</div>
              <div className="mt-1 text-[11px] font-bold uppercase tracking-widest text-white/85">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Clinical Bar */}
      <div className="bg-[#1D96E8] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 text-xs sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-clinic font-bold uppercase tracking-wider">
            <Heart className="h-4 w-4 fill-white text-white" />
            <span>LUMINA MEDICAL</span>
            <span className="font-normal text-white/80">— 290 Boylston St, Boston, MA</span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-white/90">
            <Link href="/services" className="hover:text-white">Departments</Link>
            <Link href="/doctors" className="hover:text-white">Doctors</Link>
            <Link href="/appointments" className="hover:text-white">Appointments</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <span className="text-white/75">© 2026 Lumina Health Clinic (Demo)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

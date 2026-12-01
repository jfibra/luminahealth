import Link from "next/link";
import { Plus } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#0B3B49] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#14B8A6] text-[#0B3B49]">
                <Plus className="h-4 w-4 stroke-[3]" />
              </span>
              <span className="font-clinic text-xl font-bold text-white">
                Lumina Health Clinic
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Preventive cardiology, internal medicine, and integrated
              diagnostics in Boston&apos;s Back Bay.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              Portfolio demo website — fictional clinic and physicians.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#5EEAD4]">
              Patient Care
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/services" className="hover:text-white">Specialties</Link></li>
              <li><Link href="/doctors" className="hover:text-white">Find a Doctor</Link></li>
              <li><Link href="/appointments" className="hover:text-white">Book Visit</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#5EEAD4]">
              Clinic Hours
            </h4>
            <p className="mt-4 text-sm">Mon – Sat: 7:30 AM – 7:00 PM</p>
            <p className="mt-1.5 text-sm">290 Boylston St, Boston, MA</p>
            <p className="mt-1 text-xs text-[#5EEAD4]">+1 (617) 555-0190</p>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-400">
          © 2026 Lumina Health Clinic (Demo Portfolio). All rights reserved.
        </div>
      </div>
    </footer>
  );
}

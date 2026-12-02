"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Star, Calendar } from "lucide-react";
import { DOCTORS, DEPARTMENTS } from "@/data/clinic";

export default function DoctorsPage() {
  const [dept, setDept] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = DOCTORS.filter((d) => {
    const matchDept = dept === "All" || d.department === dept;
    const matchQ =
      !query.trim() ||
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.department.toLowerCase().includes(query.toLowerCase());
    return matchDept && matchQ;
  });

  return (
    <div>
      <section className="border-b border-slate-200 bg-[#F5F7F9] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#28A7FB]">
            <Link href="/" className="hover:underline">Home</Link> / Doctors
          </div>
          <h1 className="mt-2 font-clinic text-3xl font-bold text-[#252525] sm:text-4xl">
            Find a Physician
          </h1>
          <p className="mt-2 text-sm text-[#898989]">
            Search by name or filter by medical specialty.
          </p>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 border border-slate-200 bg-[#F5F7F9] p-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {["All", ...DEPARTMENTS.map((d) => d.name)].map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setDept(name)}
                  className={`rounded-xs px-3.5 py-1.5 text-xs font-semibold transition ${
                    dept === name
                      ? "bg-[#28A7FB] text-white"
                      : "border border-slate-200 bg-white text-[#252525] hover:border-[#28A7FB]"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>

            <div className="relative h-10 w-full lg:w-64">
              <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search doctor..."
                className="h-10 w-full rounded-xs border border-slate-200 bg-white pr-4 pl-10 text-sm text-[#252525] outline-none focus:border-[#28A7FB]"
              />
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col justify-between border border-slate-200 bg-white p-6 shadow-xs transition hover:border-[#28A7FB]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#28A7FB] font-clinic text-lg font-bold text-white">
                      {doc.initials}
                    </div>
                    <span className="flex items-center gap-1 text-xs font-semibold text-[#252525]">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      {doc.rating} • {doc.experience}
                    </span>
                  </div>
                  <h2 className="mt-4 font-clinic text-xl font-bold text-[#252525]">
                    {doc.name}, {doc.credentials}
                  </h2>
                  <p className="text-xs font-semibold text-[#28A7FB]">{doc.department}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#898989]">{doc.bio}</p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-semibold text-[#252525]">
                    {doc.nextSlot}
                  </span>
                  <Link
                    href="/appointments"
                    className="inline-flex items-center gap-1.5 rounded-xs bg-[#28A7FB] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#198CE0]"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    Book
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

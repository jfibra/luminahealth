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
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-clinic text-4xl font-bold text-[#0B3B49] sm:text-5xl">
          Find a Physician
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Search by name or filter by medical specialty.
        </p>

        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {["All", ...DEPARTMENTS.map((d) => d.name)].map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setDept(name)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  dept === name
                    ? "bg-[#0B3B49] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-[#E0F2FE]"
                }`}
              >
                {name}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-64">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search doctor..."
              className="h-10 w-full rounded-full border border-slate-200 bg-[#F8FAFC] pr-4 pl-10 text-sm outline-none focus:border-[#14B8A6]"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B3B49] font-clinic text-lg font-bold text-[#5EEAD4]">
                    {doc.initials}
                  </div>
                  <span className="flex items-center gap-1 text-xs font-semibold text-[#0B3B49]">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {doc.rating} • {doc.experience}
                  </span>
                </div>
                <h2 className="mt-4 font-clinic text-xl font-bold text-[#0B3B49]">
                  {doc.name}, {doc.credentials}
                </h2>
                <p className="text-xs font-semibold text-[#14B8A6]">{doc.department}</p>
                <p className="mt-3 text-sm text-slate-600">{doc.bio}</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs font-semibold text-[#0B3B49]">
                  {doc.nextSlot}
                </span>
                <Link
                  href="/appointments"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#14B8A6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B3B49]"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Book
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

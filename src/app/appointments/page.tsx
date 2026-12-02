"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Video, Building2 } from "lucide-react";
import { DEPARTMENTS, DOCTORS } from "@/data/clinic";

const SLOTS = ["9:00 AM", "10:30 AM", "1:15 PM", "2:30 PM", "4:00 PM", "5:15 PM"];

export default function AppointmentsPage() {
  const [step, setStep] = useState(1);
  const [department, setDepartment] = useState(DEPARTMENTS[0].name);
  const [doctor, setDoctor] = useState(DOCTORS[0].name);
  const [visitType, setVisitType] = useState<"In-Clinic" | "Telehealth">("In-Clinic");
  const [date, setDate] = useState("2026-12-10");
  const [slot, setSlot] = useState("10:30 AM");
  const [patientName, setPatientName] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const matchingDocs = DOCTORS.filter((d) => d.department === department);

  return (
    <div>
      <section className="border-b border-slate-200 bg-[#F5F7F9] py-12 text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#28A7FB]">
            <Link href="/" className="hover:underline">Home</Link> / Appointments
          </div>
          <h1 className="mt-2 font-clinic text-3xl font-bold text-[#252525] sm:text-4xl">
            Book Your Appointment
          </h1>
          <p className="mt-2 text-sm text-[#898989]">
            Demo clinical booking wizard — no real medical data is stored.
          </p>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {!confirmed && (
            <div className="grid grid-cols-3 gap-3 text-center text-xs font-bold uppercase tracking-wider">
              {["1. Specialty & Doctor", "2. Date & Time", "3. Patient Details"].map(
                (label, i) => (
                  <div
                    key={label}
                    className={`rounded-xs py-2.5 ${
                      step >= i + 1
                        ? "bg-[#28A7FB] text-white"
                        : "bg-[#F5F7F9] text-[#898989]"
                    }`}
                  >
                    {label}
                  </div>
                )
              )}
            </div>
          )}

          <div className="mt-8 border border-slate-200 bg-white p-7 shadow-xs sm:p-10">
            {confirmed ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#28A7FB]" />
                <h2 className="mt-4 font-clinic text-3xl font-bold text-[#252525]">
                  Appointment Confirmed
                </h2>
                <p className="mt-2 text-sm text-[#898989]">
                  <strong>{patientName || "Patient"}</strong> is scheduled for a{" "}
                  <strong>{visitType}</strong> visit with <strong>{doctor}</strong> (
                  {department}) on <strong>{date}</strong> at <strong>{slot}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmed(false);
                    setStep(1);
                  }}
                  className="mt-6 rounded-xs bg-[#28A7FB] px-7 py-3 text-xs font-bold uppercase tracking-wider text-white"
                >
                  Book Another Visit
                </button>
              </div>
            ) : step === 1 ? (
              <div className="space-y-6">
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#898989]">
                    Choose Specialty
                  </label>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {DEPARTMENTS.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => {
                          setDepartment(d.name);
                          const first = DOCTORS.find((doc) => doc.department === d.name);
                          if (first) setDoctor(first.name);
                        }}
                        className={`rounded-xs border p-3.5 text-left text-sm font-semibold transition ${
                          department === d.name
                            ? "border-[#28A7FB] bg-[#28A7FB]/10 text-[#252525]"
                            : "border-slate-200 text-[#898989] hover:border-[#28A7FB]"
                        }`}
                      >
                        {d.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#898989]">
                    Assigned Physician
                  </label>
                  <div className="space-y-2">
                    {(matchingDocs.length > 0 ? matchingDocs : DOCTORS.slice(0, 2)).map(
                      (doc) => (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => setDoctor(doc.name)}
                          className={`flex w-full items-center justify-between rounded-xs border p-4 text-left transition ${
                            doctor === doc.name
                              ? "border-[#28A7FB] bg-[#F5F7F9]"
                              : "border-slate-200"
                          }`}
                        >
                          <div>
                            <div className="font-semibold text-[#252525]">
                              {doc.name}, {doc.credentials}
                            </div>
                            <div className="text-xs text-[#898989]">
                              Next available: {doc.nextSlot}
                            </div>
                          </div>
                          <span className="text-xs font-bold uppercase tracking-wider text-[#28A7FB]">
                            Select
                          </span>
                        </button>
                      )
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="h-12 w-full rounded-xs bg-[#28A7FB] text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#198CE0]"
                >
                  Continue to Date &amp; Time
                </button>
              </div>
            ) : step === 2 ? (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-3">
                  {(["In-Clinic", "Telehealth"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setVisitType(mode)}
                      className={`flex items-center justify-center gap-2 rounded-xs border py-3.5 text-sm font-semibold ${
                        visitType === mode
                          ? "border-[#28A7FB] bg-[#28A7FB]/10 text-[#252525]"
                          : "border-slate-200 text-[#898989]"
                      }`}
                    >
                      {mode === "In-Clinic" ? (
                        <Building2 className="h-4 w-4 text-[#28A7FB]" />
                      ) : (
                        <Video className="h-4 w-4 text-[#28A7FB]" />
                      )}
                      {mode}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#898989]">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="h-11 w-full rounded-xs border border-slate-200 bg-[#F5F7F9] px-4 text-sm outline-none focus:border-[#28A7FB]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#898989]">
                    Time Slot
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {SLOTS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSlot(s)}
                        className={`rounded-xs py-2.5 text-xs font-semibold ${
                          slot === s
                            ? "bg-[#28A7FB] text-white"
                            : "border border-slate-200 bg-[#F5F7F9] text-[#252525]"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="h-12 flex-1 rounded-xs border border-slate-300 text-xs font-bold uppercase tracking-wider text-[#252525]"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="h-12 flex-1 rounded-xs bg-[#28A7FB] text-xs font-bold uppercase tracking-wider text-white hover:bg-[#198CE0]"
                  >
                    Continue
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setConfirmed(true);
                }}
                className="space-y-4"
              >
                <input
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Patient Full Name *"
                  className="h-11 w-full rounded-xs border border-slate-200 bg-[#F5F7F9] px-4 text-sm outline-none focus:border-[#28A7FB]"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input required type="email" placeholder="Email Address *" className="h-11 rounded-xs border border-slate-200 bg-[#F5F7F9] px-4 text-sm outline-none focus:border-[#28A7FB]" />
                  <input required type="tel" placeholder="Phone Number *" className="h-11 rounded-xs border border-slate-200 bg-[#F5F7F9] px-4 text-sm outline-none focus:border-[#28A7FB]" />
                </div>
                <textarea
                  rows={3}
                  placeholder="Brief reason for visit (optional)..."
                  className="w-full rounded-xs border border-slate-200 bg-[#F5F7F9] p-4 text-sm outline-none focus:border-[#28A7FB]"
                />
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="h-12 flex-1 rounded-xs border border-slate-300 text-xs font-bold uppercase tracking-wider text-[#252525]"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="h-12 flex-1 rounded-xs bg-[#28A7FB] text-xs font-bold uppercase tracking-wider text-white hover:bg-[#198CE0]"
                  >
                    Confirm Booking
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

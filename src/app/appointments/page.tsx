"use client";

import React, { useState } from "react";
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
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#14B8A6]">
            Online Scheduling
          </span>
          <h1 className="mt-2 font-clinic text-4xl font-bold text-[#0B3B49]">
            Book Your Appointment
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Demo clinical booking wizard — no real medical data is stored.
          </p>
        </div>

        {/* Step Indicator */}
        {!confirmed && (
          <div className="mt-8 grid grid-cols-3 gap-3 text-center text-xs font-semibold">
            {["1. Specialty & Doctor", "2. Date & Time", "3. Patient Details"].map(
              (label, i) => (
                <div
                  key={label}
                  className={`rounded-full py-2.5 ${
                    step >= i + 1
                      ? "bg-[#0B3B49] text-white"
                      : "bg-slate-200 text-slate-500"
                  }`}
                >
                  {label}
                </div>
              )
            )}
          </div>
        )}

        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
          {confirmed ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#14B8A6]" />
              <h2 className="mt-4 font-clinic text-3xl font-bold text-[#0B3B49]">
                Appointment Confirmed
              </h2>
              <p className="mt-2 text-sm text-slate-600">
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
                className="mt-6 rounded-full bg-[#0B3B49] px-7 py-3 text-xs font-semibold text-white"
              >
                Book Another Visit
              </button>
            </div>
          ) : step === 1 ? (
            <div className="space-y-6">
              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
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
                      className={`rounded-xl border p-3.5 text-left text-sm font-semibold transition ${
                        department === d.name
                          ? "border-[#14B8A6] bg-[#14B8A6]/10 text-[#0B3B49]"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {d.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Assigned Physician
                </label>
                <div className="space-y-2">
                  {(matchingDocs.length > 0 ? matchingDocs : DOCTORS.slice(0, 2)).map(
                    (doc) => (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => setDoctor(doc.name)}
                        className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition ${
                          doctor === doc.name
                            ? "border-[#0B3B49] bg-[#F8FAFC]"
                            : "border-slate-200"
                        }`}
                      >
                        <div>
                          <div className="font-semibold text-[#0B3B49]">
                            {doc.name}, {doc.credentials}
                          </div>
                          <div className="text-xs text-slate-500">
                            Next available: {doc.nextSlot}
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-[#14B8A6]">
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
                className="h-12 w-full rounded-full bg-[#0B3B49] text-sm font-semibold text-white hover:bg-[#14B8A6]"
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
                    className={`flex items-center justify-center gap-2 rounded-xl border py-3.5 text-sm font-semibold ${
                      visitType === mode
                        ? "border-[#14B8A6] bg-[#14B8A6]/10 text-[#0B3B49]"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    {mode === "In-Clinic" ? (
                      <Building2 className="h-4 w-4" />
                    ) : (
                      <Video className="h-4 w-4" />
                    )}
                    {mode}
                  </button>
                ))}
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
                  Time Slot
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {SLOTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      className={`rounded-xl py-2.5 text-xs font-semibold ${
                        slot === s
                          ? "bg-[#14B8A6] text-white"
                          : "border border-slate-200 bg-[#F8FAFC] text-[#0B3B49]"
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
                  className="h-12 flex-1 rounded-full border border-slate-300 text-sm font-semibold text-[#0B3B49]"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="h-12 flex-1 rounded-full bg-[#0B3B49] text-sm font-semibold text-white hover:bg-[#14B8A6]"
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
                className="h-11 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm outline-none"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <input required type="email" placeholder="Email Address *" className="h-11 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm outline-none" />
                <input required type="tel" placeholder="Phone Number *" className="h-11 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 text-sm outline-none" />
              </div>
              <textarea
                rows={3}
                placeholder="Brief reason for visit (optional)..."
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 text-sm outline-none"
              />
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="h-12 flex-1 rounded-full border border-slate-300 text-sm font-semibold text-[#0B3B49]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="h-12 flex-1 rounded-full bg-[#14B8A6] text-sm font-semibold text-white hover:bg-[#0B3B49]"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

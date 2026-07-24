"use client";

import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { branches, getBranchById } from "@/lib/data";
import { createReservation, validateDate, validateTime } from "@/lib/reservationStore";
import Link from "next/link";

type Step = 1 | 2 | 3 | 4 | 5;

interface FormData {
  branchId: string;
  date: string;
  time: string;
  guests: number;
  note: string;
  name: string;
  phone: string;
  email: string;
}

interface FormErrors {
  branchId?: string;
  date?: string;
  time?: string;
  guests?: string;
  name?: string;
  phone?: string;
  email?: string;
}

const initialForm: FormData = {
  branchId: "",
  date: "",
  time: "",
  guests: 2,
  note: "",
  name: "",
  phone: "",
  email: "",
};

export default function ReservationForm() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [reservationCode, setReservationCode] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // Pre-select branch if passed via URL
  useEffect(() => {
    const branchParam = searchParams.get("branch");
    if (branchParam) {
      const branch = getBranchById(branchParam);
      if (branch) {
        setForm((prev) => ({ ...prev, branchId: branchParam }));
      }
    }
  }, [searchParams]);

  const updateField = useCallback(<K extends keyof FormData>(
    field: K,
    value: FormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }, []);

  const goToStep = useCallback((s: Step) => {
    setIsAnimating(true);
    setTimeout(() => {
      setStep(s);
      setIsAnimating(false);
    }, 200);
  }, []);

  // Step 1: Choose Branch
  const validateStep1 = useCallback(() => {
    const errs: FormErrors = {};
    if (!form.branchId) errs.branchId = "Silakan pilih cabang";
    return errs;
  }, [form.branchId]);

  const handleStep1Next = useCallback(() => {
    const errs = validateStep1();
    setErrors(errs);
    if (Object.keys(errs).length === 0) goToStep(2);
  }, [validateStep1, goToStep]);

  // Step 2: Date & Time
  const validateStep2 = useCallback(() => {
    const errs: FormErrors = {};
    if (!form.date) {
      errs.date = "Tanggal harus diisi";
    } else {
      const dateErr = validateDate(form.date);
      if (dateErr) errs.date = dateErr;
    }
    if (!form.time) {
      errs.time = "Waktu harus diisi";
    } else {
      const timeErr = validateTime(form.time, form.date);
      if (timeErr) errs.time = timeErr;
    }
    return errs;
  }, [form.date, form.time]);

  const handleStep2Next = useCallback(() => {
    const errs = validateStep2();
    setErrors(errs);
    if (Object.keys(errs).length === 0) goToStep(3);
  }, [validateStep2, goToStep]);

  // Step 3: Guests & Note
  const validateStep3 = useCallback(() => {
    const errs: FormErrors = {};
    if (form.guests < 1) errs.guests = "Minimal 1 orang";
    if (form.guests > 20) errs.guests = "Maksimal 20 orang";
    return errs;
  }, [form.guests]);

  const handleStep3Next = useCallback(() => {
    const errs = validateStep3();
    setErrors(errs);
    if (Object.keys(errs).length === 0) goToStep(4);
  }, [validateStep3, goToStep]);

  // Step 4: Contact
  const validateStep4 = useCallback(() => {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = "Nama harus diisi";
    if (!form.phone.trim()) errs.phone = "Nomor telepon harus diisi";
    if (!form.email.trim()) errs.email = "Email harus diisi";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Format email tidak valid";
    return errs;
  }, [form.name, form.phone, form.email]);

  const handleStep4Next = useCallback(() => {
    const errs = validateStep4();
    setErrors(errs);
    if (Object.keys(errs).length === 0) goToStep(5);
  }, [validateStep4, goToStep]);

  // Step 5: Confirm
  const handleConfirm = useCallback(() => {
    const reservation = createReservation({
      branchId: form.branchId,
      date: form.date,
      time: form.time,
      guests: form.guests,
      note: form.note,
      name: form.name,
      phone: form.phone,
      email: form.email,
    });
    setReservationCode(reservation.code);
  }, [form]);

  const handleReset = useCallback(() => {
    setForm(initialForm);
    setErrors({});
    setReservationCode(null);
    setStep(1);
  }, []);

  const selectedBranch = getBranchById(form.branchId);

  // ── Success State ──
  if (reservationCode) {
    return (
      <div className="max-w-lg mx-auto animate-fade-in-up">
        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-8 sm:p-10 text-center">
          <div className="w-16 h-16 mx-auto mb-6 bg-emerald-100 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h2 className="text-2xl font-serif font-bold text-stone-900">
            Reservation Confirmed! 🎉
          </h2>
          <p className="mt-2 text-stone-600">
            Your table has been reserved. Here&apos;s your reservation details:
          </p>

          <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-200">
            <p className="text-xs text-amber-700 uppercase tracking-wider font-semibold mb-1">
              Reservation Code
            </p>
            <p className="text-2xl font-bold font-mono text-amber-900 tracking-wider">
              {reservationCode}
            </p>
          </div>

          <div className="mt-6 space-y-3 text-sm text-left bg-stone-50 rounded-xl p-5">
            {selectedBranch && (
              <div className="flex justify-between">
                <span className="text-stone-500">Branch</span>
                <span className="font-medium text-stone-900">{selectedBranch.name}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-stone-500">Date</span>
              <span className="font-medium text-stone-900">{form.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Time</span>
              <span className="font-medium text-stone-900">{form.time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Guests</span>
              <span className="font-medium text-stone-900">{form.guests} person(s)</span>
            </div>
            {form.note && (
              <div className="flex justify-between">
                <span className="text-stone-500">Note</span>
                <span className="font-medium text-stone-900">{form.note}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-stone-500">Name</span>
              <span className="font-medium text-stone-900">{form.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Contact</span>
              <span className="font-medium text-stone-900">{form.phone}</span>
            </div>
          </div>

          <div className="mt-6 p-4 bg-amber-50/50 rounded-xl border border-amber-100">
            <p className="text-sm text-amber-800">
              💬 A WhatsApp confirmation will be sent to <strong>{form.phone}</strong>.
            </p>
            <p className="text-xs text-amber-600 mt-1">
              Need to manage your reservation? <button className="underline hover:text-amber-800">Manage my reservation</button> (mock)
            </p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={handleReset}
              className="px-6 py-3 bg-amber-700 hover:bg-amber-600 text-amber-50 font-medium rounded-full transition-all duration-200 active:scale-95"
            >
              Make Another Reservation
            </button>
            <Link
              href="/"
              className="px-6 py-3 border border-stone-200 hover:border-stone-300 text-stone-700 font-medium rounded-full transition-all duration-200 text-center"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── Step Indicator ──
  const stepLabels = ["Branch", "Date & Time", "Guests", "Contact", "Review"];

  return (
    <div className="max-w-2xl mx-auto">
      {/* Step Progress */}
      <div className="mb-8 sm:mb-10">
        <div className="flex items-center justify-between">
          {stepLabels.map((label, i) => {
            const stepNum = (i + 1) as Step;
            const isActive = step === stepNum;
            const isCompleted = stepNum < step;
            return (
              <div key={label} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? "bg-amber-700 text-amber-50 shadow-lg shadow-amber-900/20"
                        : isCompleted
                        ? "bg-emerald-500 text-white"
                        : "bg-stone-100 text-stone-400"
                    }`}
                  >
                    {isCompleted ? "✓" : stepNum}
                  </div>
                  <span
                    className={`mt-1.5 text-[10px] sm:text-xs font-medium hidden sm:block ${
                      isActive ? "text-amber-700" : "text-stone-400"
                    }`}
                  >
                    {label}
                  </span>
                </div>
                {i < stepLabels.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 sm:mx-3 rounded-full ${
                    stepNum <= step ? "bg-amber-700" : "bg-stone-200"
                  }`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Steps */}
      <div className={`transition-all duration-300 ${isAnimating ? "opacity-0 translate-x-4" : "opacity-100 translate-x-0"}`}>
        <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-6 sm:p-8">
          {/* Step 1: Branch Selection */}
          {step === 1 && (
            <div className="animate-fade-in-up">
              <h3 className="text-xl font-serif font-bold text-stone-900 mb-2">Choose a Branch</h3>
              <p className="text-sm text-stone-500 mb-6">Select the branch you&apos;d like to visit.</p>
              <div className="space-y-3">
                {branches.filter(b => !b.isComingSoon).map((branch) => (
                  <button
                    key={branch.id}
                    onClick={() => updateField("branchId", branch.id)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                      form.branchId === branch.id
                        ? "border-amber-700 bg-amber-50 shadow-sm"
                        : "border-stone-100 hover:border-stone-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-stone-900">{branch.name}</h4>
                        <p className="text-sm text-stone-500 mt-0.5">{branch.address}</p>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        form.branchId === branch.id ? "border-amber-700" : "border-stone-300"
                      }`}>
                        {form.branchId === branch.id && (
                          <div className="w-2.5 h-2.5 rounded-full bg-amber-700" />
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              {errors.branchId && (
                <p className="mt-2 text-sm text-red-600">{errors.branchId}</p>
              )}
              <div className="mt-6 flex justify-end">
                <button
                  onClick={handleStep1Next}
                  className="px-6 py-3 bg-amber-700 hover:bg-amber-600 text-amber-50 font-medium rounded-full transition-all duration-200 active:scale-95"
                >
                  Next → Date & Time
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <div className="animate-fade-in-up">
              <h3 className="text-xl font-serif font-bold text-stone-900 mb-2">Choose Date & Time</h3>
              <p className="text-sm text-stone-500 mb-6">
                {selectedBranch
                  ? `Operating hours: Mon–Sat ${selectedBranch.hours.weekday} | Sun ${selectedBranch.hours.weekend}`
                  : "Select when you'd like to visit."}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1.5">Date</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => updateField("date", e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 text-sm ${
                      errors.date ? "border-red-300 bg-red-50" : "border-stone-200 hover:border-stone-300 focus:border-amber-700"
                    } outline-none`}
                  />
                  {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1.5">Time</label>
                  <input
                    type="time"
                    value={form.time}
                    onChange={(e) => updateField("time", e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 text-sm ${
                      errors.time ? "border-red-300 bg-red-50" : "border-stone-200 hover:border-stone-300 focus:border-amber-700"
                    } outline-none`}
                  />
                  {errors.time && <p className="mt-1 text-sm text-red-600">{errors.time}</p>}
                </div>
              </div>
              <div className="mt-6 flex justify-between">
                <button
                  onClick={() => goToStep(1)}
                  className="px-6 py-3 text-stone-600 hover:text-stone-900 font-medium rounded-full transition-colors"
                >
                  ← Back
                </button>
                <button
                  onClick={handleStep2Next}
                  className="px-6 py-3 bg-amber-700 hover:bg-amber-600 text-amber-50 font-medium rounded-full transition-all duration-200 active:scale-95"
                >
                  Next → Guests
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Guests & Note */}
          {step === 3 && (
            <div className="animate-fade-in-up">
              <h3 className="text-xl font-serif font-bold text-stone-900 mb-2">Number of Guests</h3>
              <p className="text-sm text-stone-500 mb-6">How many people are coming? (max 20)</p>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1.5">Guests</label>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => updateField("guests", Math.max(1, form.guests - 1))}
                    className="w-12 h-12 rounded-full border-2 border-stone-200 hover:border-amber-700 flex items-center justify-center text-lg font-medium text-stone-700 hover:text-amber-700 transition-colors"
                  >
                    −
                  </button>
                  <span className="text-3xl font-serif font-bold text-stone-900 w-12 text-center">
                    {form.guests}
                  </span>
                  <button
                    onClick={() => updateField("guests", Math.min(20, form.guests + 1))}
                    className="w-12 h-12 rounded-full border-2 border-stone-200 hover:border-amber-700 flex items-center justify-center text-lg font-medium text-stone-700 hover:text-amber-700 transition-colors"
                  >
                    +
                  </button>
                </div>
                {errors.guests && <p className="mt-2 text-sm text-red-600">{errors.guests}</p>}
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-stone-700 mb-1.5">
                  Special Notes <span className="text-stone-400 font-normal">(optional)</span>
                </label>
                <textarea
                  value={form.note}
                  onChange={(e) => updateField("note", e.target.value)}
                  placeholder="e.g. Birthday celebration, business meeting, preferred table area..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border-2 border-stone-200 hover:border-stone-300 focus:border-amber-700 outline-none transition-all duration-200 text-sm resize-none"
                />
              </div>

              <div className="mt-6 flex justify-between">
                <button
                  onClick={() => goToStep(2)}
                  className="px-6 py-3 text-stone-600 hover:text-stone-900 font-medium rounded-full transition-colors"
                >
                  ← Back
                </button>
                <button
                  onClick={handleStep3Next}
                  className="px-6 py-3 bg-amber-700 hover:bg-amber-600 text-amber-50 font-medium rounded-full transition-all duration-200 active:scale-95"
                >
                  Next → Contact
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Contact Details */}
          {step === 4 && (
            <div className="animate-fade-in-up">
              <h3 className="text-xl font-serif font-bold text-stone-900 mb-2">Contact Details</h3>
              <p className="text-sm text-stone-500 mb-6">We&apos;ll send a confirmation to these details.</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1.5">Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Your full name"
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 text-sm ${
                      errors.name ? "border-red-300 bg-red-50" : "border-stone-200 hover:border-stone-300 focus:border-amber-700"
                    } outline-none`}
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1.5">Phone *</label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="e.g. 0812-3456-7890"
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 text-sm ${
                      errors.phone ? "border-red-300 bg-red-50" : "border-stone-200 hover:border-stone-300 focus:border-amber-700"
                    } outline-none`}
                  />
                  {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1.5">Email *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="your@email.com"
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 text-sm ${
                      errors.email ? "border-red-300 bg-red-50" : "border-stone-200 hover:border-stone-300 focus:border-amber-700"
                    } outline-none`}
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                </div>
              </div>
              <div className="mt-6 flex justify-between">
                <button
                  onClick={() => goToStep(3)}
                  className="px-6 py-3 text-stone-600 hover:text-stone-900 font-medium rounded-full transition-colors"
                >
                  ← Back
                </button>
                <button
                  onClick={handleStep4Next}
                  className="px-6 py-3 bg-amber-700 hover:bg-amber-600 text-amber-50 font-medium rounded-full transition-all duration-200 active:scale-95"
                >
                  Next → Review
                </button>
              </div>
            </div>
          )}

          {/* Step 5: Review & Confirm */}
          {step === 5 && (
            <div className="animate-fade-in-up">
              <h3 className="text-xl font-serif font-bold text-stone-900 mb-2">Review Your Reservation</h3>
              <p className="text-sm text-stone-500 mb-6">Please review all details before confirming.</p>

              <div className="space-y-3 bg-stone-50 rounded-xl p-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-stone-500">Branch</span>
                  <span className="font-medium text-stone-900">{selectedBranch?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Date</span>
                  <span className="font-medium text-stone-900">{form.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Time</span>
                  <span className="font-medium text-stone-900">{form.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Guests</span>
                  <span className="font-medium text-stone-900">{form.guests} person(s)</span>
                </div>
                {form.note && (
                  <div className="flex justify-between">
                    <span className="text-stone-500">Note</span>
                    <span className="font-medium text-stone-900">{form.note}</span>
                  </div>
                )}
                <div className="border-t border-stone-200 pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="text-stone-500">Name</span>
                    <span className="font-medium text-stone-900">{form.name}</span>
                  </div>
                  <div className="flex justify-between mt-1.5">
                    <span className="text-stone-500">Phone</span>
                    <span className="font-medium text-stone-900">{form.phone}</span>
                  </div>
                  <div className="flex justify-between mt-1.5">
                    <span className="text-stone-500">Email</span>
                    <span className="font-medium text-stone-900">{form.email}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-200">
                <p className="text-xs text-amber-700 flex items-center gap-2">
                  <span>ℹ️</span>
                  <span>By confirming, you agree that a WhatsApp confirmation will be sent to your number.</span>
                </p>
              </div>

              <div className="mt-6 flex justify-between">
                <button
                  onClick={() => goToStep(4)}
                  className="px-6 py-3 text-stone-600 hover:text-stone-900 font-medium rounded-full transition-colors"
                >
                  ← Back
                </button>
                <button
                  onClick={handleConfirm}
                  className="px-8 py-3 bg-amber-700 hover:bg-amber-600 text-amber-50 font-semibold rounded-full transition-all duration-200 active:scale-95 hover:shadow-lg hover:shadow-amber-900/30"
                >
                  ✓ Confirm Reservation
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

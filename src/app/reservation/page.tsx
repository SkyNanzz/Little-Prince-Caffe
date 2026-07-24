import type { Metadata } from "next";
import { Suspense } from "react";
import SectionHeading from "@/components/SectionHeading";
import ReservationForm from "@/components/ReservationForm";

export const metadata: Metadata = {
  title: "Reserve a Table",
  description:
    "Book your table at The Little Prince Coffee. Choose your branch, date, time, and enjoy your coffee experience.",
};

function ReservationFormWrapper() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-amber-700 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ReservationForm />
    </Suspense>
  );
}

export default function ReservationPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-stone-950">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-50"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=1600&q=80)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 to-stone-950" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center pt-16 sm:pt-20">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-amber-50 leading-tight">
            Reserve a Table
          </h1>
          <p className="mt-4 text-lg text-amber-50/70 max-w-xl mx-auto">
            Book your spot at The Little Prince Coffee. Simple, fast, confirmation right away.
          </p>
        </div>
      </section>

      {/* Reservation Form */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <ReservationFormWrapper />
        </div>
      </section>

      {/* Info */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center p-6 sm:p-8 bg-white rounded-2xl shadow-sm border border-stone-100">
            <div>
              <span className="text-2xl">🕐</span>
              <h4 className="mt-2 text-sm font-semibold text-stone-900">Operating Hours</h4>
              <p className="mt-1 text-xs text-stone-500">Mon–Sat: 07.00–21.00</p>
              <p className="text-xs text-stone-500">Sun: 07.00–18.00</p>
            </div>
            <div>
              <span className="text-2xl">📍</span>
              <h4 className="mt-2 text-sm font-semibold text-stone-900">4 Branches</h4>
              <p className="mt-1 text-xs text-stone-500">Across Surabaya</p>
              <p className="text-xs text-stone-500">+ Jakarta (Coming Soon)</p>
            </div>
            <div>
              <span className="text-2xl">💬</span>
              <h4 className="mt-2 text-sm font-semibold text-stone-900">Instant Confirmation</h4>
              <p className="mt-1 text-xs text-stone-500">Auto-confirmed</p>
              <p className="text-xs text-stone-500">WhatsApp notification</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

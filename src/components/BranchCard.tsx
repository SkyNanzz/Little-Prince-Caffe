import Link from "next/link";
import OpenBadge from "./OpenBadge";
import type { Branch } from "@/lib/data";

export default function BranchCard({ branch }: { branch: Branch }) {
  if (branch.isComingSoon) {
    return (
      <div className="relative bg-gradient-to-br from-amber-900 to-stone-900 rounded-2xl overflow-hidden shadow-lg">
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-xl font-serif font-bold text-amber-50">
              {branch.name}
            </h3>
            <span className="px-3 py-1 text-xs font-semibold text-amber-200 bg-amber-900/60 rounded-full border border-amber-700/50">
              Coming Soon
            </span>
          </div>
          <p className="text-amber-50/60 text-sm">{branch.address}</p>
          <div className="mt-6 pt-4 border-t border-amber-800/40">
            <p className="text-xs text-amber-50/40 italic">
              We&apos;re bringing The Little Prince Coffee to Jakarta. Stay tuned!
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-serif font-bold text-stone-900 group-hover:text-amber-800 transition-colors">
            {branch.name}
          </h3>
          <OpenBadge hours={branch.hours} />
        </div>

        <div className="space-y-2.5 text-sm text-stone-600">
          <p className="flex items-start gap-2">
            <span className="text-stone-400 mt-0.5 shrink-0">📍</span>
            <span>{branch.address}</span>
          </p>
          <p className="flex items-center gap-2">
            <span className="text-stone-400 shrink-0">🕐</span>
            <span>Mon–Sat: {branch.hours.weekday}</span>
          </p>
          <p className="flex items-center gap-2">
            <span className="text-stone-400 shrink-0">🕐</span>
            <span>Sun: {branch.hours.weekend}</span>
          </p>
          <p className="flex items-center gap-2">
            <span className="text-stone-400 shrink-0">📞</span>
            <a
              href={`tel:${branch.phone}`}
              className="hover:text-amber-700 transition-colors"
            >
              {branch.phone}
            </a>
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-3">
          <a
            href={branch.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-50 hover:bg-amber-100 text-amber-800 text-sm font-medium rounded-xl transition-all duration-200 active:scale-95"
          >
            <span>🗺️</span>
            <span>Open Maps</span>
          </a>
          <Link
            href={`/reservation?branch=${branch.id}`}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-amber-700 hover:bg-amber-600 text-amber-50 text-sm font-medium rounded-xl transition-all duration-200 active:scale-95"
          >
            <span>✎</span>
            <span>Reserve</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

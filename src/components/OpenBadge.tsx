"use client";

import { isBranchOpen } from "@/lib/data";

export default function OpenBadge({
  hours,
}: {
  hours: { weekday: string; weekend: string };
}) {
  const open = isBranchOpen(hours);

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
        open
          ? "bg-emerald-100 text-emerald-800"
          : "bg-stone-100 text-stone-500"
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          open ? "bg-emerald-500 animate-pulse" : "bg-stone-400"
        }`}
      />
      {open ? "Open Now" : "Closed"}
    </span>
  );
}

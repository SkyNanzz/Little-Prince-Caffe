"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const mobileLinks = [
  { href: "/", label: "Home", icon: "⌂" },
  { href: "/menu", label: "Menu", icon: "☕" },
  { href: "/reservation", label: "Reserve", icon: "✎" },
  { href: "/branches", label: "Branches", icon: "◈" },
  { href: "/contact", label: "Contact", icon: "✉" },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-stone-950/95 backdrop-blur-lg border-t border-amber-900/30 safe-area-bottom">
      <div className="flex items-center justify-around px-2 py-1">
        {mobileLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-col items-center gap-0.5 py-2 px-3 rounded-xl transition-all duration-200 min-w-0 ${
                isActive
                  ? "text-amber-200"
                  : "text-amber-50/50 hover:text-amber-100"
              }`}
            >
              <span className="text-lg leading-none">{link.icon}</span>
              <span className="text-[10px] font-medium leading-tight">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

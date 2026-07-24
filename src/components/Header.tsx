"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/our-story", label: "Our Story" },
  { href: "/menu", label: "Menu" },
  { href: "/branches", label: "Branches" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reservation", label: "Reservation" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-stone-950/90 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-xl sm:text-2xl font-serif font-bold text-amber-50 tracking-tight group-hover:text-amber-200 transition-colors">
              ☕ Little Prince
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "text-amber-200 bg-amber-900/40"
                      : "text-amber-50/70 hover:text-amber-100 hover:bg-amber-900/20"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/reservation"
              className="ml-3 px-5 py-2 bg-amber-700 hover:bg-amber-600 text-amber-50 text-sm font-semibold rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-amber-900/30 active:scale-95"
            >
              Reserve a Table
            </Link>
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-lg text-amber-50 hover:bg-amber-900/30 transition-colors"
            aria-label={isMobileOpen ? "Close menu" : "Open menu"}
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span
                className={`block h-0.5 w-full bg-current rounded-full transition-all duration-300 ${
                  isMobileOpen ? "rotate-45 translate-y-[7px]" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-current rounded-full transition-all duration-300 ${
                  isMobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-current rounded-full transition-all duration-300 ${
                  isMobileOpen ? "-rotate-45 -translate-y-[7px]" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-stone-950/95 backdrop-blur-lg z-40 animate-fade-in">
          <nav className="flex flex-col items-center justify-center h-full gap-2 px-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`w-full max-w-xs text-center px-6 py-4 rounded-xl text-lg font-medium transition-all duration-200 ${
                    isActive
                      ? "text-amber-200 bg-amber-900/30"
                      : "text-amber-50/70 hover:text-amber-100 hover:bg-amber-900/20"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/reservation"
              className="w-full max-w-xs text-center px-6 py-4 mt-4 bg-amber-700 hover:bg-amber-600 text-amber-50 text-lg font-semibold rounded-full transition-all duration-200"
            >
              Reserve a Table
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

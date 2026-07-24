import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-amber-50/80 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="text-xl font-serif font-bold text-amber-50">
              ☕ The Little Prince Coffee
            </Link>
            <p className="mt-3 text-sm text-amber-50/60 leading-relaxed max-w-xs">
              A specialty coffee laboratory from Surabaya. Thoughtfully brewed, properly caffeinated.
            </p>
            <p className="mt-2 text-xs text-amber-50/40 italic">
              &ldquo;Properly Caffeinated&rdquo;
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-amber-200 uppercase tracking-wider mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {[
                { href: "/our-story", label: "Our Story" },
                { href: "/menu", label: "Menu" },
                { href: "/branches", label: "Branches" },
                { href: "/gallery", label: "Gallery" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-amber-50/60 hover:text-amber-200 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-amber-200 uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-amber-50/60">
              <li>
                <a href="https://wa.me/6287788774623" target="_blank" rel="noopener noreferrer" className="hover:text-amber-200 transition-colors">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="tel:+6287788774623" className="hover:text-amber-200 transition-colors">
                  +62 877-8877-4623
                </a>
              </li>
              <li>
                <a href="https://instagram.com/thelittleprincecoffee" target="_blank" rel="noopener noreferrer" className="hover:text-amber-200 transition-colors">
                  @thelittleprincecoffee
                </a>
              </li>
            </ul>
          </div>

          {/* Reservation CTA */}
          <div>
            <h4 className="text-sm font-semibold text-amber-200 uppercase tracking-wider mb-4">
              Coming in?
            </h4>
            <Link
              href="/reservation"
              className="inline-block px-6 py-3 bg-amber-700 hover:bg-amber-600 text-amber-50 text-sm font-semibold rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-amber-900/30"
            >
              Reserve a Table
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-amber-900/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-amber-50/40">
          <p>&copy; {new Date().getFullYear()} The Little Prince Coffee. All rights reserved.</p>
          <p>Surabaya — Jakarta</p>
        </div>
      </div>
    </footer>
  );
}

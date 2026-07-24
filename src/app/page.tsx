import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import SectionHeading from "@/components/SectionHeading";
import MenuHighlights from "@/components/MenuHighlights";
import { featuredMenuItems, branches } from "@/lib/data";

export default function HomePage() {
  const sampleBranches = branches.slice(0, 3);

  return (
    <>
      {/* ── Hero ── */}
      <HeroSection />

      {/* ── Our Story Teaser ── */}
      <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <SectionHeading
                title="Our Story"
                subtitle="From Surabaya with love — a coffee laboratory born from passion."
                centered={false}
              />
              <p className="text-stone-600 leading-relaxed mb-6">
                The Little Prince Coffee began as a dream in Surabaya — a space where coffee is not just served,
                but experienced. Our &ldquo;coffee laboratory&rdquo; concept puts the brew station front and center,
                inviting guests to witness the art of extraction up close.
              </p>
              <p className="text-stone-600 leading-relaxed mb-8">
                Every bean is carefully sourced, every roast thoughtfully profiled, and every cup poured with
                intention. We believe great coffee is a conversation — between the roaster, the barista, and you.
              </p>
              <Link
                href="/our-story"
                className="inline-flex items-center gap-2 text-amber-700 hover:text-amber-800 font-medium transition-colors group"
              >
                Read the full story
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-xl">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url(https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80)`,
                  }}
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-amber-100 rounded-2xl -z-10" />
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-amber-900/10 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Menu ── */}
      <section className="py-16 sm:py-24 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="From Our Menu"
            subtitle="A curated selection of our most-loved drinks and bites."
          />
          <MenuHighlights items={featuredMenuItems} />
          <div className="mt-10 text-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-amber-700 text-amber-700 hover:bg-amber-700 hover:text-amber-50 font-medium rounded-full transition-all duration-200 active:scale-95"
            >
              View Full Menu
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Branch Locator Teaser ── */}
      <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Find a Branch"
            subtitle="Four locations in Surabaya — and coming soon to Jakarta."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleBranches.map((branch) => (
              <div
                key={branch.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="p-6">
                  <h3 className="text-lg font-serif font-bold text-stone-900 group-hover:text-amber-800 transition-colors">
                    {branch.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-stone-500">{branch.address}</p>
                  <p className="mt-1 text-sm text-stone-400">
                    Mon–Sat: {branch.hours.weekday}
                  </p>
                  <a
                    href={branch.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm text-amber-700 hover:text-amber-800 font-medium transition-colors"
                  >
                    🗺️ Open in Maps
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/branches"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-amber-700 hover:bg-amber-600 text-amber-50 font-medium rounded-full transition-all duration-200 active:scale-95"
            >
              View All Branches
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Gallery Teaser ── */}
      <section className="py-16 sm:py-24 bg-stone-950 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="A Glimpse Inside"
            subtitle="Warm interiors, meticulous brewing, and moments worth capturing."
            light
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`aspect-square rounded-xl overflow-hidden ${
                  i === 0 ? "col-span-2 row-span-2" : ""
                }`}
              >
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 hover:scale-110"
                  style={{
                    backgroundImage: `url(https://images.unsplash.com/photo-${i === 1 ? "1501339847302-ac426a4a7cbb" : i === 2 ? "1495474472287-4d71bcdd2085" : i === 3 ? "1497935586351-b67a49e012bf" : "1511922818818-176f7bd2d89a"}?w=400&q=80)`,
                  }}
                />
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-amber-50/30 hover:border-amber-50/60 text-amber-50 font-medium rounded-full transition-all duration-200"
            >
              View Gallery
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

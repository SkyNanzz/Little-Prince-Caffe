import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import BranchCard from "@/components/BranchCard";
import { branches } from "@/lib/data";

export const metadata: Metadata = {
  title: "Branches",
  description:
    "Find The Little Prince Coffee near you. Four locations in Surabaya and coming soon to Jakarta (Kemang).",
};

export default function BranchesPage() {
  const activeBranches = branches.filter((b) => !b.isComingSoon);
  const comingSoonBranches = branches.filter((b) => b.isComingSoon);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-stone-950">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1600&q=80)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 to-stone-950" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center pt-16 sm:pt-20">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-amber-50 leading-tight">
            Our Branches
          </h1>
          <p className="mt-4 text-lg text-amber-50/70 max-w-xl mx-auto">
            Find the branch nearest to you. Each location offers the same great coffee, unique ambiance.
          </p>
        </div>
      </section>

      {/* Active Branches */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="Surabaya"
            subtitle="Our hometown — four branches across the city."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {activeBranches.map((branch) => (
              <BranchCard key={branch.id} branch={branch} />
            ))}
          </div>
        </div>
      </section>

      {/* Coming Soon */}
      {comingSoonBranches.length > 0 && (
        <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <SectionHeading
              title="Coming Soon"
              subtitle="We&apos;re expanding! Here&apos;s where we&apos;ll be next."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-2xl mx-auto">
              {comingSoonBranches.map((branch) => (
                <BranchCard key={branch.id} branch={branch} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Map Section */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="Find Us"
            subtitle="Click on any branch to open its location in Google Maps."
          />
          <div className="aspect-[21/9] min-h-[300px] rounded-2xl overflow-hidden shadow-lg bg-stone-200">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: `url(https://images.unsplash.com/photo-1569336415962-a4c9f8a0e3b3?w=1400&q=80)`,
              }}
            />
          </div>
          <div className="mt-6 text-center">
            <p className="text-sm text-stone-500">
              🗺️ Embeds coming soon. For now, use the{" "}
              <strong>&ldquo;Open Maps&rdquo;</strong> button on each branch card.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center p-8 sm:p-10 bg-white rounded-2xl shadow-sm border border-stone-100">
          <h2 className="text-2xl font-serif font-bold text-stone-900 mb-4">
            Need Help?
          </h2>
          <p className="text-stone-600 mb-6">
            For inquiries, reservations, or feedback, reach out to us:
          </p>
          <div className="space-y-3 text-sm">
            <p>
              <span className="font-medium text-stone-900">Phone:</span>{" "}
              <a href="tel:+6287788774623" className="text-amber-700 hover:text-amber-800 transition-colors">
                +62 877-8877-4623
              </a>
            </p>
            <p>
              <span className="font-medium text-stone-900">Operating Hours:</span>{" "}
              Mon–Sat 07.00–21.00 | Sun 07.00–18.00
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

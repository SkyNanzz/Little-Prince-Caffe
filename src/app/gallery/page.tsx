import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import PhotoGrid from "@/components/PhotoGrid";
import { galleryImages } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A visual tour of The Little Prince Coffee — warm interiors, beautifully crafted drinks, and Instagenic corners.",
};

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-stone-950">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1600&q=80)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 to-stone-950" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center pt-16 sm:pt-20">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-amber-50 leading-tight">
            Gallery
          </h1>
          <p className="mt-4 text-lg text-amber-50/70 max-w-xl mx-auto">
            A visual journey through our spaces, our drinks, and our craft.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Moments Captured"
            subtitle="Click on any photo to view it full-screen."
          />
          <PhotoGrid images={galleryImages} />
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto text-center p-8 sm:p-10 bg-amber-50 rounded-2xl border border-amber-200">
          <span className="text-3xl">📸</span>
          <h2 className="mt-4 text-xl font-serif font-bold text-stone-900">
            Follow Us on Instagram
          </h2>
          <p className="mt-2 text-sm text-stone-600">
            Tag us in your photos for a chance to be featured!
          </p>
          <a
            href="https://instagram.com/thelittleprincecoffee"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 px-6 py-3 bg-stone-900 hover:bg-stone-800 text-amber-50 font-medium rounded-full transition-all duration-200 active:scale-95"
          >
            @thelittleprincecoffee
          </a>
        </div>
      </section>
    </>
  );
}

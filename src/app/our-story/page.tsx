import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Discover the story behind The Little Prince Coffee — from Surabaya to Jakarta, a labor of love for specialty coffee.",
};

export default function OurStoryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-stone-950">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1600&q=80)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/60 via-stone-950/40 to-stone-950" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center pt-20 sm:pt-28">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-amber-50 leading-tight">
            Our Story
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-amber-50/70 max-w-xl mx-auto leading-relaxed">
            From a small space in Surabaya to a growing family of coffee lovers — this is the story of
            The Little Prince Coffee.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Origin */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-20 lg:mb-28">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-xl">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url(https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80)`,
                  }}
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-amber-100 rounded-2xl -z-10" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                Origin
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-serif font-bold text-stone-900 leading-tight">
                Born in Surabaya
              </h2>
              <p className="mt-4 text-stone-600 leading-relaxed">
                The Little Prince Coffee opened its first doors in the heart of Surabaya, East Java. What started
                as a humble space with a single espresso machine quickly grew into something more — a destination
                for coffee lovers who appreciate the craft behind every cup.
              </p>
              <p className="mt-4 text-stone-600 leading-relaxed">
                Our name was inspired by Antoine de Saint-Exup&eacute;ry&apos;s beloved novella, reflecting our belief
                that coffee, like the little prince&apos;s rose, deserves time, care, and intention. Every detail
                matters — from the bean origin to the water temperature to the way light falls across your table.
              </p>
            </div>
          </div>

          {/* The Lab */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-20 lg:mb-28">
            <div className="order-last lg:order-first">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                Concept
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-serif font-bold text-stone-900 leading-tight">
                The Coffee Laboratory
              </h2>
              <p className="mt-4 text-stone-600 leading-relaxed">
                Walk into any of our branches and you&apos;ll immediately notice the &ldquo;Lab&rdquo; — our
                centerpiece brew station, fully visible from every seat. We believe transparency builds trust,
                and there&apos;s nothing quite like watching your V60 being poured or your espresso being pulled.
              </p>
              <p className="mt-4 text-stone-600 leading-relaxed">
                Our baristas are trained as coffee scientists — they understand extraction yields, water chemistry,
                and roast profiles. But more importantly, they understand people. Every recommendation is personal.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-xl">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url(https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80)`,
                  }}
                />
              </div>
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-amber-900/10 rounded-2xl -z-10" />
            </div>
          </div>

          {/* Roasting Philosophy */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-xl">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{
                    backgroundImage: `url(https://images.unsplash.com/photo-1514432324607-a09d9b4aefda?w=800&q=80)`,
                  }}
                />
              </div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-amber-100 rounded-2xl -z-10" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                Philosophy
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-serif font-bold text-stone-900 leading-tight">
                Roasting with Purpose
              </h2>
              <p className="mt-4 text-stone-600 leading-relaxed">
                We source our beans directly from smallholder farms across the Indonesian archipelago — Sumatra,
                Java, Flores, Bali, Papua. Each origin brings a unique character, and we roast to highlight, not
                mask, that character.
              </p>
              <p className="mt-4 text-stone-600 leading-relaxed">
                Our light to medium roasts preserve the bean&apos;s natural acidity and floral notes, while our
                darker roasts bring out deep chocolate and spice. Whether you&apos;re a seasoned coffee nerd or
                just beginning your journey, there&apos;s a cup here with your name on it.
              </p>
              <p className="mt-6 text-lg font-serif italic text-stone-500">
                &ldquo;Properly Caffeinated&rdquo; isn&apos;t just our tagline — it&apos;s our promise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-amber-900 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-amber-50">
            Come Experience the Lab
          </h2>
          <p className="mt-4 text-amber-100/80 text-lg">
            Book a table and taste the difference that craft makes.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="/reservation"
              className="px-8 py-3.5 bg-amber-50 text-amber-900 font-semibold rounded-full hover:bg-amber-100 transition-all duration-200 active:scale-95"
            >
              Reserve a Table
            </a>
            <a
              href="/menu"
              className="px-8 py-3.5 border-2 border-amber-50/30 text-amber-50 font-medium rounded-full hover:border-amber-50/60 transition-all duration-200"
            >
              View Menu
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

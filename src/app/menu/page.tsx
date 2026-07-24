import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import { menuItems } from "@/lib/data";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore our menu — from single-origin manual brews to Indonesian-inspired snacks from TOETJOE Bakery.",
};

const categories = ["Coffee", "Non-Coffee", "Manual Brew", "Food & Snacks"] as const;

export default function MenuPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-stone-950">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-50"
            style={{
              backgroundImage: `url(https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 to-stone-950" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center pt-16 sm:pt-20">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-amber-50 leading-tight">
            Our Menu
          </h1>
          <p className="mt-4 text-lg text-amber-50/70 max-w-xl mx-auto">
            Thoughtfully crafted beverages and snacks, made with the finest ingredients.
          </p>
          <p className="mt-2 text-sm text-amber-50/50 italic">
            Estimated spend: Rp 50.000 – 75.000 per person
          </p>
        </div>
      </section>

      {/* Menu Categories */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {categories.map((category, catIndex) => {
            const items = menuItems.filter((item) => item.category === category);
            if (items.length === 0) return null;

            const icons: Record<string, string> = {
              Coffee: "☕",
              "Non-Coffee": "🍵",
              "Manual Brew": "⚗️",
              "Food & Snacks": "🥐",
            };

            return (
              <div key={category} className={catIndex > 0 ? "mt-16 sm:mt-20" : ""}>
                <div className="flex items-center gap-3 mb-8">
                  <span className="text-2xl">{icons[category]}</span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">
                    {category}
                  </h2>
                  <span className="h-0.5 flex-1 bg-stone-200 rounded-full" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="group bg-white rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 border border-stone-100"
                    >
                      <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900 group-hover:text-amber-800 transition-colors">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-sm text-stone-500 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                      <p className="mt-3 text-sm font-semibold text-amber-700">
                        {item.priceRange}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* TOETJOE Note */}
      <section className="pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center p-6 sm:p-8 bg-amber-50 rounded-2xl border border-amber-200">
          <p className="text-sm text-amber-800">
            🥐 Our Food & Snacks are proudly supplied by{" "}
            <strong>TOETJOE Bakery</strong> — traditional Indonesian baked goods with a modern twist.
          </p>
        </div>
      </section>
    </>
  );
}

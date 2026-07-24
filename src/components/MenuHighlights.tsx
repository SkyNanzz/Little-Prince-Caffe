import type { MenuItem } from "@/lib/data";

const itemImages: Record<string, string> = {
  "V60 Pour Over": "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400&q=80",
  "Affogato": "https://images.unsplash.com/photo-1511922818818-176f7bd2d89a?w=400&q=80",
  "Iced Caramac": "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
  "Honey Cheese Castella": "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=80",
};

export default function MenuHighlights({ items }: { items: MenuItem[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {items.map((item) => (
        <div
          key={item.id}
          className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
        >
          {/* Image */}
          <div className="relative h-48 sm:h-52 overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{
                backgroundImage: `url(${itemImages[item.name] || "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&q=80"})`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <span className="absolute bottom-3 left-3 px-3 py-1 text-xs font-medium text-amber-50 bg-amber-900/70 backdrop-blur-sm rounded-full">
              {item.category}
            </span>
          </div>

          {/* Content */}
          <div className="p-4 sm:p-5">
            <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900 group-hover:text-amber-800 transition-colors">
              {item.name}
            </h3>
            <p className="mt-1.5 text-sm text-stone-500 line-clamp-2 leading-relaxed">
              {item.description}
            </p>
            <p className="mt-3 text-sm font-semibold text-amber-700">
              {item.priceRange}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

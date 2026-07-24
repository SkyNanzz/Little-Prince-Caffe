// ============================================================
// The Little Prince Coffee — Seed Data
// ============================================================

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  priceRange: string;
  category: MenuCategory;
}

export type MenuCategory = "Coffee" | "Non-Coffee" | "Manual Brew" | "Food & Snacks";

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: { weekday: string; weekend: string };
  mapLink: string;
  isComingSoon?: boolean;
  image?: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface Reservation {
  id: string;
  code: string;
  branchId: string;
  date: string;
  time: string;
  guests: number;
  note: string;
  name: string;
  phone: string;
  email: string;
  createdAt: string;
}

// ── Menu Items ──

export const menuItems: MenuItem[] = [
  // Coffee
  { id: "cof-1", name: "Americano", description: "Classic espresso diluted with hot water — bold, smooth, and timeless.", priceRange: "Rp 35.000 – 45.000", category: "Coffee" },
  { id: "cof-2", name: "Mochacino", description: "Rich espresso with steamed milk and house-made chocolate syrup.", priceRange: "Rp 45.000 – 55.000", category: "Coffee" },
  { id: "cof-3", name: "Affogato", description: "A scoop of vanilla gelato drowned in a double shot of hot espresso.", priceRange: "Rp 48.000 – 58.000", category: "Coffee" },
  { id: "cof-4", name: "Iced Caramac", description: "Iced latte with house-made caramel syrup — refreshingly sweet.", priceRange: "Rp 45.000 – 55.000", category: "Coffee" },

  // Non-Coffee
  { id: "non-1", name: "Matcha Latte", description: "Ceremonial-grade matcha whisked with steamed oat milk.", priceRange: "Rp 42.000 – 52.000", category: "Non-Coffee" },
  { id: "non-2", name: "Chocolate Velvet", description: "Rich Belgian hot chocolate with a velvety foam top.", priceRange: "Rp 40.000 – 50.000", category: "Non-Coffee" },
  { id: "non-3", name: "Lychee Sparkle", description: "Sparkling water with lychee puree and fresh mint.", priceRange: "Rp 38.000 – 48.000", category: "Non-Coffee" },

  // Manual Brew
  { id: "mb-1", name: "V60 Pour Over", description: "Single-origin beans hand-poured — clean, bright, and aromatic.", priceRange: "Rp 50.000 – 65.000", category: "Manual Brew" },
  { id: "mb-2", name: "Cold Drip", description: "Slow-cold-dripped for 12 hours — silky, bold, low-acid.", priceRange: "Rp 55.000 – 70.000", category: "Manual Brew" },
  { id: "mb-3", name: "AeroPress", description: "Full-immersion brew with a rich body and clean finish.", priceRange: "Rp 45.000 – 60.000", category: "Manual Brew" },
  { id: "mb-4", name: "Siphon Brew", description: "Vacuum-brewed for a tea-like clarity and complex aromatics.", priceRange: "Rp 60.000 – 75.000", category: "Manual Brew" },

  // Food & Snacks (TOETJOE Bakery)
  { id: "food-1", name: "Risoles", description: "Crispy golden rolls filled with creamy chicken & vegetable ragout — TOETJOE Bakery.", priceRange: "Rp 25.000 – 35.000", category: "Food & Snacks" },
  { id: "food-2", name: "Honey Cheese Castella", description: "Fluffy Japanese-style sponge cake glazed with honey & cheese — TOETJOE Bakery.", priceRange: "Rp 30.000 – 40.000", category: "Food & Snacks" },
  { id: "food-3", name: "Banana & Nutella Toast", description: "Grilled sourdough with fresh banana and Nutella drizzle.", priceRange: "Rp 35.000 – 45.000", category: "Food & Snacks" },
  { id: "food-4", name: "Smoked Beef Sandwich", description: "Toasted ciabatta with smoked beef, cheddar, and spicy mayo.", priceRange: "Rp 40.000 – 55.000", category: "Food & Snacks" },
];

// ── Branches ──

export const branches: Branch[] = [
  {
    id: "br-1",
    name: "Tenggilis Mejoyo",
    address: "Jl. Tenggilis Mejoyo AN-17, Surabaya",
    phone: "+62 877-8877-4623",
    hours: { weekday: "07.00 – 21.00", weekend: "07.00 – 18.00" },
    mapLink: "https://maps.google.com/?q=Tenggilis+Mejoyo+AN-17+Surabaya",
  },
  {
    id: "br-2",
    name: "Musi",
    address: "Jl. Musi No. 20, Surabaya",
    phone: "+62 877-8877-4623",
    hours: { weekday: "07.00 – 21.00", weekend: "07.00 – 18.00" },
    mapLink: "https://maps.google.com/?q=Jl.+Musi+No.+20+Surabaya",
  },
  {
    id: "br-3",
    name: "Gubeng",
    address: "Jl. Raya Gubeng No. 338, Surabaya",
    phone: "+62 877-8877-4623",
    hours: { weekday: "07.00 – 21.00", weekend: "07.00 – 18.00" },
    mapLink: "https://maps.google.com/?q=Jl.+Raya+Gubeng+No.+338+Surabaya",
  },
  {
    id: "br-4",
    name: "Manyar Kertoarjo",
    address: "Jl. Manyar Kertoarjo 33-A, Surabaya",
    phone: "+62 877-8877-4623",
    hours: { weekday: "07.00 – 21.00", weekend: "07.00 – 18.00" },
    mapLink: "https://maps.google.com/?q=Jl.+Manyar+Kertoarjo+33-A+Surabaya",
  },
  {
    id: "br-5",
    name: "Jakarta — Kemang",
    address: "Kemang, Jakarta Selatan",
    phone: "+62 877-8877-4623",
    hours: { weekday: "07.00 – 21.00", weekend: "07.00 – 18.00" },
    mapLink: "https://maps.google.com/?q=Kemang+Jakarta+Selatan",
    isComingSoon: true,
  },
];

// ── Gallery ──

export const galleryImages: GalleryImage[] = [
  { id: "gal-1", src: "/gallery/interior-1.jpg", alt: "Warm-lit interior with wooden tables and exposed brew station", caption: "The Lab — where the magic happens" },
  { id: "gal-2", src: "/gallery/interior-2.jpg", alt: "Cozy corner with armchairs and greenery", caption: "Your quiet corner awaits" },
  { id: "gal-3", src: "/gallery/drink-1.jpg", alt: "Barista pouring V60 pour-over coffee", caption: "Manual brew, perfected" },
  { id: "gal-4", src: "/gallery/drink-2.jpg", alt: "Iced Caramac latte on wooden table", caption: "Iced Caramac — a local favourite" },
  { id: "gal-5", src: "/gallery/interior-3.jpg", alt: "Coffee laboratory with visible brew station", caption: "See your coffee, know your coffee" },
  { id: "gal-6", src: "/gallery/food-1.jpg", alt: "Honey Cheese Castella from TOETJOE Bakery", caption: "Honey Cheese Castella" },
  { id: "gal-7", src: "/gallery/interior-4.jpg", alt: "Outdoor patio seating with string lights", caption: "Evenings on the patio" },
  { id: "gal-8", src: "/gallery/drink-3.jpg", alt: "Affogato being poured over gelato", caption: "Affogato — dessert in a cup" },
];

// ── Featured Menu (for home page) ──

export const featuredMenuItems: MenuItem[] = [
  { id: "feat-1", name: "V60 Pour Over", description: "Single-origin beans hand-poured — clean and bright.", priceRange: "Rp 50.000 – 65.000", category: "Manual Brew" },
  { id: "feat-2", name: "Affogato", description: "Vanilla gelato drowned in hot espresso.", priceRange: "Rp 48.000 – 58.000", category: "Coffee" },
  { id: "feat-3", name: "Iced Caramac", description: "Iced latte with house-made caramel.", priceRange: "Rp 45.000 – 55.000", category: "Coffee" },
  { id: "feat-4", name: "Honey Cheese Castella", description: "Fluffy sponge cake with honey & cheese — TOETJOE Bakery.", priceRange: "Rp 30.000 – 40.000", category: "Food & Snacks" },
];

// ── Reservation helpers ──

export function generateReservationCode(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "TLPC-";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export function getBranchById(id: string): Branch | undefined {
  return branches.find((b) => b.id === id);
}

/**
 * Check if a branch is currently open.
 * Mon–Sat 07:00–21:00, Sun 07:00–18:00 (WIB, UTC+7 assumed for demo).
 */
export function isBranchOpen(hours: { weekday: string; weekend: string }): boolean {
  const now = new Date();
  // Adjust to WIB (UTC+7) for demo purposes
  const wib = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  const day = wib.getUTCDay(); // 0=Sun, 6=Sat
  const hour = wib.getUTCHours();
  const minute = wib.getUTCMinutes();
  const totalMinutes = hour * 60 + minute;

  // Sunday
  if (day === 0) {
    return totalMinutes >= 7 * 60 && totalMinutes < 18 * 60;
  }
  // Monday - Saturday
  return totalMinutes >= 7 * 60 && totalMinutes < 21 * 60;
}

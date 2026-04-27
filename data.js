/* ================================================
   LUXE — Modern Shopping | data.js
   Product data & image generation
   ================================================ */

/**
 * Generates an inline SVG data URI with an emoji centered on a colored background.
 * Used so product images work without any network dependency.
 */
function mkImg(emoji, bg) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'>
    <rect width='400' height='400' fill='${bg}'/>
    <text x='200' y='215' font-size='150' text-anchor='middle' dominant-baseline='middle'>${emoji}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

const PRODUCTS = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "Electronics",
    price: 249,
    oldPrice: 349,
    rating: 4.8,
    reviews: 1243,
    image: mkImg('🎧', '#e8f0f8'),
    desc: "Immersive sound with 40-hour battery life, active noise cancellation and premium comfort cushions.",
    badge: "Sale",
    inStock: true
  },
  {
    id: 2,
    name: "Leather Crossbody Bag",
    category: "Fashion",
    price: 129,
    oldPrice: null,
    rating: 4.6,
    reviews: 872,
    image: mkImg('👜', '#f8f0e8'),
    desc: "Genuine pebbled leather, adjustable strap, multiple internal compartments. Perfect for everyday use.",
    badge: "New",
    inStock: true
  },
  {
    id: 3,
    name: "Ergonomic Office Chair",
    category: "Furniture",
    price: 399,
    oldPrice: 549,
    rating: 4.7,
    reviews: 2109,
    image: mkImg('🪑', '#eef5ee'),
    desc: "Full lumbar support, adjustable armrests, breathable mesh back. Designed for 8+ hours of comfort.",
    badge: "Sale",
    inStock: true
  },
  {
    id: 4,
    name: "Stainless Steel Water Bottle",
    category: "Sports",
    price: 34,
    oldPrice: null,
    rating: 4.5,
    reviews: 3412,
    image: mkImg('🍶', '#e8f5f5'),
    desc: "Double-walled vacuum insulation keeps drinks cold 24hrs or hot 12hrs. BPA-free, leak-proof lid.",
    badge: null,
    inStock: true
  },
  {
    id: 5,
    name: "Mechanical Gaming Keyboard",
    category: "Electronics",
    price: 159,
    oldPrice: 199,
    rating: 4.9,
    reviews: 5601,
    image: mkImg('⌨️', '#f0e8f8'),
    desc: "Cherry MX switches, per-key RGB backlighting, N-key rollover, aircraft-grade aluminum frame.",
    badge: "Sale",
    inStock: true
  },
  {
    id: 6,
    name: "Minimalist Wall Clock",
    category: "Furniture",
    price: 79,
    oldPrice: null,
    rating: 4.3,
    reviews: 421,
    image: mkImg('🕐', '#f5f0e8'),
    desc: "Scandinavian design, silent sweep mechanism, solid wood frame. Diameter 30cm.",
    badge: "New",
    inStock: true
  },
  {
    id: 7,
    name: "Running Shoes Pro",
    category: "Sports",
    price: 119,
    oldPrice: 155,
    rating: 4.7,
    reviews: 1874,
    image: mkImg('👟', '#fdf0e8'),
    desc: "Lightweight mesh upper, responsive foam cushioning, carbon rubber outsole for maximum durability.",
    badge: "Sale",
    inStock: false
  },
  {
    id: 8,
    name: "Ceramic Pour-Over Coffee Set",
    category: "Kitchen",
    price: 68,
    oldPrice: null,
    rating: 4.6,
    reviews: 733,
    image: mkImg('☕', '#f0ede8'),
    desc: "Hand-glazed ceramic dripper and carafe set for the perfect pour-over ritual. Holds 600ml.",
    badge: null,
    inStock: true
  },
  {
    id: 9,
    name: "Smart Fitness Watch",
    category: "Electronics",
    price: 299,
    oldPrice: 399,
    rating: 4.8,
    reviews: 4221,
    image: mkImg('⌚', '#e8eef8'),
    desc: "7-day battery, SpO2, heart rate, sleep tracking, 70+ workout modes, water-resistant to 5ATM.",
    badge: "Sale",
    inStock: true
  },
  {
    id: 10,
    name: "Linen Button-Down Shirt",
    category: "Fashion",
    price: 64,
    oldPrice: null,
    rating: 4.4,
    reviews: 988,
    image: mkImg('👔', '#eef0f8'),
    desc: "100% European linen, relaxed fit, pre-washed for softness. Available in 8 colours.",
    badge: "New",
    inStock: true
  },
  {
    id: 11,
    name: "Bamboo Cutting Board Set",
    category: "Kitchen",
    price: 45,
    oldPrice: 60,
    rating: 4.5,
    reviews: 1566,
    image: mkImg('🔪', '#f0f5e8'),
    desc: "Set of 3 sustainably sourced bamboo boards with juice groove. Antimicrobial and dishwasher-safe.",
    badge: "Sale",
    inStock: true
  },
  {
    id: 12,
    name: "Wireless Charging Pad",
    category: "Electronics",
    price: 39,
    oldPrice: null,
    rating: 4.3,
    reviews: 2877,
    image: mkImg('🔋', '#e8f8f0'),
    desc: "15W fast charging, Qi-compatible, ultra-thin design with LED indicator. Includes USB-C cable.",
    badge: null,
    inStock: true
  },
  {
    id: 13,
    name: "Yoga Mat Premium",
    category: "Sports",
    price: 89,
    oldPrice: 119,
    rating: 4.8,
    reviews: 3102,
    image: mkImg('🧘', '#f8e8ee'),
    desc: "6mm thick TPE foam, alignment markings, non-slip surface, carrying strap included.",
    badge: "Sale",
    inStock: true
  },
  {
    id: 14,
    name: "Leather Wallet Slim",
    category: "Fashion",
    price: 55,
    oldPrice: null,
    rating: 4.6,
    reviews: 1442,
    image: mkImg('👛', '#f8f0e0'),
    desc: "Full-grain cowhide, RFID blocking, holds 8 cards, slim profile under 6mm. Gift-box included.",
    badge: null,
    inStock: true
  },
  {
    id: 15,
    name: "Indoor Plant Stand Set",
    category: "Furniture",
    price: 89,
    oldPrice: 110,
    rating: 4.4,
    reviews: 567,
    image: mkImg('🌿', '#e8f8e8'),
    desc: "Set of 3 mid-century wood and iron stands, heights: 25/50/75cm. Easy assembly.",
    badge: "Sale",
    inStock: true
  },
  {
    id: 16,
    name: "French Press Coffee Maker",
    category: "Kitchen",
    price: 52,
    oldPrice: null,
    rating: 4.7,
    reviews: 2034,
    image: mkImg('🫖', '#f5ede0'),
    desc: "Borosilicate glass, 1L capacity, stainless steel plunger and frame. Makes perfect coffee every time.",
    badge: "New",
    inStock: true
  },
];

const CATEGORIES = ["All", ...new Set(PRODUCTS.map(p => p.category))];

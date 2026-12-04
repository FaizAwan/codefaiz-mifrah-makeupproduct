// LuxeGlow product, video and banner data.
// Image links are optional: leave a link as "" to show a soft gradient placeholder instead.

const PRODUCTS = [
  {
    id: "lip-velvet-rose",
    name: "Velvet Rose Matte Lipstick",
    brand: "LuxeGlow",
    category: "lips",
    finish: "Matte",
    price: 2490,
    oldPrice: 2990,
    rating: 4.8,
    reviews: 312,
    description: "A weightless matte lipstick in a soft rose tone with 12-hour comfort wear.",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80",
    shades: [
      { name: "Rose Nude", color: "#C27C7E", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80" },
      { name: "Berry Plum", color: "#7A2E4A", image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=800&q=80" },
      { name: "Classic Red", color: "#B3202A", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80" }
    ],
    stock: 42
  },
  {
    id: "lip-satin-champagne",
    name: "Satin Champagne Lip Color",
    brand: "LuxeGlow",
    category: "lips",
    finish: "Satin",
    price: 1890,
    oldPrice: 2290,
    rating: 4.6,
    reviews: 184,
    description: "A creamy satin finish with a moisturising formula that keeps lips soft all day.",
    image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=800&q=80",
    shades: [
      { name: "Champagne Glow", color: "#D9A6A0", image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=800&q=80" },
      { name: "Mauve Silk", color: "#9B6B8E", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80" }
    ],
    stock: 18
  },
  {
    id: "lip-gloss-berry",
    name: "Berry Shine Lip Gloss",
    brand: "LuxeGlow",
    category: "lips",
    finish: "Gloss",
    price: 1290,
    oldPrice: 1590,
    rating: 4.5,
    reviews: 97,
    description: "High-shine gloss with a plumping effect and a sweet berry tint.",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    shades: [
      { name: "Berry Shine", color: "#8E2C57", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80" },
      { name: "Clear Crystal", color: "#EBC9CF", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=800&q=80" }
    ],
    stock: 0
  },
  {
    id: "lip-liner-set",
    name: "Precision Lip Liner Duo",
    brand: "LuxeGlow",
    category: "lips",
    finish: "Liner",
    price: 990,
    oldPrice: 1190,
    rating: 4.7,
    reviews: 221,
    description: "A set of two smudge-proof lip liners for crisp, long-lasting outlines.",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80",
    shades: [
      { name: "Nude Sand", color: "#C9A38F", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80" },
      { name: "Deep Plum", color: "#5C1F3F", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80" }
    ],
    stock: 60
  },
  {
    id: "face-foundation-luxe",
    name: "Luxe Skin Foundation",
    brand: "LuxeGlow",
    category: "face",
    finish: "Natural",
    price: 3290,
    oldPrice: 3790,
    rating: 4.9,
    reviews: 540,
    description: "Buildable, full-coverage foundation with a natural satin finish for all skin types.",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
    shades: [
      { name: "Ivory 10", color: "#F3D9C4", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80" },
      { name: "Sand 20", color: "#D9A982", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80" },
      { name: "Honey 30", color: "#B57D4F", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80" }
    ],
    stock: 35
  },
  {
    id: "eye-palette-blush",
    name: "Blush Eyeshadow Palette",
    brand: "LuxeGlow",
    category: "eyes",
    finish: "Shimmer",
    price: 2790,
    oldPrice: 3290,
    rating: 4.7,
    reviews: 268,
    description: "Twelve blendable shades from soft blush to deep plum with a buttery texture.",
    image: "https://images.unsplash.com/photo-1583241800698-9c9a6a9d3dd3?auto=format&fit=crop&w=800&q=80",
    shades: [
      { name: "Blush Set", color: "#E8B4BC", image: "https://images.unsplash.com/photo-1583241800698-9c9a6a9d3dd3?auto=format&fit=crop&w=800&q=80" }
    ],
    stock: 24
  },
  {
    id: "skin-serum-glow",
    name: "Vitamin C Glow Serum",
    brand: "LuxeGlow",
    category: "skincare",
    finish: "Serum",
    price: 2190,
    oldPrice: 2590,
    rating: 4.8,
    reviews: 402,
    description: "A brightening serum that evens tone and boosts natural radiance.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    shades: [
      { name: "Standard", color: "#F5C97A", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80" }
    ],
    stock: 50
  }
];

const VIDEOS = [
  {
    id: "v1",
    title: "Soft Rose Everyday Look",
    thumbnail: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=600&q=80",
    productIds: ["lip-velvet-rose", "face-foundation-luxe"]
  },
  {
    id: "v2",
    title: "Bridal Glam in 5 Minutes",
    thumbnail: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",
    productIds: ["eye-palette-blush", "lip-satin-champagne"]
  },
  {
    id: "v3",
    title: "Glossy Berry Night Out",
    thumbnail: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&w=600&q=80",
    productIds: ["lip-gloss-berry"]
  }
];

const BANNERS = [
  {
    title: "New Season Lip Edit",
    subtitle: "Up to 25% off on matte & satin lipsticks",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1600&q=80"
  },
  {
    title: "Bridal Glow Kit",
    subtitle: "Everything for your big day, curated for you",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1600&q=80"
  }
];
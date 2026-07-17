import type { Product } from '../types';

export const products: Product[] = [
  {
    id: "magnesium-body-spray",
    slug: "magnesium-body-spray",
    name: "Magnesium Body Spray",
    tagline: "Fast-acting topical muscle support",
    description: "Highly concentrated magnesium chloride sourced from the ancient Zechstein Seabed. Absorbs instantly to help ease tension and restore balance.",
    images: [
      "https://plus.unsplash.com/premium_photo-1732737781554-004f4f15ec42?q=80&w=530&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    ],
    hoverImage: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=600&fit=crop&auto=format&q=80",
    badge: "Best Seller",
    rating: 4.8, reviewCount: 1245, price: 599, mrp: 799, discount: 25,
    concerns: ["muscle-care", "pain-relief"],
    routine: ["post-workout-recovery", "evening-relaxation"],
    ingredients: ["magnesium"],
    category: "pain-relief", inventory: 100
  },
  {
    id: "deep-sleep-lotion",
    slug: "deep-sleep-magnesium-lotion",
    name: "Deep Sleep Magnesium Lotion",
    tagline: "Calms mind and relaxes body",
    description: "A rich, hydrating lotion blended with magnesium and soothing lavender essential oils to prepare your body for restorative sleep.",
    images: [
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=600&h=600&fit=crop&auto=format&q=80"
    ],
    hoverImage: "https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=600&h=600&fit=crop&auto=format&q=80",
    badge: "Best Seller",
    rating: 4.9, reviewCount: 892, price: 699, mrp: 899, discount: 22,
    concerns: ["sleep-routine"],
    routine: ["better-sleep-routine", "evening-relaxation"],
    ingredients: ["magnesium", "lavender"],
    category: "sleep-routine", inventory: 150
  },
  {
    id: "muscle-recovery-gel",
    slug: "muscle-recovery-gel",
    name: "Muscle Recovery Gel",
    tagline: "Cooling relief for active bodies",
    description: "An invigorating blend of peppermint and cooling botanicals that provides immediate comfort to tired, overworked muscles.",
    images: [
      "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=600&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&fit=crop&auto=format&q=80"
    ],
    hoverImage: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&fit=crop&auto=format&q=80",
    badge: "New",
    rating: 4.7, reviewCount: 134, price: 499, mrp: 649, discount: 23,
    concerns: ["muscle-care", "pain-relief"],
    routine: ["post-workout-recovery"],
    ingredients: ["peppermint", "herbal-actives"],
    category: "muscle-care", inventory: 80
  },
  {
    id: "niacinamide-skin-cream",
    slug: "niacinamide-skin-cream",
    name: "Niacinamide Skin Cream",
    tagline: "Restores barrier and balances tone",
    description: "A lightweight, everyday cream formulated with niacinamide and skin-supporting actives to reinforce the skin's natural barrier.",
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=600&fit=crop&auto=format&q=80"
    ],
    hoverImage: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=600&fit=crop&auto=format&q=80",
    badge: "Trending",
    rating: 4.6, reviewCount: 456, price: 449, mrp: 599, discount: 25,
    concerns: ["skin-health"],
    routine: ["morning-wellness", "workday-comfort"],
    ingredients: ["skin-supporting-actives"],
    category: "skin-health", inventory: 200
  },
  {
    id: "eucalyptus-nasal-inhaler",
    slug: "eucalyptus-nasal-inhaler",
    name: "Eucalyptus Nasal Inhaler",
    tagline: "Clears airways instantly",
    description: "A portable, potent blend of eucalyptus and peppermint essential oils to refresh the senses and support clear breathing.",
    images: [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1585232351809-4b8b52fcbf1a?w=600&h=600&fit=crop&auto=format&q=80"
    ],
    hoverImage: "https://images.unsplash.com/photo-1585232351809-4b8b52fcbf1a?w=600&h=600&fit=crop&auto=format&q=80",
    rating: 4.5, reviewCount: 312, price: 299, mrp: 399, discount: 25,
    concerns: ["nasal-comfort"],
    routine: ["travel-essentials", "workday-comfort"],
    ingredients: ["eucalyptus", "peppermint"],
    category: "nasal-comfort", inventory: 500
  },
  {
    id: "lavender-bath-soak",
    slug: "lavender-bath-soak",
    name: "Lavender Bath Soak",
    tagline: "A pre-sleep relaxation ritual",
    description: "Pure epsom salts infused with premium lavender essential oil. Designed to melt away the day's stress and prepare your body for rest.",
    images: [
      "https://plus.unsplash.com/premium_photo-1674739375749-7efe56fc8bbb?q=80&w=386&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1617897903246-719242758050?w=600&h=600&fit=crop&auto=format&q=80"
    ],
    hoverImage: "https://images.unsplash.com/photo-1617897903246-719242758050?w=600&h=600&fit=crop&auto=format&q=80",
    rating: 4.8, reviewCount: 521, price: 399, mrp: 499, discount: 20,
    concerns: ["sleep-routine", "muscle-care"],
    routine: ["evening-relaxation", "better-sleep-routine"],
    ingredients: ["epsom-salt", "lavender"],
    category: "sleep-routine", inventory: 150
  },
  {
    id: "pain-relief-patch-pack",
    slug: "pain-relief-patch-pack",
    name: "Pain Relief Patch Pack",
    tagline: "Targeted, long-lasting comfort",
    description: "Discreet adhesive patches delivering steady, localized relief to sore joints and muscles for up to 8 hours.",
    images: [
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1631390144636-f5e3b7a9a1de?w=600&h=600&fit=crop&auto=format&q=80"
    ],
    hoverImage: "https://images.unsplash.com/photo-1631390144636-f5e3b7a9a1de?w=600&h=600&fit=crop&auto=format&q=80",
    rating: 4.7, reviewCount: 632, price: 349, mrp: 449, discount: 22,
    concerns: ["pain-relief"],
    routine: ["workday-comfort", "travel-essentials"],
    ingredients: ["herbal-actives"],
    category: "pain-relief", inventory: 300
  },
  {
    id: "herbal-body-wash",
    slug: "herbal-body-wash",
    name: "Herbal Body Wash",
    tagline: "Gentle cleanse for daily use",
    description: "A purifying, sulfate-free body wash infused with botanical extracts that cleanse without stripping natural moisture.",
    images: [
      "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=600&h=600&fit=crop&auto=format&q=80"
    ],
    hoverImage: "https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=600&h=600&fit=crop&auto=format&q=80",
    badge: "New",
    rating: 4.5, reviewCount: 89, price: 349, mrp: 449, discount: 22,
    concerns: ["body-care", "skin-health"],
    routine: ["morning-wellness"],
    ingredients: ["herbal-actives"],
    category: "body-care", inventory: 250
  },
  {
    id: "epsom-salt-foot-soak",
    slug: "epsom-salt-foot-soak",
    name: "Epsom Salt Foot Soak",
    tagline: "Revives tired, aching feet",
    description: "A therapeutic blend specifically formulated for foot recovery, featuring high-grade epsom salt and deodorizing essential oils.",
    images: [
      "https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?w=600&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&auto=format&q=80"
    ],
    hoverImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop&auto=format&q=80",
    rating: 4.6, reviewCount: 215, price: 299, mrp: 399, discount: 25,
    concerns: ["muscle-care"],
    routine: ["evening-relaxation", "post-workout-recovery"],
    ingredients: ["epsom-salt", "peppermint"],
    category: "muscle-care", inventory: 180
  },
  {
    id: "peppermint-roll-on",
    slug: "peppermint-roll-on",
    name: "Peppermint Roll-On",
    tagline: "On-the-go tension tamer",
    description: "A convenient rollerball applicator dispensing a cooling peppermint blend to pulse points to help relieve stress and minor headaches.",
    images: [
      "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=600&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=600&fit=crop&auto=format&q=80"
    ],
    hoverImage: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=600&fit=crop&auto=format&q=80",
    badge: "Sale",
    rating: 4.8, reviewCount: 421, price: 249, mrp: 329, discount: 24,
    concerns: ["pain-relief"],
    routine: ["workday-comfort", "travel-essentials"],
    ingredients: ["peppermint"],
    category: "pain-relief", inventory: 400
  },
  {
    id: "oat-aloe-skin-lotion",
    slug: "oat-aloe-skin-lotion",
    name: "Oat & Aloe Skin Lotion",
    tagline: "Soothes sensitive, dry skin",
    description: "A comforting formula combining colloidal oatmeal and aloe vera to calm irritation and provide deep, lasting hydration.",
    images: [
      "https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=600&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=600&fit=crop&auto=format&q=80"
    ],
    hoverImage: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=600&fit=crop&auto=format&q=80",
    rating: 4.7, reviewCount: 378, price: 399, mrp: 499, discount: 20,
    concerns: ["skin-health", "body-care"],
    routine: ["morning-wellness", "evening-relaxation"],
    ingredients: ["oats", "skin-supporting-actives"],
    category: "skin-health", inventory: 220
  },
  {
    id: "wellness-travel-kit",
    slug: "wellness-travel-kit",
    name: "Wellness Travel Kit",
    tagline: "Your routine, anywhere",
    description: "A curated selection of our best-sellers in TSA-approved sizes. Includes mini magnesium spray, nasal inhaler, and roll-on.",
    images: [
      "https://images.unsplash.com/photo-1556228841-a3c527ebefe5?w=600&h=600&fit=crop&auto=format&q=80",
      "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=600&h=600&fit=crop&auto=format&q=80"
    ],
    hoverImage: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=600&h=600&fit=crop&auto=format&q=80",
    badge: "Sale", isSoldOut: true,
    rating: 4.9, reviewCount: 156, price: 899, mrp: 1299, discount: 31,
    concerns: ["body-care", "pain-relief"],
    routine: ["travel-essentials"],
    ingredients: ["magnesium", "peppermint", "eucalyptus"],
    category: "body-care", inventory: 0
  }
];

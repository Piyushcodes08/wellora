import type { Review, Article } from '../types';

export const reviews: Review[] = [
  {
    id: "r1", name: "Priya S.", city: "Mumbai", rating: 5,
    title: "Life-changing for my workouts",
    testimonial: "The Magnesium Body Spray has completely changed how I recover from the gym. I use it immediately after showering and the difference in soreness the next day is incredible.",
    concern: "Muscle Soreness", productId: "magnesium-body-spray", productName: "Magnesium Body Spray",
    duration: "Using for 2 months", verified: true, initials: "PS"
  },
  {
    id: "r2", name: "Rahul M.", city: "Bengaluru", rating: 5,
    title: "Finally, deep sleep",
    testimonial: "I've struggled with restless legs for years. Applying the Deep Sleep lotion before bed has become my non-negotiable routine. I fall asleep faster and wake up refreshed.",
    concern: "Sleep Trouble", productId: "deep-sleep-lotion", productName: "Deep Sleep Magnesium Lotion",
    duration: "Using for 4 months", verified: true, initials: "RM"
  },
  {
    id: "r3", name: "Anita K.", city: "Delhi", rating: 4,
    title: "Great for travel",
    testimonial: "The Peppermint roll-on is always in my bag. Delhi traffic gives me headaches and a quick swipe on my temples provides instant cooling relief.",
    concern: "Stress & Tension", productId: "peppermint-roll-on", productName: "Peppermint Roll-On",
    duration: "Using for 1 month", verified: true, initials: "AK"
  },
  {
    id: "r4", name: "Vikram R.", city: "Chennai", rating: 5,
    title: "Soothed my dry skin",
    testimonial: "The Oat & Aloe lotion is the only thing that works for my sensitive skin during winters. It's not greasy but keeps me moisturized all day.",
    concern: "Dry Skin", productId: "oat-aloe-skin-lotion", productName: "Oat & Aloe Skin Lotion",
    duration: "Using for 6 months", verified: true, initials: "VR"
  },
  {
    id: "r5", name: "Sneha P.", city: "Pune", rating: 5,
    title: "Must have for office workers",
    testimonial: "Sitting at a desk all day wreaks havoc on my shoulders. The Muscle Recovery gel works so fast and the cooling sensation lasts a long time.",
    concern: "Joint Pain", productId: "muscle-recovery-gel", productName: "Muscle Recovery Gel",
    duration: "Using for 3 weeks", verified: true, initials: "SP"
  },
  {
    id: "r6", name: "Amit T.", city: "Hyderabad", rating: 4,
    title: "Clears me up instantly",
    testimonial: "I bought the Eucalyptus inhaler on a whim and now I use it daily. It's so refreshing, especially during allergy season.",
    concern: "Congestion", productId: "eucalyptus-nasal-inhaler", productName: "Eucalyptus Nasal Inhaler",
    duration: "Using for 2 months", verified: true, initials: "AT"
  },
  {
    id: "r7", name: "Kavita J.", city: "Ahmedabad", rating: 5,
    title: "My Sunday ritual",
    testimonial: "The Lavender bath soak is pure luxury. It smells authentic, not like fake perfume, and leaves my body feeling completely relaxed.",
    concern: "Stress & Tension", productId: "lavender-bath-soak", productName: "Lavender Bath Soak",
    duration: "Using for 1 year", verified: true, initials: "KJ"
  },
  {
    id: "r8", name: "Suresh N.", city: "Kochi", rating: 5,
    title: "Patches that actually stick",
    testimonial: "I've tried many pain patches but these are the best. They stay on even when I'm active and provide steady relief to my lower back.",
    concern: "Joint Pain", productId: "pain-relief-patch-pack", productName: "Pain Relief Patch Pack",
    duration: "Using for 5 months", verified: true, initials: "SN"
  }
];

export const articles: Article[] = [
  {
    id: "a1",
    title: "The Science of Magnesium for Muscle Recovery",
    expert: "Dr. Aarti Sharma",
    qualification: "Sports Medicine Specialist",
    // Sports recovery gel / muscle product
    thumbnail: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=500&h=300&fit=crop&auto=format&q=80",
    readTime: "4 min read",
    topic: "Recovery"
  },
  {
    id: "a2",
    title: "Building a Better Wind-Down Routine",
    expert: "Karan Desai",
    qualification: "Sleep Consultant",
    // Lavender sleep oil / nighttime skincare
    thumbnail: "https://images.unsplash.com/photo-1617897903246-719242758050?w=500&h=300&fit=crop&auto=format&q=80",
    readTime: "5 min read",
    topic: "Sleep"
  },
  {
    id: "a3",
    title: "Why Your Skin Barrier Matters",
    expert: "Dr. Neha Patel",
    qualification: "Dermatologist",
    // Skincare serum / face cream products
    thumbnail: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&h=300&fit=crop&auto=format&q=80",
    readTime: "3 min read",
    topic: "Skin Health"
  },
  {
    id: "a4",
    title: "Managing Desk-Job Tension Effectively",
    expert: "Vikram Singh",
    qualification: "Physiotherapist",
    // Roll-on / pain relief product on desk
    thumbnail: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=500&h=300&fit=crop&auto=format&q=80",
    readTime: "6 min read",
    topic: "Wellness"
  },
  {
    id: "a5",
    title: "The Power of Essential Oils in Daily Life",
    expert: "Pooja Verma",
    qualification: "Aromatherapist",
    // Essential oil dropper bottles collection
    thumbnail: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500&h=300&fit=crop&auto=format&q=80",
    readTime: "4 min read",
    topic: "Ingredients"
  },
  {
    id: "a6",
    title: "Exercising with Joint Discomfort",
    expert: "Dr. Rohan Iyer",
    qualification: "Orthopedic Surgeon",
    // Pain relief / topical healthcare products
    thumbnail: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&h=300&fit=crop&auto=format&q=80",
    readTime: "5 min read",
    topic: "Active Living"
  }
];

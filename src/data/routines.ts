import type { Routine } from '../types';

export const routines: Routine[] = [
  {
    id: "morning-wellness",
    name: "Morning Wellness",
    useCase: "Start your day balanced",
    // Face wash + skincare product bottles flat lay
    image: "https://images.unsplash.com/photo-1748639582818-391e2849beca?q=80&w=569&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    startingPrice: 349,
    productIds: ["niacinamide-skin-cream", "herbal-body-wash"]
  },
  {
    id: "workday-comfort",
    name: "Workday Comfort",
    useCase: "Stay focused and tension-free",
    // Roll-on & small wellness product bottles
    image: "https://images.unsplash.com/photo-1670201202961-dce15b9e6939?q=80&w=629&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    startingPrice: 249,
    productIds: ["peppermint-roll-on", "pain-relief-patch-pack"]
  },
  {
    id: "post-workout-recovery",
    name: "Post-Workout Recovery",
    useCase: "Bounce back faster",
    // Gel tubes / sports recovery product
    image: "https://images.unsplash.com/photo-1774620714979-2c258294fa48?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    startingPrice: 499,
    productIds: ["magnesium-body-spray", "muscle-recovery-gel", "epsom-salt-foot-soak"]
  },
  {
    id: "evening-relaxation",
    name: "Evening Relaxation",
    useCase: "Unwind after a long day",
    // Bath salts / relaxation product jars
    image: "https://images.unsplash.com/photo-1763812770943-0b76492a38f0?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    startingPrice: 399,
    productIds: ["lavender-bath-soak", "magnesium-body-spray"]
  },
  {
    id: "better-sleep-routine",
    name: "Better Sleep Routine",
    useCase: "Prepare for deep rest",
    // Lavender essential oil / sleep product bottles
    image: "https://images.unsplash.com/photo-1748640762745-9346efc11cb4?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    startingPrice: 399,
    productIds: ["deep-sleep-lotion", "lavender-bath-soak"]
  },
  {
    id: "travel-essentials",
    name: "Travel Essentials",
    useCase: "Comfort on the go",
    // Travel-size skincare product kit / miniatures
    image: "https://images.unsplash.com/photo-1773565744218-d8d11de58362?q=80&w=580&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    startingPrice: 249,
    productIds: ["wellness-travel-kit", "eucalyptus-nasal-inhaler", "peppermint-roll-on"]
  }
];

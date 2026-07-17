import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  HeartPulse,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { Link } from "wouter";

type HeroSlide = {
  id: number;
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  image: string;
  imagePosition?: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  accentColor: string;
};

const slides: HeroSlide[] = [
  {
    id: 1,
    eyebrow: "Everyday Wellness Essentials",
    title: "Feel Better.",
    highlight: "Live Active.",
    description:
      "Thoughtfully developed personal-care and wellness products designed to support your everyday routine.",
    // Skincare & wellness product bottles flat lay
    image: "/src/assets/bg.png",
    imagePosition: "center 40%",
    primaryCta: { label: "Shop Best Sellers", href: "/shop" },
    secondaryCta: { label: "Explore Routines", href: "/routines" },
    accentColor: "#a9e8d0",
  },
  {
    id: 2,
    eyebrow: "Recovery & Joint Care",
    title: "Targeted Relief.",
    highlight: "Everyday Comfort.",
    description:
      "Explore wellness solutions created to complement your muscle recovery, mobility, and joint-care routine.",
    // Gel cream tubes & medical product close-up
    image: "/src/assets/bg2.png",
    imagePosition: "center 30%",
    primaryCta: { label: "Shop Recovery Care", href: "/shop" },
    secondaryCta: { label: "Find Your Product", href: "/shop" },
    accentColor: "#e8ff70",
  },
  {
    id: 3,
    eyebrow: "Skincare & Body Care",
    title: "Glow Deeply.",
    highlight: "Feel Refreshed.",
    description:
      "Premium serums, face creams, body wash and oils — crafted to nourish your skin from morning to night.",
    // Skincare serum dropper bottles collection
    image: "/src/assets/bg3.png",
    imagePosition: "center 50%",
    primaryCta: { label: "Shop Skincare", href: "/shop" },
    secondaryCta: { label: "Build a Routine", href: "/routines" },
    accentColor: "#a9e8d0",
  },
];

const AUTOPLAY_DELAY = 6000;

const trustBadges = [
  { icon: ShieldCheck, label: "Secure Checkout" },
  { icon: BadgeCheck, label: "Quality Focused" },
  { icon: HeartPulse, label: "Wellness Support" },
  { icon: Truck, label: "Free Ship ₹999+" },
];

export const HeroSection: React.FC = () => {
  const [current, setCurrent] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [isHovered, setIsHovered] = React.useState(false);
  const shouldReduceMotion = useReducedMotion();

  const activeSlide = slides[current];

  const goTo = React.useCallback((i: number) => setCurrent(i), []);

  const prev = React.useCallback(
    () => setCurrent((c) => (c === 0 ? slides.length - 1 : c - 1)),
    [],
  );

  const next = React.useCallback(
    () => setCurrent((c) => (c + 1) % slides.length),
    [],
  );

  /* Autoplay — uses a ref for the interval so it never goes stale */
  const isPlayingRef = React.useRef(isPlaying);
  const isHoveredRef = React.useRef(isHovered);
  isPlayingRef.current = isPlaying;
  isHoveredRef.current = isHovered;

  React.useEffect(() => {
    if (shouldReduceMotion) return;
    const t = window.setInterval(() => {
      if (isPlayingRef.current && !isHoveredRef.current) {
        setCurrent((c) => (c + 1) % slides.length);
      }
    }, AUTOPLAY_DELAY);
    return () => window.clearInterval(t);
  }, [shouldReduceMotion]);

  /* Keyboard nav */
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") setCurrent((c) => (c + 1) % slides.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev]);

  return (
    <section
      aria-label="Featured wellness products"
      aria-roledescription="carousel"
      className="relative isolate h-dvh overflow-hidden bg-[#071b18]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ── Background image ─────────────────────────────────────── */}
      <AnimatePresence initial={false}>
        <motion.div
          key={activeSlide.id}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <img
            src={activeSlide.image}
            alt=""
            aria-hidden="true"
            fetchPriority={current === 0 ? "high" : "auto"}
            loading={current === 0 ? "eager" : "lazy"}
            decoding="async"
            className="h-dvh w-full object-cover"
            style={{ objectPosition: activeSlide.imagePosition }}
          />
          {/* layered overlays for legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#061916]/92 via-[#061916]/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061916]/70 via-transparent to-[#061916]/20" />
        </motion.div>
      </AnimatePresence>

      {/* ── Ambient glow ─────────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute -left-48 top-24 h-96 w-96 rounded-full bg-emerald-400/10 blur-[130px]" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-teal-300/8 blur-[100px]" />

      {/* ── Slide content ─────────────────────────────────────────── */}
      <div className="relative z-10 flex h-full flex-col justify-center px-5 pb-24 pt-20 sm:px-8 sm:pb-28 sm:pt-24 lg:px-16 xl:px-20">
        <div className="mx-auto w-full max-w-7xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -20 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.65, delay: 0.1 }}
              className="max-w-2xl"
            >
              {/* Eyebrow */}
              <div className="mb-5 inline-flex items-center gap-2 border border-white/20 bg-white/10 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-100 backdrop-blur-md sm:text-xs">
                <Sparkles size={14} aria-hidden />
                {activeSlide.eyebrow}
              </div>

              {/* Headline */}
              <h1 className="font-[Manrope] text-4xl font-extrabold leading-[1.0] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
                {activeSlide.title}
                <span
                  className="mt-1 block"
                  style={{ color: activeSlide.accentColor }}
                >
                  {activeSlide.highlight}
                </span>
              </h1>

              {/* Description */}
              <p className="mt-5 max-w-lg text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                {activeSlide.description}
              </p>

              {/* CTAs */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href={activeSlide.primaryCta.href}
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 bg-[#e8ff70] px-7 text-sm font-bold text-[#10201b] transition-all duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#e8ff70]/50 sm:h-14 sm:w-auto sm:text-base"
                >
                  {activeSlide.primaryCta.label}
                  <ArrowRight
                    size={18}
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  href={activeSlide.secondaryCta.href}
                  className="inline-flex h-12 w-full items-center justify-center border border-white/30 bg-white/10 px-7 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:border-white/60 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30 sm:h-14 sm:w-auto sm:text-base"
                >
                  {activeSlide.secondaryCta.label}
                </Link>
              </div>

              {/* Trust badges */}
              <div className="mt-8 hidden items-center gap-5 border-t border-white/10 pt-6 sm:flex lg:gap-8">
                {trustBadges.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-xs font-semibold text-white/60">
                    <Icon size={16} className="text-[#a9e8d0]" aria-hidden />
                    {label}
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── Slide counter (right side, desktop) ───────────────────── */}
      <div className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex xl:right-10">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1 rounded-full transition-all duration-500 ${
              i === current ? "w-8 bg-[#e8ff70]" : "w-4 bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}
      </div>

      {/* ── Bottom control bar ────────────────────────────────────── */}
      <div className="absolute inset-x-0 bottom-0 z-20 border-t  border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 sm:py-4 lg:px-16 xl:px-20">

          {/* Progress dots + counter */}
          <div className="flex flex-1 items-center gap-2.5" role="tablist" aria-label="Slide navigation">
            {slides.map((slide, i) => {
              const isActive = current === i;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${i + 1}: ${slide.title} ${slide.highlight}`}
                  onClick={() => goTo(i)}
                  className={`relative h-1 overflow-hidden rounded-full transition-all duration-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff70] ${
                    isActive ? "w-12 bg-white/20" : "w-6 bg-white/20 hover:bg-white/40"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      key={`${slide.id}-${isPlaying}`}
                      className="absolute inset-y-0 left-0 bg-[#e8ff70]"
                      initial={{ width: "0%" }}
                      animate={{
                        width: isPlaying && !isHovered && !shouldReduceMotion ? "100%" : "30%",
                      }}
                      transition={{
                        duration: isPlaying && !isHovered && !shouldReduceMotion ? AUTOPLAY_DELAY / 1000 : 0.2,
                        ease: "linear",
                      }}
                    />
                  )}
                </button>
              );
            })}

            <span className="ml-1 hidden text-[11px] font-semibold tabular-nums tracking-widest text-white/50 sm:inline">
              {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {!shouldReduceMotion && (
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                className="hidden h-9 w-9 place-items-center border border-white/20 text-white transition hover:border-white/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff70] sm:grid sm:h-10 sm:w-10"
              >
                {isPlaying ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
              </button>
            )}

            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="grid h-9 w-9 place-items-center border border-white/20 text-white transition hover:border-white/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff70] sm:h-10 sm:w-10"
            >
              <ArrowLeft size={16} aria-hidden />
            </button>

            <button
              type="button"
              onClick={() => setCurrent((c) => (c + 1) % slides.length)}
              aria-label="Next slide"
              className="grid h-9 w-9 place-items-center bg-white text-[#10201b] transition hover:bg-[#e8ff70] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff70] sm:h-10 sm:w-10"
            >
              <ArrowRight size={16} aria-hidden />
            </button>
          </div>
        </div>
      </div>

      {/* Screen-reader live region */}
      <p className="sr-only" aria-live="polite">
        Slide {current + 1} of {slides.length}: {activeSlide.title} {activeSlide.highlight}
      </p>
    </section>
  );
};

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  MessageSquareText,
  Quote,
  Star,
} from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { Link } from "wouter";
import { reviews } from "../data/mockData";

export const CustomerStoriesSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    skipSnaps: false,
    containScroll: "trimSnaps",
  });

  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [scrollSnaps, setScrollSnaps] = React.useState<number[]>([]);
  const [canScrollPrevious, setCanScrollPrevious] =
    React.useState(false);
  const [canScrollNext, setCanScrollNext] = React.useState(false);

  const scrollPrevious = React.useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = React.useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const scrollTo = React.useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi],
  );

  const updateCarouselState = React.useCallback(() => {
    if (!emblaApi) return;

    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrevious(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  React.useEffect(() => {
    if (!emblaApi) return;

    setScrollSnaps(emblaApi.scrollSnapList());
    updateCarouselState();

    emblaApi.on("select", updateCarouselState);
    emblaApi.on("reInit", updateCarouselState);

    return () => {
      emblaApi.off("select", updateCarouselState);
      emblaApi.off("reInit", updateCarouselState);
    };
  }, [emblaApi, updateCarouselState]);

  const averageRating =
    reviews.length > 0
      ? reviews.reduce(
          (total, review) => total + review.rating,
          0,
        ) / reviews.length
      : 0;

  const verifiedReviewCount = reviews.filter(
    (review) => review.verified,
  ).length;

  return (
    <section
      aria-labelledby="customer-stories-heading"
      className="relative isolate overflow-hidden bg-[#071b18] py-16 text-white sm:py-20 lg:py-28"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute -left-40 top-16 h-[420px] w-[420px] rounded-full bg-[#2e9175]/15 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="absolute -right-48 bottom-0 h-[480px] w-[480px] rounded-full bg-[#e8ff70]/10 blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Heading */}
        <motion.div
          initial={
            shouldReduceMotion ? false : { opacity: 0, y: 24 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-12 grid gap-8 border-b border-white/15 pb-9 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12"
        >
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#a9e8d0]">
              <span className="h-px w-8 bg-[#a9e8d0]" />
              <MessageSquareText size={16} aria-hidden="true" />
              Customer stories
            </div>

            <h2
              id="customer-stories-heading"
              className="font-[Manrope] text-2xl font-bold leading-[1.04] tracking-[-0.045em] text-white sm:text-3xl lg:text-4xl"
            >
              Real routines.
              <span className="block text-[#a9e8d0]">
                Real experiences.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
              Discover how customers include Wellora products in their
              personal-care and everyday wellness routines.
            </p>
          </div>

          {/* Review summary */}
          <div className="grid grid-cols-2 border border-white/15 bg-white/[0.04] backdrop-blur-sm w-full sm:w-auto sm:min-w-[260px]">
            <div className="border-r border-white/15 px-5 py-4 sm:px-7">
              <div className="flex items-end gap-2">
                <span className="font-[Manrope] text-3xl font-bold text-white">
                  {averageRating.toFixed(1)}
                </span>
                <span className="mb-1 text-xs text-white/50">
                  / 5
                </span>
              </div>

              <div
                className="mt-2 flex gap-0.5 text-[#e8ff70]"
                aria-label={`${averageRating.toFixed(
                  1,
                )} out of 5 average rating`}
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={13}
                    fill={
                      index < Math.round(averageRating)
                        ? "currentColor"
                        : "none"
                    }
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white/45">
                Average rating
              </p>
            </div>

            <div className="px-5 py-4 sm:px-7">
              <span className="font-[Manrope] text-3xl font-bold text-white">
                {verifiedReviewCount}
              </span>

              <div className="mt-2 flex items-center gap-1.5 text-[#a9e8d0]">
                <BadgeCheck size={14} aria-hidden="true" />
                <span className="text-xs font-semibold">
                  Verified
                </span>
              </div>

              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white/45">
                Customer reviews
              </p>
            </div>
          </div>
        </motion.div>

        {/* Carousel controls */}
        <div className="mb-6 flex items-center justify-between gap-5">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/50">
            Selected customer experiences
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={scrollPrevious}
              disabled={!canScrollPrevious}
              aria-label="Show previous reviews"
              className="grid h-12 w-12 place-items-center border border-white/20 text-white transition duration-300 hover:border-[#a9e8d0] hover:bg-[#a9e8d0] hover:text-[#071b18] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#a9e8d0]/20 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={scrollNext}
              disabled={!canScrollNext}
              aria-label="Show next reviews"
              className="grid h-12 w-12 place-items-center bg-[#e8ff70] text-[#10201b] transition duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#e8ff70]/25 disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={emblaRef}
          className="overflow-hidden"
          aria-roledescription="carousel"
          aria-label="Customer reviews"
        >
          <div className="-ml-4 flex touch-pan-y sm:-ml-5 lg:-ml-6">
            {reviews.map((review, index) => {
              const normalizedRating = Math.min(
                5,
                Math.max(0, Math.round(review.rating)),
              );

              return (
                <div
                  key={review.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Review ${index + 1} of ${
                    reviews.length
                  }`}
                  className="min-w-0 flex-[0_0_90%] pl-4 sm:flex-[0_0_55%] sm:pl-5 lg:flex-[0_0_36%] lg:pl-6 xl:flex-[0_0_33.333%]"
                >
                  <motion.article
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 24 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.55,
                      delay: shouldReduceMotion
                        ? 0
                        : Math.min(index, 2) * 0.08,
                    }}
                    className="group relative flex h-full min-h-[320px] flex-col border border-white/15 bg-white/[0.065] p-5 backdrop-blur-md transition duration-500 hover:border-[#a9e8d0]/45 hover:bg-white/[0.09] sm:min-h-[380px] sm:p-7 lg:min-h-[430px]"
                  >
                    {/* Review header */}
                    <div className="mb-8 flex items-start justify-between gap-5">
                      <div>
                        <div
                          className="flex gap-1 text-[#e8ff70]"
                          aria-label={`${normalizedRating} out of 5 stars`}
                        >
                          {Array.from({ length: 5 }).map(
                            (_, starIndex) => (
                              <Star
                                key={starIndex}
                                size={15}
                                strokeWidth={1.8}
                                fill={
                                  starIndex < normalizedRating
                                    ? "currentColor"
                                    : "none"
                                }
                                className={
                                  starIndex < normalizedRating
                                    ? ""
                                    : "text-white/25"
                                }
                                aria-hidden="true"
                              />
                            ),
                          )}
                        </div>

                        <span className="mt-2 block text-[10px] font-bold uppercase tracking-[0.14em] text-white/40">
                          {normalizedRating}.0 rating
                        </span>
                      </div>

                      <Quote
                        size={36}
                        strokeWidth={1.2}
                        className="text-[#a9e8d0]/30 transition-colors duration-300 group-hover:text-[#a9e8d0]/60"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Review content */}
                    <blockquote className="flex flex-1 flex-col">
                      <h3 className="font-[Manrope] text-xl font-bold leading-7 tracking-[-0.02em] text-white">
                        “{review.title}”
                      </h3>

                      <p className="mt-4 line-clamp-6 text-sm leading-7 text-white/65">
                        {review.testimonial}
                      </p>
                    </blockquote>

                    {/* Product */}
                    <div className="mt-8 border-y border-white/15 py-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/40">
                        Product purchased
                      </p>

                      <p className="mt-1.5 line-clamp-1 text-sm font-semibold text-[#a9e8d0]">
                        {review.productName}
                      </p>
                    </div>

                    {/* Customer */}
                    <div className="mt-5 flex items-center gap-3">
                      <div className="grid h-11 w-11 shrink-0 place-items-center border border-[#a9e8d0]/30 bg-[#a9e8d0]/10 font-[Manrope] text-sm font-bold text-[#a9e8d0]">
                        {review.initials}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-sm font-bold text-white">
                            {review.name}
                          </span>

                          {review.verified && (
                            <BadgeCheck
                              size={15}
                              className="shrink-0 text-[#a9e8d0]"
                              aria-label="Verified customer"
                            />
                          )}
                        </div>

                        <p className="mt-0.5 truncate text-xs text-white/45">
                          {review.city}
                          {review.verified
                            ? " · Verified purchase"
                            : ""}
                        </p>
                      </div>
                    </div>

                    {/* Hover line */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#e8ff70] transition-transform duration-500 group-hover:scale-x-100"
                    />
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pagination and CTA */}
        <div className="mt-9 flex flex-col gap-7 border-t border-white/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Select review group"
          >
            {scrollSnaps.map((_, index) => {
              const isSelected = selectedIndex === index;

              return (
                <button
                  key={index}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Go to review group ${index + 1}`}
                  onClick={() => scrollTo(index)}
                  className={`h-1.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff70] ${
                    isSelected
                      ? "w-10 bg-[#e8ff70]"
                      : "w-4 bg-white/25 hover:bg-white/50"
                  }`}
                />
              );
            })}
          </div>

          <Link
            href="/reviews"
            className="group inline-flex min-h-12 w-fit items-center justify-center gap-2 border border-white/25 px-6 py-3 text-sm font-bold text-white transition duration-300 hover:border-white hover:bg-white hover:text-[#10201b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/20"
          >
            View all reviews
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Review disclaimer */}
        <p className="mt-7 max-w-3xl text-xs leading-5 text-white/40">
          Customer experiences are personal and individual results may vary.
          Reviews should not be interpreted as medical advice or guaranteed
          product outcomes.
        </p>
      </div>
    </section>
  );
};
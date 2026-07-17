import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  PackageOpen,
  Sparkles,
} from "lucide-react";
import { Link } from "wouter";
import { routines } from "../data/routines";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export const RoutineSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="routines-heading"
      className="relative overflow-hidden bg-[#f3f7f5] py-16 sm:py-20 lg:py-28"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-[#2e9175]/10 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-48 right-0 h-[480px] w-[480px] rounded-full bg-[#e8ff70]/10 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Heading */}
        <motion.div
          initial={
            shouldReduceMotion ? false : { opacity: 0, y: 22 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-10 flex flex-col justify-between gap-7 border-b border-[#d7e2de] pb-8 md:flex-row md:items-end lg:mb-12"
        >
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#23745f]">
              <span className="h-px w-8 bg-[#23745f]" />
              <CalendarCheck size={16} aria-hidden="true" />
              Guided wellness
            </div>

            <h2
              id="routines-heading"
              className="font-[Manrope] text-2xl font-bold leading-[1.05] tracking-[-0.045em] text-[#10201b] sm:text-3xl lg:text-4xl"
            >
              Build a routine
              <span className="block text-[#23745f]">
                that fits your day.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#63736d] sm:text-base sm:leading-8">
              Explore thoughtfully grouped products designed to make your
              everyday personal-care and wellness routine easier to follow.
            </p>
          </div>

          <Link
            href="/routines"
            className="group inline-flex min-h-12 w-fit items-center justify-center gap-2 border border-[#b9cdc5] bg-white px-6 py-3 text-sm font-bold text-[#10201b] transition duration-300 hover:border-[#23745f] hover:bg-[#23745f] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
          >
            View all routines
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Routine cards */}
        {routines.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {routines.map((routine, index) => {
              const productCount = routine.productIds?.length ?? 0;

              return (
                <motion.article
                  key={routine.id}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 28 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.6,
                    delay: shouldReduceMotion
                      ? 0
                      : (index % 3) * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative min-w-0"
                >
                  <Link
                    href={`/routine/${routine.id}`}
                    aria-label={`Explore ${routine.name} routine`}
                    className="flex h-full flex-col bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/25"
                  >
                    {/* Image */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#dfe8e4]">
                      <img
                        src={routine.image}
                        alt={`${routine.name} wellness routine`}
                        loading={index < 3 ? "eager" : "lazy"}
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#071b18]/80 via-[#071b18]/15 to-black/5" />

                      {/* Card number */}
                      <span className="absolute right-4 top-4 border border-white/25 bg-[#071b18]/55 px-2.5 py-1.5 font-[Manrope] text-[10px] font-bold tracking-[0.14em] text-white backdrop-blur-md sm:right-5 sm:top-5">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* Product count */}
                      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 border border-white/25 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#10201b] backdrop-blur-md sm:left-5 sm:top-5">
                        <PackageOpen
                          size={13}
                          className="text-[#23745f]"
                          aria-hidden="true"
                        />
                        {productCount}{" "}
                        {productCount === 1 ? "product" : "products"}
                      </span>

                      {/* Use case */}
                      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                        <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#dfffa0]">
                          <Sparkles size={13} aria-hidden="true" />
                          {routine.useCase}
                        </div>

                        <h3 className="font-[Manrope] text-2xl font-bold leading-tight tracking-[-0.035em] text-white sm:text-3xl">
                          {routine.name}
                        </h3>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex flex-1 flex-col border border-t-0 border-[#d9e4df] p-5 sm:p-6">
                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#71817c]">
                            Routine pricing
                          </p>

                          <p className="mt-1 font-[Manrope] text-xl font-bold tracking-[-0.02em] text-[#10201b]">
                            From{" "}
                            {formatCurrency(routine.startingPrice)}
                          </p>
                        </div>

                        <div className="grid h-11 w-11 shrink-0 place-items-center border border-[#c8d9d3] text-[#23745f] transition duration-300 group-hover:border-[#23745f] group-hover:bg-[#23745f] group-hover:text-white">
                          <ArrowRight
                            size={18}
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover:translate-x-0.5"
                          />
                        </div>
                      </div>

                      <div className="mt-5 flex items-center gap-2 border-t border-[#e0e8e5] pt-4 text-xs font-medium text-[#63736d]">
                        <CheckCircle2
                          size={15}
                          className="shrink-0 text-[#23745f]"
                          aria-hidden="true"
                        />
                        View products and routine details
                      </div>
                    </div>

                    {/* Hover line */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#23745f] transition-transform duration-500 group-hover:scale-x-100"
                    />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="border border-[#d9e4df] bg-white px-6 py-14 text-center">
            <CalendarCheck
              size={32}
              className="mx-auto text-[#8da198]"
              aria-hidden="true"
            />

            <h3 className="mt-4 font-[Manrope] text-xl font-bold text-[#10201b]">
              New routines are coming soon
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#71817c]">
              We’re preparing practical personal-care and wellness routines
              for different everyday needs.
            </p>

            <Link
              href="/shop"
              className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 bg-[#23745f] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
            >
              Explore products
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        )}

        {/* Bottom information */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#d7e2de] pt-7 sm:flex-row sm:items-start">
          <p className="max-w-3xl text-xs leading-5 text-[#71817c]">
            Suggested routines are provided for general product discovery.
            Product suitability may vary. Always review the individual
            product instructions, ingredients and warnings before use.
          </p>

          <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.15em] text-[#23745f]">
            Build responsibly
          </span>
        </div>
      </div>
    </section>
  );
};
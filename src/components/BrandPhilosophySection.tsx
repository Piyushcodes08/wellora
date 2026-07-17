import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  FlaskConical,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";
import { Link } from "wouter";

type PhilosophyItem = {
  number: string;
  icon: React.ElementType;
  title: string;
  description: string;
};

const philosophyItems: PhilosophyItem[] = [
  {
    number: "01",
    icon: FlaskConical,
    title: "Purposeful Formulations",
    description:
      "Every ingredient is selected for a clear purpose, with transparent product information to help you make informed wellness choices.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Designed for Confidence",
    description:
      "Our products are developed with careful attention to quality, usability and consistency across your everyday routine.",
  },
  {
    number: "03",
    icon: HeartPulse,
    title: "Made for Everyday Life",
    description:
      "Practical formats and uncomplicated routines make it easier to include personal care and wellness in your day.",
  },
];

export const BrandPhilosophySection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="brand-philosophy-heading"
      className="relative isolate overflow-hidden bg-[#071b18] py-16 text-white sm:py-20 lg:py-28"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-emerald-400/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-48 bottom-0 h-[460px] w-[460px] rounded-full bg-[#e8ff70]/5 blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16 xl:gap-24">
          {/* Image */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, x: -32 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#123d33]">
                <img
                  src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1000&h=1250&fit=crop&auto=format&q=85"
                  alt="A person practising meditation as part of an everyday wellness routine"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071b18]/75 via-transparent to-transparent" />

                {/* Image caption */}
                <div className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-[#071b18]/50 p-5 backdrop-blur-md sm:p-6">
                  <div className="flex items-center gap-3">
                    <BadgeCheck
                      size={22}
                      className="shrink-0 text-[#dfffa0]"
                      aria-hidden="true"
                    />

                    <p className="text-sm font-semibold leading-6 text-white/90">
                      Practical wellness designed around real routines.
                    </p>
                  </div>
                </div>

                {/* Inner frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 border border-white/25"
                />
              </div>

              {/* Image reference number */}
              <div className="absolute -bottom-5 right-5 border border-white/15 bg-[#123d33] px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#dfffa0] sm:right-8">
                Our philosophy
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, x: 32 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.8,
              delay: shouldReduceMotion ? 0 : 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-7"
          >
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#a9e8d0]">
              <span className="h-px w-8 bg-[#a9e8d0]" />
              Why we exist
            </div>

            <h2
              id="brand-philosophy-heading"
              className="max-w-3xl font-[Manrope] text-2xl font-bold leading-[1.05] tracking-[-0.045em] text-white sm:text-3xl lg:text-4xl"
            >
              Wellness made for
              <span className="block text-[#a9e8d0]">real life.</span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              We believe personal care should be clear, dependable and easy to
              include in your day—without unnecessary complexity.
            </p>

            {/* Philosophy items */}
            <div className="mt-10 border-t border-white/15">
              {philosophyItems.map(
                ({ number, icon: Icon, title, description }, index) => (
                  <motion.article
                    key={number}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 18 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.5,
                      delay: shouldReduceMotion ? 0 : index * 0.08,
                    }}
                    className="group grid grid-cols-[auto_1fr] gap-4 border-b border-white/15 py-6 sm:grid-cols-[56px_1fr_auto] sm:items-start sm:gap-6"
                  >
                    <span className="pt-1 font-[Manrope] text-sm font-bold tracking-[0.1em] text-[#a9e8d0]">
                      {number}
                    </span>

                    <div>
                      <h3 className="font-[Manrope] text-lg font-bold text-white sm:text-xl">
                        {title}
                      </h3>

                      <p className="mt-2 max-w-xl text-sm leading-6 text-white/65 sm:text-base sm:leading-7">
                        {description}
                      </p>
                    </div>

                    <div className="col-start-2 row-start-2 flex h-10 w-10 items-center justify-center border border-white/15 bg-white/5 text-[#a9e8d0] transition duration-300 group-hover:border-[#a9e8d0]/50 group-hover:bg-[#a9e8d0] group-hover:text-[#071b18] sm:col-start-3 sm:row-start-1 sm:h-11 sm:w-11">
                      <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
                    </div>
                  </motion.article>
                ),
              )}
            </div>

            {/* CTA */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/about"
                className="group inline-flex min-h-14 items-center justify-center gap-2 bg-[#e8ff70] px-7 py-4 text-sm font-bold text-[#10201b] transition duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#e8ff70]/30 sm:text-base"
              >
                Read our story
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <p className="max-w-xs text-xs leading-5 text-white/50">
                Learn about our approach to product development, ingredient
                selection and everyday wellness.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
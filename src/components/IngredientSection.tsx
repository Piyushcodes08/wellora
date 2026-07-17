import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  FlaskConical,
  Leaf,
  Microscope,
} from "lucide-react";
import { Link } from "wouter";
import { ingredients } from "../data/ingredients";

export const IngredientSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const visibleIngredients = ingredients.slice(0, 8);

  return (
    <section
      aria-labelledby="ingredients-heading"
      className="relative isolate overflow-hidden bg-white py-16 sm:py-20 lg:py-28"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-44 -top-44 text-[#23745f]/[0.045]"
      >
        <Leaf
          size={560}
          strokeWidth={0.55}
          className="-rotate-[28deg]"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute -bottom-44 -left-44 h-[440px] w-[440px] rounded-full bg-[#2e9175]/10 blur-[140px]"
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
          className="mb-10 flex flex-col justify-between gap-7 border-b border-[#d9e4df] pb-8 md:flex-row md:items-end lg:mb-12"
        >
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#23745f]">
              <span className="h-px w-8 bg-[#23745f]" />
              <FlaskConical size={16} aria-hidden="true" />
              Ingredient library
            </div>

            <h2
              id="ingredients-heading"
              className="font-[Manrope] text-2xl font-bold leading-[1.05] tracking-[-0.045em] text-[#10201b] sm:text-3xl lg:text-4xl"
            >
              Know what goes
              <span className="block text-[#23745f]">
                into your routine.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#63736d] sm:text-base sm:leading-8">
              Explore selected ingredients, understand their intended role
              and discover products formulated with clear purpose.
            </p>
          </div>

          <Link
            href="/ingredients"
            className="group inline-flex min-h-12 w-fit items-center justify-center gap-2 border border-[#b9cdc5] bg-white px-6 py-3 text-sm font-bold text-[#10201b] transition duration-300 hover:border-[#23745f] hover:bg-[#23745f] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
          >
            View all ingredients
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Ingredient grid */}
        {visibleIngredients.length > 0 ? (
          <div className="grid grid-cols-1 gap-px overflow-hidden border border-[#d9e4df] bg-[#d9e4df] sm:grid-cols-2 lg:grid-cols-4">
            {visibleIngredients.map((ingredient, index) => (
              <motion.article
                key={ingredient.id}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.55,
                  delay: shouldReduceMotion
                    ? 0
                    : (index % 4) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative min-w-0 bg-white"
              >
                <Link
                  href={`/ingredient/${ingredient.id}`}
                  aria-label={`Explore products containing ${ingredient.name}`}
                  className="flex h-full min-h-[440px] flex-col focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#23745f]/30"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#e8efec]">
                    <img
                      src={ingredient.image}
                      alt={ingredient.name}
                      loading={index < 4 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#071b18]/50 via-transparent to-transparent" />

                    {/* Number */}
                    <span className="absolute right-4 top-4 border border-white/30 bg-[#071b18]/55 px-2.5 py-1.5 font-[Manrope] text-[10px] font-bold tracking-[0.14em] text-white backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Image category */}
                    <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 border border-white/25 bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#10201b] backdrop-blur-md">
                      <Leaf
                        size={12}
                        className="text-[#23745f]"
                        aria-hidden="true"
                      />
                      Selected ingredient
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-[#71817c]">
                      <Microscope
                        size={14}
                        className="text-[#23745f]"
                        aria-hidden="true"
                      />
                      Ingredient profile
                    </div>

                    <h3 className="font-[Manrope] text-xl font-bold tracking-[-0.025em] text-[#10201b] transition-colors duration-300 group-hover:text-[#23745f] sm:text-2xl">
                      {ingredient.name}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#687873]">
                      {ingredient.benefit}
                    </p>

                    <div className="mt-auto border-t border-[#e0e8e5] pt-5">
                      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.13em] text-[#23745f]">
                        Explore products
                        <ArrowRight
                          size={15}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-1.5"
                        />
                      </span>
                    </div>
                  </div>

                  {/* Hover accent */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#23745f] transition-transform duration-500 group-hover:scale-x-100"
                  />
                </Link>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="border border-[#d9e4df] bg-[#f5f8f7] px-6 py-14 text-center">
            <FlaskConical
              size={32}
              className="mx-auto text-[#8ca198]"
              aria-hidden="true"
            />

            <h3 className="mt-4 font-[Manrope] text-xl font-bold text-[#10201b]">
              Ingredient profiles are coming soon
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#71817c]">
              We’re preparing clear ingredient information to help you make
              informed product choices.
            </p>
          </div>
        )}

        {/* Transparency note */}
        <div className="mt-8 grid gap-5 border-t border-[#d9e4df] pt-7 md:grid-cols-[auto_1fr] md:items-start">
          <div className="inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#23745f]">
            <Leaf size={15} aria-hidden="true" />
            Transparency note
          </div>

          <p className="max-w-4xl text-xs leading-5 text-[#71817c] md:justify-self-end md:text-right">
            Ingredient information is provided for general product education.
            Suitability and results may vary by product and individual. Review
            the complete ingredient list and usage directions before use.
          </p>
        </div>
      </div>
    </section>
  );
};
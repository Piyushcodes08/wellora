import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Grid3X3 } from "lucide-react";
import { Link } from "wouter";
import { categories } from "../data/categories";

export const CategorySection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="category-heading"
      className="overflow-hidden bg-[#f4f7f5] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Heading */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#d9e4df] pb-7 md:flex-row md:items-end lg:mb-12">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#23745f]">
              <Grid3X3 size={16} aria-hidden="true" />
              Explore our collection
            </div>

            <h2
              id="category-heading"
              className="font-[Manrope] text-2xl font-bold tracking-[-0.04em] text-[#10201b] sm:text-3xl lg:text-4xl"
            >
              Shop by category
            </h2>

            <p className="mt-4 max-w-xl text-base leading-7 text-[#64736e] sm:text-lg">
              Find carefully selected personal-care and wellness products for
              your everyday routine.
            </p>
          </div>

          <Link
            href="/shop"
            className="group inline-flex min-h-12 w-fit items-center justify-center gap-2 border border-[#b8ccc5] bg-transparent px-5 py-3 text-sm font-bold text-[#10201b] transition duration-300 hover:border-[#23745f] hover:bg-[#23745f] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
          >
            View all products
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Categories */}
        <div className="relative">
          <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-6">
            {categories.map((category, index) => (
              <motion.article
                key={category.id}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.55,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group min-w-[230px] snap-start md:min-w-0"
              >
                <Link
                  href={category.href}
                  aria-label={`Shop ${category.name}`}
                  className="block focus-visible:outline-none"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#dfe8e4] ring-[#23745f] transition group-focus-within:ring-4">
                    <img
                      src={category.image}
                      alt={`${category.name} wellness products`}
                      loading={index < 3 ? "eager" : "lazy"}
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />

                    {/* Image overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071b18]/95 via-[#071b18]/20 to-transparent" />
                    <div className="absolute inset-0 bg-black/5 transition-colors duration-500 group-hover:bg-transparent" />

                    {/* Category count */}
                    <span className="absolute left-4 top-4 border border-white/25 bg-[#071b18]/45 px-2.5 py-1 text-[10px] font-bold tracking-[0.16em] text-white backdrop-blur-md">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Card content */}
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <h3 className="font-[Manrope] text-xl font-bold leading-tight text-white">
                        {category.name}
                      </h3>

                      <div className="mt-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#dfffa0]">
                        Shop category
                        <ArrowRight
                          size={15}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-1.5"
                        />
                      </div>
                    </div>

                    {/* Hover line */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[#e8ff70] transition-transform duration-500 group-hover:scale-x-100"
                    />
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          {/* Mobile swipe hint */}
          <div className="mt-3 flex items-center justify-between md:hidden">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#697873]">
              Swipe to explore
            </span>

            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-1.5 w-8 bg-[#23745f]" />
              <span className="h-1.5 w-3 bg-[#c8d5d0]" />
              <span className="h-1.5 w-3 bg-[#c8d5d0]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BookOpenText,
  Clock,
} from "lucide-react";
import { Link } from "wouter";
import { articles } from "../data/mockData";

export const ExpertContentSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const visibleArticles = articles.slice(0, 3);

  return (
    <section
      aria-labelledby="expert-content-heading"
      className="relative overflow-hidden bg-[#f3f7f5] py-16 sm:py-20 lg:py-28"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#2e9175]/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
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
          className="mb-10 flex flex-col justify-between gap-7 border-b border-[#d6e2dd] pb-8 md:flex-row md:items-end lg:mb-12"
        >
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#23745f]">
              <span className="h-px w-8 bg-[#23745f]" />
              <BookOpenText size={16} aria-hidden="true" />
              Wellora journal
            </div>

            <h2
              id="expert-content-heading"
              className="font-[Manrope] text-2xl font-bold leading-[1.05] tracking-[-0.045em] text-[#10201b] sm:text-3xl lg:text-4xl"
            >
              Behind the
              <span className="block text-[#23745f]">routine.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[#63736d] sm:text-base sm:leading-8">
              Practical wellness education, ingredient insights and
              evidence-informed guidance from qualified contributors.
            </p>
          </div>

          <Link
            href="/journal"
            className="group inline-flex min-h-12 w-fit items-center justify-center gap-2 border border-[#b9cdc5] bg-white px-6 py-3 text-sm font-bold text-[#10201b] transition duration-300 hover:border-[#23745f] hover:bg-[#23745f] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
          >
            Explore the journal
            <ArrowRight
              size={17}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Article grid */}
        {visibleArticles.length > 0 ? (
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
            {visibleArticles.map((article, index) => {
              const isFeatured = index === 0;
              const articleHref = `/journal/${article.id}`;

              return (
                <motion.article
                  key={article.id}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 28 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.6,
                    delay: shouldReduceMotion ? 0 : index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative min-w-0 ${
                    isFeatured
                      ? "lg:col-span-6"
                      : "lg:col-span-3"
                  }`}
                >
                  <Link
                    href={articleHref}
                    aria-label={`Read article: ${article.title}`}
                    className="flex h-full flex-col bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/25"
                  >
                    {/* Article image */}
                    <div
                      className={`relative overflow-hidden bg-[#dfe8e4] ${
                        isFeatured
                          ? "aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3]"
                          : "aspect-[16/10] lg:aspect-[4/3]"
                      }`}
                    >
                      <img
                        src={article.thumbnail}
                        alt={article.title}
                        loading={index === 0 ? "eager" : "lazy"}
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.055]"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#071b18]/60 via-transparent to-black/5" />

                      {/* Topic */}
                      <span className="absolute left-4 top-4 border border-white/30 bg-[#071b18]/65 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md sm:left-5 sm:top-5">
                        {article.topic}
                      </span>

                      {/* Article number */}
                      <span className="absolute right-4 top-4 font-[Manrope] text-xs font-bold tracking-[0.12em] text-white/75 sm:right-5 sm:top-5">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {isFeatured && (
                        <span className="absolute bottom-5 left-5 border-l-2 border-[#e8ff70] pl-3 text-[10px] font-bold uppercase tracking-[0.17em] text-white">
                          Featured insight
                        </span>
                      )}
                    </div>

                    {/* Article content */}
                    <div
                      className={`flex flex-1 flex-col border border-t-0 border-[#dbe5e1] ${
                        isFeatured
                          ? "p-6 sm:p-8"
                          : "p-5 sm:p-6"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#6e7e78]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock
                            size={14}
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                          {article.readTime}
                        </span>

                        <span
                          aria-hidden="true"
                          className="h-1 w-1 rounded-full bg-[#9aaba5]"
                        />

                        <span className="font-semibold text-[#23745f]">
                          Educational article
                        </span>
                      </div>

                      <h3
                        className={`mt-4 font-[Manrope] font-bold leading-tight tracking-[-0.03em] text-[#10201b] transition-colors duration-300 group-hover:text-[#23745f] ${
                          isFeatured
                            ? "text-2xl sm:text-3xl"
                            : "text-xl"
                        }`}
                      >
                        {article.title}
                      </h3>

                      {/* Author */}
                      <div
                        className={`mt-6 border-t border-[#e0e8e5] pt-5 ${
                          isFeatured ? "sm:mt-8" : ""
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="grid h-10 w-10 shrink-0 place-items-center border border-[#c9dcd5] bg-[#eff7f4] text-sm font-bold text-[#23745f]">
                            {article.expert
                              ?.split(" ")
                              .map((part: string) => part[0])
                              .slice(0, 2)
                              .join("")
                              .toUpperCase()}
                          </div>

                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="truncate text-sm font-bold text-[#10201b]">
                                {article.expert}
                              </span>

                              <BadgeCheck
                                size={15}
                                className="shrink-0 text-[#23745f]"
                                aria-label="Expert contributor"
                              />
                            </div>

                            <p className="mt-0.5 line-clamp-1 text-xs text-[#71817c]">
                              {article.qualification}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Read CTA */}
                      <div className="mt-auto pt-7">
                        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.13em] text-[#23745f]">
                          Read article
                          <ArrowRight
                            size={15}
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover:translate-x-1.5"
                          />
                        </span>
                      </div>
                    </div>

                    {/* Bottom hover line */}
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
          <div className="border border-[#dbe5e1] bg-white px-6 py-14 text-center">
            <BookOpenText
              size={30}
              className="mx-auto text-[#8ba198]"
              aria-hidden="true"
            />

            <h3 className="mt-4 font-[Manrope] text-xl font-bold text-[#10201b]">
              New articles are coming soon
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#71817c]">
              We’re preparing practical wellness and product-education
              content for the journal.
            </p>
          </div>
        )}

        {/* Editorial disclaimer */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#d6e2dd] pt-6 sm:flex-row sm:items-start">
          <p className="max-w-3xl text-xs leading-5 text-[#71817c]">
            Journal content is provided for general educational purposes and
            is not a substitute for diagnosis, treatment or advice from a
            qualified healthcare professional.
          </p>

          <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.15em] text-[#23745f]">
            Read responsibly
          </span>
        </div>
      </div>
    </section>
  );
};
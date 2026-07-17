import React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronRight,
  CircleHelp,
  FlaskConical,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { Link } from "wouter";
import { concerns } from "../data/concerns";
import { products } from "../data/products";
import { useCartStore } from "../store/cartStore";
import { useUIStore } from "../store/uiStore";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const formatIngredientName = (ingredient: string) =>
  ingredient
    .replace(/-/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());

export const SolutionFinder: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const [activeConcernId, setActiveConcernId] =
    React.useState<string | null>(null);

  const { addItem } = useCartStore();
  const { setCartOpen } = useUIStore();

  const activeConcern = React.useMemo(
    () =>
      concerns.find(
        (concern) => String(concern.id) === activeConcernId,
      ) ?? null,
    [activeConcernId],
  );

  const matchingProducts = React.useMemo(() => {
    if (!activeConcernId) return [];

    return products.filter((product) =>
      product.concerns?.some(
        (concernId) => String(concernId) === activeConcernId,
      ),
    );
  }, [activeConcernId]);

  const recommendedProduct = matchingProducts[0] ?? null;

  const selectConcern = (concernId: string | number) => {
    const normalizedId = String(concernId);

    setActiveConcernId((currentId) =>
      currentId === normalizedId ? null : normalizedId,
    );
  };

  const handleAddToCart = () => {
    if (!recommendedProduct) return;

    addItem(recommendedProduct, 1);
    setCartOpen(true);
  };

  return (
    <section
      aria-labelledby="solution-finder-heading"
      className="relative isolate overflow-hidden bg-[#071b18] py-16 text-white sm:py-20 lg:py-28"
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="absolute -left-48 top-0 h-[480px] w-[480px] rounded-full bg-[#2e9175]/15 blur-[145px]"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-56 -right-40 h-[540px] w-[540px] rounded-full bg-[#e8ff70]/10 blur-[165px]"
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
            shouldReduceMotion ? false : { opacity: 0, y: 22 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-10 grid gap-8 border-b border-white/15 pb-9 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-12"
        >
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#a9e8d0]">
              <span className="h-px w-8 bg-[#a9e8d0]" />
              <Search size={16} aria-hidden="true" />
              Product finder
            </div>

            <h2
              id="solution-finder-heading"
              className="font-[Manrope] text-2xl font-bold leading-[1.04] tracking-[-0.045em] text-white sm:text-3xl lg:text-4xl"
            >
              What would you like
              <span className="block text-[#a9e8d0]">
                support with today?
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
              Select a wellness concern to discover products that may fit
              your personal-care routine.
            </p>
          </div>

          <div className="hidden border border-white/15 bg-white/[0.04] px-6 py-5 lg:block">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/40">
              How it works
            </p>

            <div className="mt-3 flex items-center gap-3 text-xs font-semibold text-white/75">
              <span>Select concern</span>
              <ChevronRight size={14} aria-hidden="true" />
              <span>Review match</span>
              <ChevronRight size={14} aria-hidden="true" />
              <span>Choose product</span>
            </div>
          </div>
        </motion.div>

        {/* Concern selector */}
        <div className="mb-10">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
            Select one concern
          </p>

          <div
            className="flex gap-2 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap lg:overflow-visible lg:pb-0"
            aria-label="Select a wellness concern"
          >
            {concerns.map((concern, index) => {
              const concernId = String(concern.id);
              const isActive = activeConcernId === concernId;

              return (
                <button
                  key={concern.id}
                  type="button"
                  onClick={() => selectConcern(concern.id)}
                  aria-pressed={isActive}
                  className={`group inline-flex min-h-12 shrink-0 items-center gap-3 border px-4 py-3 text-sm font-bold transition duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#a9e8d0]/20 sm:px-5 ${
                    isActive
                      ? "border-[#e8ff70] bg-[#e8ff70] text-[#10201b]"
                      : "border-white/20 bg-white/[0.04] text-white/75 hover:border-[#a9e8d0]/60 hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  <span
                    className={`font-[Manrope] text-[10px] tracking-[0.12em] ${
                      isActive
                        ? "text-[#23745f]"
                        : "text-white/35"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {concern.name}

                  {isActive && (
                    <Check size={15} aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Result */}
        <div className="min-h-[440px]">
          <AnimatePresence mode="wait">
            {!activeConcernId ? (
              <motion.div
                key="initial-state"
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 18 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.4,
                }}
                className="flex min-h-[440px] flex-col items-center justify-center border border-white/15 bg-white/[0.035] px-6 text-center backdrop-blur-sm"
              >
                <div className="grid h-16 w-16 place-items-center border border-[#a9e8d0]/30 bg-[#a9e8d0]/10 text-[#a9e8d0]">
                  <Sparkles size={28} aria-hidden="true" />
                </div>

                <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#a9e8d0]">
                  Start your discovery
                </p>

                <h3 className="mt-3 font-[Manrope] text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
                  Choose a concern above
                </h3>

                <p className="mt-3 max-w-md text-sm leading-7 text-white/50">
                  We’ll use your selection to find a relevant product from
                  the current collection.
                </p>
              </motion.div>
            ) : recommendedProduct ? (
              <motion.article
                key={`${activeConcernId}-${recommendedProduct.id}`}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 24 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -16 }
                }
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid overflow-hidden border border-white/15 bg-white text-[#10201b] shadow-[0_28px_90px_rgba(0,0,0,0.22)] lg:grid-cols-[0.95fr_1.05fr]"
              >
                {/* Product image */}
                <div className="relative min-h-[390px] overflow-hidden bg-[#e7efec] sm:min-h-[480px]">
                  <img
                    src={
                      recommendedProduct.images?.[0] ||
                      "/images/product-placeholder.webp"
                    }
                    alt={recommendedProduct.name}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#071b18]/65 via-transparent to-transparent" />

                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 border border-white/25 bg-[#071b18]/75 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur-md">
                    <Sparkles
                      size={13}
                      className="text-[#e8ff70]"
                      aria-hidden="true"
                    />
                    Suggested match
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#dfffa0]">
                      Selected for
                    </p>

                    <p className="mt-2 font-[Manrope] text-2xl font-bold text-white">
                      {activeConcern?.name}
                    </p>
                  </div>
                </div>

                {/* Details */}
                <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-10 xl:p-12">
                  <div className="mb-5 inline-flex w-fit items-center gap-2 border border-[#c8dcd4] bg-[#eff7f4] px-3 py-2 text-xs font-bold text-[#23745f]">
                    <Check size={15} aria-hidden="true" />
                    Relevant product match
                  </div>

                  <h3 className="font-[Manrope] text-3xl font-bold leading-tight tracking-[-0.045em] text-[#10201b] sm:text-4xl">
                    {recommendedProduct.name}
                  </h3>

                  {recommendedProduct.tagline && (
                    <p className="mt-3 text-base font-semibold leading-7 text-[#23745f]">
                      {recommendedProduct.tagline}
                    </p>
                  )}

                  <p className="mt-5 line-clamp-4 text-sm leading-7 text-[#63736d] sm:text-base">
                    {recommendedProduct.description}
                  </p>

                  {/* Ingredient information */}
                  <div className="mt-7 border-y border-[#dce6e2] py-6">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#71817c]">
                      <FlaskConical
                        size={15}
                        className="text-[#23745f]"
                        aria-hidden="true"
                      />
                      Highlighted ingredients
                    </div>

                    {recommendedProduct.ingredients?.length > 0 ? (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {recommendedProduct.ingredients
                          .slice(0, 5)
                          .map((ingredient) => (
                            <span
                              key={ingredient}
                              className="border border-[#d3dfda] bg-[#f5f8f7] px-3 py-1.5 text-xs font-semibold text-[#52615c]"
                            >
                              {formatIngredientName(ingredient)}
                            </span>
                          ))}
                      </div>
                    ) : (
                      <p className="mt-3 text-sm text-[#71817c]">
                        Review the product page for the complete ingredient
                        list.
                      </p>
                    )}

                    <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-[#71817c]">
                      <ShieldCheck
                        size={15}
                        className="mt-0.5 shrink-0 text-[#23745f]"
                        aria-hidden="true"
                      />
                      Review the product label for directions, warnings and
                      suitability information.
                    </p>
                  </div>

                  {/* Price */}
                  <div className="mt-7 flex flex-wrap items-end gap-3">
                    <span className="font-[Manrope] text-3xl font-bold tracking-[-0.04em] text-[#10201b]">
                      {formatCurrency(recommendedProduct.price)}
                    </span>

                    {recommendedProduct.mrp >
                      recommendedProduct.price && (
                      <span className="mb-1 text-base text-[#8a9893] line-through">
                        {formatCurrency(recommendedProduct.mrp)}
                      </span>
                    )}

                    <span className="mb-1 text-xs text-[#71817c]">
                      Inclusive of applicable taxes
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="mt-7 grid gap-3 sm:grid-cols-[1fr_auto]">
                    <button
                      type="button"
                      onClick={handleAddToCart}
                      className="inline-flex min-h-14 items-center justify-center gap-2 bg-[#23745f] px-7 py-4 text-base font-bold text-white transition duration-300 hover:bg-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/25"
                    >
                      Add to cart
                      <ShoppingBag size={18} aria-hidden="true" />
                    </button>

                    <Link
                      href={`/product/${recommendedProduct.slug}`}
                      className="group inline-flex min-h-14 items-center justify-center gap-2 border border-[#b9ccc5] px-6 py-4 text-sm font-bold text-[#10201b] transition hover:border-[#10201b] hover:bg-[#10201b] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
                    >
                      View details
                      <ArrowRight
                        size={17}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  </div>

                  {matchingProducts.length > 1 && (
                    <Link
                      href={`/shop?concern=${encodeURIComponent(
                        activeConcernId,
                      )}`}
                      className="mt-5 inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#23745f] underline-offset-4 transition hover:underline"
                    >
                      View {matchingProducts.length - 1} more matching{" "}
                      {matchingProducts.length - 1 === 1
                        ? "product"
                        : "products"}
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </motion.article>
            ) : (
              <motion.div
                key={`no-match-${activeConcernId}`}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 18 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex min-h-[440px] flex-col items-center justify-center border border-white/15 bg-white/[0.035] px-6 text-center"
              >
                <div className="grid h-16 w-16 place-items-center border border-white/20 text-[#a9e8d0]">
                  <CircleHelp size={28} aria-hidden="true" />
                </div>

                <h3 className="mt-6 font-[Manrope] text-2xl font-bold text-white">
                  No exact product match found
                </h3>

                <p className="mt-3 max-w-md text-sm leading-7 text-white/50">
                  Our current collection does not contain a product mapped
                  to {activeConcern?.name}.
                </p>

                <Link
                  href="/shop"
                  className="group mt-7 inline-flex min-h-12 items-center justify-center gap-2 bg-[#e8ff70] px-6 py-3 text-sm font-bold text-[#10201b] transition hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#e8ff70]/20"
                >
                  Browse all products
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 flex items-start gap-3 border-t border-white/15 pt-7">
          <ShieldCheck
            size={17}
            className="mt-0.5 shrink-0 text-[#a9e8d0]"
            aria-hidden="true"
          />

          <p className="max-w-4xl text-xs leading-5 text-white/40">
            Product suggestions are based only on the concern-to-product
            mappings in our catalogue. They are not a diagnosis, medical
            recommendation or guarantee of results. Consult a qualified
            healthcare professional when appropriate.
          </p>
        </div>
      </div>
    </section>
  );
};
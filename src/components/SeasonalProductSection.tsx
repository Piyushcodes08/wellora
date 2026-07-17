import React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  LoaderCircle,
  MapPin,
  PackageSearch,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import { Link } from "wouter";
import { products } from "../data/products";
import { useCartStore } from "../store/cartStore";
import { useUIStore } from "../store/uiStore";

type DeliveryStatus =
  | "idle"
  | "checking"
  | "success"
  | "unavailable"
  | "error";

type DeliveryResult = {
  available: boolean;
  message?: string;
  estimatedDelivery?: string;
};

const PINCODE_PATTERN = /^[1-9][0-9]{5}$/;

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export const SeasonalProductSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const [activeImage, setActiveImage] = React.useState(0);
  const [pincode, setPincode] = React.useState("");
  const [deliveryStatus, setDeliveryStatus] =
    React.useState<DeliveryStatus>("idle");
  const [deliveryMessage, setDeliveryMessage] = React.useState("");

  const { addItem } = useCartStore();
  const { setCartOpen } = useUIStore();

  // Replace this selection with an API-provided featured product if needed.
  const product = products[0];

  const images = product?.images?.filter(Boolean) ?? [];
  const activeImageSource =
    images[activeImage] ?? images[0] ?? "/images/product-placeholder.webp";

  const rating = Math.min(5, Math.max(0, product?.rating ?? 0));
  const roundedRating = Math.round(rating);

  const calculatedDiscount =
    product?.mrp > product?.price
      ? Math.round(
          ((product.mrp - product.price) / product.mrp) * 100,
        )
      : 0;

  const displayedDiscount =
    product?.discount || calculatedDiscount;

  React.useEffect(() => {
    if (activeImage >= images.length && images.length > 0) {
      setActiveImage(0);
    }
  }, [activeImage, images.length]);

  const handlePincodeChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const numericValue = event.target.value
      .replace(/\D/g, "")
      .slice(0, 6);

    setPincode(numericValue);

    if (deliveryStatus !== "idle") {
      setDeliveryStatus("idle");
      setDeliveryMessage("");
    }
  };

  const handleCheckPincode = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (!PINCODE_PATTERN.test(pincode)) {
      setDeliveryStatus("error");
      setDeliveryMessage(
        "Please enter a valid 6-digit Indian pincode.",
      );
      return;
    }

    setDeliveryStatus("checking");
    setDeliveryMessage("");

    try {
      const response = await fetch(
        `/api/delivery/check?pincode=${encodeURIComponent(
          pincode,
        )}&productId=${encodeURIComponent(String(product.id))}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
        },
      );

      const data: DeliveryResult | null = await response
        .json()
        .catch(() => null);

      if (!response.ok || !data) {
        throw new Error(
          data?.message ||
            "We couldn’t check delivery availability.",
        );
      }

      if (data.available) {
        setDeliveryStatus("success");
        setDeliveryMessage(
          data.estimatedDelivery
            ? `Delivery available. Estimated delivery: ${data.estimatedDelivery}.`
            : data.message || "Delivery is available for this pincode.",
        );
      } else {
        setDeliveryStatus("unavailable");
        setDeliveryMessage(
          data.message ||
            "Delivery is not currently available for this pincode.",
        );
      }
    } catch (error) {
      setDeliveryStatus("error");
      setDeliveryMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  const handleAddToCart = () => {
    if (!product) return;

    addItem(product, 1);
    setCartOpen(true);
  };

  if (!product) {
    return (
      <section className="bg-[#f3f7f5] px-5 py-20">
        <div className="mx-auto max-w-[1440px] border border-[#d9e4df] bg-white px-6 py-16 text-center">
          <PackageSearch
            size={36}
            className="mx-auto text-[#8ca198]"
            aria-hidden="true"
          />

          <h2 className="mt-5 font-[Manrope] text-2xl font-bold text-[#10201b]">
            Featured product unavailable
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#71817c]">
            The featured product could not be loaded. Please explore our
            complete product collection.
          </p>

          <Link
            href="/shop"
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 bg-[#23745f] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#195c4b]"
          >
            Explore products
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="featured-product-heading"
      className="relative isolate overflow-hidden bg-[#f3f7f5] py-16 sm:py-20 lg:py-28"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="absolute -left-48 top-16 h-[460px] w-[460px] rounded-full bg-[#2e9175]/10 blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-56 right-0 h-[520px] w-[520px] rounded-full bg-[#e8ff70]/10 blur-[160px]"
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
          className="mb-10 flex flex-col justify-between gap-6 border-b border-[#d7e2de] pb-8 md:flex-row md:items-end lg:mb-12"
        >
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#23745f]">
              <span className="h-px w-8 bg-[#23745f]" />
              <BadgeCheck size={16} aria-hidden="true" />
              Seasonal spotlight
            </div>

            <h2
              id="featured-product-heading"
              className="font-[Manrope] text-2xl font-bold leading-[1.05] tracking-[-0.045em] text-[#10201b] sm:text-3xl lg:text-4xl"
            >
              An everyday
              <span className="block text-[#23745f]">
                wellness essential.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#63736d] md:text-right">
            Discover one of our selected products and see how it can fit
            into your personal-care routine.
          </p>
        </motion.div>

        {/* Product spotlight */}
        <motion.div
          initial={
            shouldReduceMotion ? false : { opacity: 0, y: 28 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="grid overflow-hidden border border-[#d7e2de] bg-white shadow-[0_24px_70px_rgba(7,27,24,0.09)] lg:grid-cols-2"
        >
          {/* Gallery */}
          <div className="border-b border-[#d7e2de] bg-[#eaf1ee] p-5 sm:p-8 lg:border-b-0 lg:border-r lg:p-10 xl:p-12">
            <div className="relative aspect-square overflow-hidden border border-[#d6e2dd] bg-white">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImageSource}
                  src={activeImageSource}
                  alt={`${product.name}${
                    activeImage > 0
                      ? `, product image ${activeImage + 1}`
                      : ""
                  }`}
                  loading="eager"
                  decoding="async"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, scale: 1.015 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.35,
                  }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071b18]/15 via-transparent to-transparent" />

              {product.badge && (
                <span className="absolute left-4 top-4 border border-white/25 bg-[#071b18]/85 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-md sm:left-5 sm:top-5">
                  {product.badge}
                </span>
              )}

              <span className="absolute bottom-4 right-4 bg-white/90 px-3 py-1.5 font-[Manrope] text-xs font-bold text-[#10201b] backdrop-blur-md">
                {String(activeImage + 1).padStart(2, "0")} /{" "}
                {String(Math.max(images.length, 1)).padStart(2, "0")}
              </span>
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div
                className="mt-4 flex gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                aria-label="Select product image"
              >
                {images.map((image, index) => {
                  const isActive = activeImage === index;

                  return (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setActiveImage(index)}
                      aria-label={`Show product image ${index + 1}`}
                      aria-pressed={isActive}
                      className={`relative h-20 w-20 shrink-0 overflow-hidden border bg-white transition duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 sm:h-24 sm:w-24 ${
                        isActive
                          ? "border-[#23745f]"
                          : "border-[#cbd8d3] opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={image}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />

                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-[3px] bg-[#23745f]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Product details */}
          <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-10 xl:p-14">
            {/* Rating */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="flex gap-1 text-[#d4a72c]"
                aria-label={`${rating.toFixed(1)} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={16}
                    strokeWidth={1.7}
                    fill={
                      index < roundedRating
                        ? "currentColor"
                        : "none"
                    }
                    className={
                      index < roundedRating
                        ? ""
                        : "text-[#cbd5d1]"
                    }
                    aria-hidden="true"
                  />
                ))}
              </div>

              <span className="text-sm font-bold text-[#10201b]">
                {rating.toFixed(1)}
              </span>

              <span className="h-4 w-px bg-[#ccd8d3]" />

              <span className="text-sm text-[#71817c]">
                {product.reviewCount}{" "}
                {product.reviewCount === 1 ? "review" : "reviews"}
              </span>
            </div>

            <h3 className="mt-6 font-[Manrope] text-3xl font-bold leading-tight tracking-[-0.045em] text-[#10201b] sm:text-4xl lg:text-5xl">
              {product.name}
            </h3>

            {product.tagline && (
              <p className="mt-3 text-base font-semibold leading-7 text-[#23745f] sm:text-lg">
                {product.tagline}
              </p>
            )}

            <p className="mt-5 line-clamp-4 text-sm leading-7 text-[#63736d] sm:text-base">
              {product.description}
            </p>

            {/* Pricing */}
            <div className="mt-7 flex flex-wrap items-end gap-x-3 gap-y-2 border-y border-[#dce6e2] py-6">
              <span className="font-[Manrope] text-4xl font-bold tracking-[-0.04em] text-[#10201b]">
                {formatCurrency(product.price)}
              </span>

              {product.mrp > product.price && (
                <span className="mb-1 text-lg text-[#889690] line-through">
                  {formatCurrency(product.mrp)}
                </span>
              )}

              {displayedDiscount > 0 && (
                <span className="mb-1 border border-[#caddd5] bg-[#eff7f4] px-2.5 py-1 text-xs font-bold uppercase tracking-[0.08em] text-[#23745f]">
                  Save {displayedDiscount}%
                </span>
              )}

              <p className="w-full text-xs text-[#81908a]">
                Inclusive of applicable taxes
              </p>
            </div>

            {/* Delivery checker */}
            <div className="mt-7 border border-[#d9e4df] bg-[#f4f8f6] p-5">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-bold text-[#10201b]">
                    <MapPin
                      size={17}
                      className="text-[#23745f]"
                      aria-hidden="true"
                    />
                    Check delivery availability
                  </h4>

                  <p className="mt-1 text-xs text-[#71817c]">
                    Enter your delivery pincode for an estimate.
                  </p>
                </div>

                <Truck
                  size={20}
                  className="hidden shrink-0 text-[#78938a] sm:block"
                  aria-hidden="true"
                />
              </div>

              <form
                onSubmit={handleCheckPincode}
                className="flex flex-col gap-2 sm:flex-row"
                noValidate
              >
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  value={pincode}
                  onChange={handlePincodeChange}
                  placeholder="6-digit pincode"
                  aria-label="Delivery pincode"
                  aria-invalid={deliveryStatus === "error"}
                  aria-describedby="delivery-result"
                  disabled={deliveryStatus === "checking"}
                  className="h-12 min-w-0 flex-1 border border-[#c7d5d0] bg-white px-4 text-sm font-semibold text-[#10201b] outline-none transition placeholder:font-normal placeholder:text-[#97a49f] focus:border-[#23745f] focus:ring-4 focus:ring-[#23745f]/10 disabled:cursor-not-allowed disabled:opacity-60"
                />

                <button
                  type="submit"
                  disabled={deliveryStatus === "checking"}
                  className="inline-flex h-12 min-w-[120px] items-center justify-center gap-2 bg-[#10201b] px-5 text-sm font-bold text-white transition hover:bg-[#23745f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {deliveryStatus === "checking" ? (
                    <>
                      <LoaderCircle
                        size={16}
                        className="animate-spin"
                        aria-hidden="true"
                      />
                      Checking
                    </>
                  ) : (
                    "Check"
                  )}
                </button>
              </form>

              <AnimatePresence>
                {deliveryStatus !== "idle" &&
                  deliveryStatus !== "checking" && (
                    <motion.p
                      id="delivery-result"
                      role={
                        deliveryStatus === "error"
                          ? "alert"
                          : "status"
                      }
                      initial={
                        shouldReduceMotion
                          ? false
                          : { opacity: 0, y: -5 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`mt-3 flex items-start gap-2 text-xs font-semibold leading-5 ${
                        deliveryStatus === "success"
                          ? "text-[#23745f]"
                          : deliveryStatus === "unavailable"
                            ? "text-[#9a6713]"
                            : "text-red-600"
                      }`}
                    >
                      {deliveryStatus === "success" && (
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                      )}

                      {deliveryMessage}
                    </motion.p>
                  )}
              </AnimatePresence>
            </div>

            {/* Purchase actions */}
            <div className="mt-7 grid gap-3 sm:grid-cols-[1fr_auto]">
              <button
                type="button"
                onClick={handleAddToCart}
                className="group inline-flex min-h-14 items-center justify-center gap-2 bg-[#23745f] px-7 py-4 text-base font-bold text-white transition duration-300 hover:bg-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/25"
              >
                Add to cart
                <ShoppingBag size={18} aria-hidden="true" />
              </button>

              <Link
                href={`/product/${product.slug}`}
                className="group inline-flex min-h-14 items-center justify-center gap-2 border border-[#b9ccc5] px-6 py-4 text-sm font-bold text-[#10201b] transition hover:border-[#10201b] hover:bg-[#10201b] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
              >
                Details
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* Trust information */}
            <div className="mt-6 grid gap-3 border-t border-[#dce6e2] pt-5 text-xs font-semibold text-[#63736d] sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  size={16}
                  className="text-[#23745f]"
                  aria-hidden="true"
                />
                Secure payment processing
              </div>

              <div className="flex items-center gap-2">
                <Truck
                  size={16}
                  className="text-[#23745f]"
                  aria-hidden="true"
                />
                Free standard shipping above ₹999
              </div>
            </div>
          </div>
        </motion.div>

        <p className="mx-auto mt-7 max-w-4xl text-center text-xs leading-5 text-[#71817c]">
          Product suitability and individual experiences may vary. Review the
          complete ingredients, directions and warnings on the product page
          before use.
        </p>
      </div>
    </section>
  );
};
import React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  Check,
  LockKeyhole,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { Link } from "wouter";
import { useCartStore } from "../store/cartStore";
import { useUIStore } from "../store/uiStore";

const FREE_SHIPPING_THRESHOLD = 999;

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export const CartDrawer: React.FC = () => {
  const { cartOpen, setCartOpen } = useUIStore();
  const { items, updateQuantity, removeItem, subtotal } = useCartStore();

  const shouldReduceMotion = useReducedMotion();
  const closeButtonRef = React.useRef<HTMLButtonElement>(null);
  const drawerRef = React.useRef<HTMLDivElement>(null);

  const subtotalValue = subtotal();
  const cartItemCount = items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const amountRemaining = Math.max(
    FREE_SHIPPING_THRESHOLD - subtotalValue,
    0,
  );

  const shippingProgress = Math.min(
    (subtotalValue / FREE_SHIPPING_THRESHOLD) * 100,
    100,
  );

  const closeDrawer = React.useCallback(() => {
    setCartOpen(false);
  }, [setCartOpen]);

  React.useEffect(() => {
    if (!cartOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDrawer();
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;

      const focusableElements =
        drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );

      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement =
        focusableElements[focusableElements.length - 1];

      if (
        event.shiftKey &&
        document.activeElement === firstElement
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === lastElement
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [cartOpen, closeDrawer]);

  const decreaseQuantity = (
    productId: string,
    quantity: number,
    variantId?: string,
  ) => {
    if (quantity <= 1) {
      removeItem(productId, variantId);
      return;
    }

    updateQuantity(productId, quantity - 1, variantId);
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-[100]">
          {/* Overlay */}
          <motion.button
            type="button"
            aria-label="Close shopping cart"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.25,
            }}
            onClick={closeDrawer}
            className="absolute inset-0 h-full w-full cursor-default bg-[#061916]/65 backdrop-blur-[3px]"
          />

          {/* Drawer */}
          <motion.div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            aria-describedby="cart-drawer-description"
            initial={
              shouldReduceMotion ? false : { x: "100%" }
            }
            animate={{ x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : {
                    type: "spring",
                    damping: 30,
                    stiffness: 280,
                    mass: 0.9,
                  }
            }
            className="absolute right-0 top-0 flex h-[100dvh] w-full flex-col bg-white shadow-[-20px_0_60px_rgba(0,0,0,0.18)] sm:max-w-[460px]"
          >
            <p id="cart-drawer-description" className="sr-only">
              Review and update products in your shopping cart.
            </p>

            {/* Header */}
            <header className="flex min-h-[72px] items-center justify-between border-b border-[#dce6e2] px-5 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center bg-[#eff7f4] text-[#23745f]">
                  <ShoppingBag
                    size={20}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h2
                    id="cart-drawer-title"
                    className="font-[Manrope] text-lg font-bold tracking-[-0.02em] text-[#10201b]"
                  >
                    Your cart
                  </h2>

                  <p className="text-xs text-[#697873]">
                    {cartItemCount === 0
                      ? "No items added"
                      : `${cartItemCount} ${
                          cartItemCount === 1 ? "item" : "items"
                        } added`}
                  </p>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeDrawer}
                aria-label="Close shopping cart"
                className="grid h-10 w-10 place-items-center border border-[#d5e1dc] text-[#52615c] transition hover:border-[#10201b] hover:bg-[#10201b] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
              >
                <X size={19} aria-hidden="true" />
              </button>
            </header>

            {/* Shipping progress */}
            {items.length > 0 && (
              <section
                aria-label="Free shipping progress"
                className="border-b border-[#dce6e2] bg-[#f3f8f6] px-5 py-4 sm:px-6"
              >
                {amountRemaining === 0 ? (
                  <div className="flex items-center justify-center gap-2 text-sm font-bold text-[#17634f]">
                    <span className="grid h-6 w-6 place-items-center bg-[#dff3e9]">
                      <Check size={14} aria-hidden="true" />
                    </span>
                    You’ve unlocked free standard shipping
                  </div>
                ) : (
                  <>
                    <div className="mb-3 flex items-center justify-between gap-4">
                      <p className="text-sm text-[#52615c]">
                        Add{" "}
                        <strong className="text-[#10201b]">
                          {formatCurrency(amountRemaining)}
                        </strong>{" "}
                        more for free shipping
                      </p>

                      <Truck
                        size={18}
                        className="shrink-0 text-[#23745f]"
                        aria-hidden="true"
                      />
                    </div>

                    <div
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={FREE_SHIPPING_THRESHOLD}
                      aria-valuenow={Math.min(
                        subtotalValue,
                        FREE_SHIPPING_THRESHOLD,
                      )}
                      aria-label="Free shipping progress"
                      className="h-1.5 overflow-hidden bg-[#d5e4de]"
                    >
                      <motion.div
                        className="h-full bg-[#23745f]"
                        initial={false}
                        animate={{ width: `${shippingProgress}%` }}
                        transition={{
                          duration: shouldReduceMotion ? 0 : 0.45,
                        }}
                      />
                    </div>
                  </>
                )}
              </section>
            )}

            {/* Cart content */}
            <div className="flex-1 overflow-y-auto overscroll-contain bg-[#f7f9f8]">
              {items.length === 0 ? (
                <div className="flex h-full min-h-[420px] flex-col items-center justify-center px-6 text-center">
                  <div className="mb-6 grid h-20 w-20 place-items-center border border-[#dce6e2] bg-white text-[#87a49a]">
                    <ShoppingBag
                      size={34}
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-[Manrope] text-2xl font-bold tracking-[-0.03em] text-[#10201b]">
                    Your cart is empty
                  </h3>

                  <p className="mt-3 max-w-xs text-sm leading-6 text-[#697873]">
                    Explore our personal-care and wellness collection and add
                    products to your routine.
                  </p>

                  <Link
                    href="/shop"
                    onClick={closeDrawer}
                    className="group mt-7 inline-flex min-h-12 items-center justify-center gap-2 bg-[#23745f] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/25"
                  >
                    Start shopping
                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#dce6e2]">
                  {items.map((item) => {
                    const itemKey = `${item.product.id}-${
                      item.variantId ?? "default"
                    }`;

                    const itemTotal =
                      item.product.price * item.quantity;

                    return (
                      <li
                        key={itemKey}
                        className="bg-white px-5 py-5 sm:px-6"
                      >
                        <article className="grid grid-cols-[88px_1fr] gap-4">
                          <Link
                            href={`/product/${item.product.slug}`}
                            onClick={closeDrawer}
                            aria-label={`View ${item.product.name}`}
                            className="block focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
                          >
                            <div className="aspect-square overflow-hidden border border-[#e0e8e5] bg-[#f1f5f3]">
                              <img
                                src={
                                  item.product.images?.[0] ||
                                  "/images/product-placeholder.webp"
                                }
                                alt={item.product.name}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                              />
                            </div>
                          </Link>

                          <div className="min-w-0">
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <Link
                                  href={`/product/${item.product.slug}`}
                                  onClick={closeDrawer}
                                  className="line-clamp-2 font-[Manrope] text-sm font-bold leading-5 text-[#10201b] transition hover:text-[#23745f] focus-visible:outline-none focus-visible:underline"
                                >
                                  {item.product.name}
                                </Link>

                                {item.variantId && (
                                  <p className="mt-1 text-xs text-[#697873]">
                                    Option: {item.variantId}
                                  </p>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  removeItem(
                                    item.product.id,
                                    item.variantId,
                                  )
                                }
                                aria-label={`Remove ${item.product.name} from cart`}
                                className="grid h-8 w-8 shrink-0 place-items-center text-[#7a8984] transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
                              >
                                <Trash2 size={16} aria-hidden="true" />
                              </button>
                            </div>

                            <div className="mt-4 flex items-center justify-between gap-3">
                              <div
                                className="inline-flex h-9 items-center border border-[#ccd9d4] bg-white"
                                aria-label={`Quantity for ${item.product.name}`}
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    decreaseQuantity(
                                      item.product.id,
                                      item.quantity,
                                      item.variantId,
                                    )
                                  }
                                  aria-label={
                                    item.quantity === 1
                                      ? `Remove ${item.product.name}`
                                      : `Decrease ${item.product.name} quantity`
                                  }
                                  className="grid h-full w-9 place-items-center text-[#52615c] transition hover:bg-[#eff5f2] hover:text-[#10201b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#23745f]"
                                >
                                  {item.quantity === 1 ? (
                                    <Trash2 size={13} aria-hidden="true" />
                                  ) : (
                                    <Minus size={14} aria-hidden="true" />
                                  )}
                                </button>

                                <span
                                  aria-live="polite"
                                  className="min-w-9 border-x border-[#dce6e2] text-center text-sm font-bold text-[#10201b]"
                                >
                                  {item.quantity}
                                </span>

                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(
                                      item.product.id,
                                      item.quantity + 1,
                                      item.variantId,
                                    )
                                  }
                                  aria-label={`Increase ${item.product.name} quantity`}
                                  className="grid h-full w-9 place-items-center text-[#52615c] transition hover:bg-[#eff5f2] hover:text-[#10201b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#23745f]"
                                >
                                  <Plus size={14} aria-hidden="true" />
                                </button>
                              </div>

                              <p className="font-[Manrope] text-base font-bold text-[#10201b]">
                                {formatCurrency(itemTotal)}
                              </p>
                            </div>
                          </div>
                        </article>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <footer className="border-t border-[#dce6e2] bg-white px-5 py-5 sm:px-6">
                <div className="mb-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#52615c]">
                      Subtotal
                    </span>

                    <span className="font-[Manrope] text-xl font-bold text-[#10201b]">
                      {formatCurrency(subtotalValue)}
                    </span>
                  </div>

                  <p className="text-xs leading-5 text-[#7a8984]">
                    Shipping, taxes and applicable discounts are calculated
                    during checkout.
                  </p>
                </div>

                <Link
                  href="/checkout"
                  onClick={closeDrawer}
                  className="group flex min-h-14 w-full items-center justify-center gap-2 bg-[#23745f] px-6 py-4 text-base font-bold text-white transition hover:bg-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/25"
                >
                  Secure checkout
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#697873]">
                  <LockKeyhole size={13} aria-hidden="true" />
                  Secure and encrypted checkout
                </div>

                <Link
                  href="/cart"
                  onClick={closeDrawer}
                  className="mt-3 flex w-full items-center justify-center py-2 text-xs font-bold uppercase tracking-[0.1em] text-[#52615c] underline-offset-4 transition hover:text-[#23745f] hover:underline focus-visible:outline-none focus-visible:underline"
                >
                  View full cart
                </Link>
              </footer>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
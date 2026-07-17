import React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Heart,
  Leaf,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { Link, useLocation } from "wouter";
import { categories } from "../data/categories";
import { concerns } from "../data/concerns";
import { useCartStore } from "../store/cartStore";
import { useWishlistStore } from "../store/wishlistStore";
import { useUIStore } from "../store/uiStore";

type MegaMenuType = "shop" | "concerns";

type NavigationLink = {
  label: string;
  href: string;
  megaMenu?: MegaMenuType;
};

const navigationLinks: NavigationLink[] = [
  {
    label: "Shop",
    href: "/shop",
    megaMenu: "shop",
  },
  {
    label: "Shop by Concern",
    href: "/concerns",
    megaMenu: "concerns",
  },
  {
    label: "Routines",
    href: "/routines",
  },
  {
    label: "Best Sellers",
    href: "/shop?collection=best-sellers",
  },
  {
    label: "Our Story",
    href: "/about",
  },
];

export const SiteHeader: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [location] = useLocation();

  const [scrolled, setScrolled] = React.useState(false);
  const [activeMenu, setActiveMenu] =
    React.useState<MegaMenuType | null>(null);
  const [mobileExpandedMenu, setMobileExpandedMenu] =
    React.useState<MegaMenuType | null>(null);

  const totalCartItems = useCartStore((state) =>
    state.totalItems(),
  );

  const totalWishlistItems = useWishlistStore(
    (state) => state.ids.length,
  );

  const {
    setCartOpen,
    mobileMenuOpen,
    setMobileMenuOpen,
  } = useUIStore();

  const isHomePage = location === "/";
  const useSolidHeader =
    !isHomePage || scrolled || activeMenu !== null || mobileMenuOpen;

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  React.useEffect(() => {
    setMobileMenuOpen(false);
    setMobileExpandedMenu(null);
    setActiveMenu(null);
  }, [location, setMobileMenuOpen]);

  React.useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileMenuOpen, setMobileMenuOpen]);

  const isRouteActive = (href: string) => {
    const pathname = href.split("?")[0];

    if (pathname === "/") return location === "/";
    return location.startsWith(pathname);
  };

  const closeMegaMenu = () => {
    setActiveMenu(null);
  };

  return (
    <>
      {/* Desktop and mobile header */}
      <header
        className={`fixed left-0 right-0 top-0 z-50  transition-all duration-300 ${
          useSolidHeader
            ? "border-[#dce6e2] bg-white/95 text-[#10201b] shadow-[0_8px_30px_rgba(7,27,24,0.07)] backdrop-blur-xl"
            : "bg-transparent text-white z-50"
        }`}
        onMouseLeave={closeMegaMenu}
      >
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[76px] lg:px-12 xl:px-16">
          {/* Mobile menu */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="grid h-10 w-10 place-items-center transition hover:bg-black/5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 lg:hidden"
          >
            <Menu size={22} aria-hidden="true" />
          </button>

          {/* Logo */}
          <Link
            href="/"
            aria-label="Wellora homepage"
            className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
          >
            <span
              className={`grid h-10 w-10 place-items-center transition-colors duration-300 ${
                useSolidHeader
                  ? "bg-[#23745f] text-white"
                  : "bg-white/15 text-white backdrop-blur-md"
              }`}
            >
              <Leaf size={21} strokeWidth={1.8} aria-hidden="true" />
            </span>

            <span className="font-[Manrope] text-xl font-bold tracking-[-0.045em] sm:text-2xl">
              Wellora
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden h-full items-center lg:flex"
          >
            {navigationLinks.map((link) => {
              const isActive = isRouteActive(link.href);
              const menuIsOpen =
                link.megaMenu !== undefined &&
                activeMenu === link.megaMenu;

              return (
                <div
                  key={link.label}
                  className="flex h-full items-center"
                  onMouseEnter={() => {
                    if (link.megaMenu) {
                      setActiveMenu(link.megaMenu);
                    } else {
                      setActiveMenu(null);
                    }
                  }}
                >
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    aria-haspopup={
                      link.megaMenu ? "true" : undefined
                    }
                    aria-expanded={
                      link.megaMenu ? menuIsOpen : undefined
                    }
                    onFocus={() => {
                      if (link.megaMenu) {
                        setActiveMenu(link.megaMenu);
                      }
                    }}
                    className={`relative flex h-full items-center gap-1.5 px-3 text-[13px] font-bold transition-colors xl:px-4 ${
                      isActive || menuIsOpen
                        ? useSolidHeader
                          ? "text-[#23745f]"
                          : "text-[#e8ff70]"
                        : useSolidHeader
                          ? "text-[#34443e] hover:text-[#23745f]"
                          : "text-white/80 hover:text-white"
                    }`}
                  >
                    {link.label}

                    {link.megaMenu && (
                      <ChevronDown
                        size={14}
                        aria-hidden="true"
                        className={`transition-transform duration-300 ${
                          menuIsOpen ? "rotate-180" : ""
                        }`}
                      />
                    )}

                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 bottom-0 h-[2px] origin-left transition-transform duration-300 ${
                        isActive || menuIsOpen
                          ? "scale-x-100"
                          : "scale-x-0"
                      } ${
                        useSolidHeader
                          ? "bg-[#23745f]"
                          : "bg-[#e8ff70]"
                      }`}
                    />
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* User actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/search"
              aria-label="Search products"
              className="hidden h-10 w-10 place-items-center transition hover:bg-black/5 hover:text-[#23745f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 sm:grid"
            >
              <Search size={19} aria-hidden="true" />
            </Link>

            <Link
              href="/account"
              aria-label="My account"
              className="hidden h-10 w-10 place-items-center transition hover:bg-black/5 hover:text-[#23745f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 md:grid"
            >
              <User size={19} aria-hidden="true" />
            </Link>

            <Link
              href="/wishlist"
              aria-label={`Wishlist with ${totalWishlistItems} items`}
              className="relative grid h-10 w-10 place-items-center transition hover:bg-black/5 hover:text-[#23745f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
            >
              <Heart size={19} aria-hidden="true" />

              {totalWishlistItems > 0 && (
                <span className="absolute right-0.5 top-0.5 grid min-h-[17px] min-w-[17px] place-items-center bg-[#23745f] px-1 text-[9px] font-bold leading-none text-white">
                  {Math.min(totalWishlistItems, 99)}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open shopping cart with ${totalCartItems} items`}
              className="relative grid h-10 w-10 place-items-center transition hover:bg-black/5 hover:text-[#23745f] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
            >
              <ShoppingBag size={19} aria-hidden="true" />

              {totalCartItems > 0 && (
                <span className="absolute right-0.5 top-0.5 grid min-h-[17px] min-w-[17px] place-items-center bg-[#23745f] px-1 text-[9px] font-bold leading-none text-white">
                  {Math.min(totalCartItems, 99)}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop mega menu */}
        <AnimatePresence>
          {activeMenu && (
            <motion.div
              key={activeMenu}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: -6 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.22,
              }}
              className="absolute inset-x-0 top-full hidden border-t border-[#dce6e2] bg-white text-[#10201b] shadow-[0_24px_55px_rgba(7,27,24,0.12)] lg:block"
              onMouseEnter={() => setActiveMenu(activeMenu)}
            >
              <div className="mx-auto grid max-w-[1440px] grid-cols-[240px_1fr] gap-10 px-12 py-9 xl:px-16">
                {/* Mega menu introduction */}
                <div className="border-r border-[#dce6e2] pr-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#23745f]">
                    {activeMenu === "shop"
                      ? "Product categories"
                      : "Shop by concern"}
                  </p>

                  <h2 className="mt-3 font-[Manrope] text-2xl font-bold leading-tight tracking-[-0.035em]">
                    {activeMenu === "shop"
                      ? "Explore the complete collection."
                      : "Discover products by everyday need."}
                  </h2>

                  <p className="mt-4 text-sm leading-6 text-[#71817c]">
                    {activeMenu === "shop"
                      ? "Browse personal-care and wellness products across our key categories."
                      : "Use concern-based navigation for easier product discovery."}
                  </p>

                  <Link
                    href={
                      activeMenu === "shop"
                        ? "/shop"
                        : "/concerns"
                    }
                    className="group mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.13em] text-[#23745f]"
                  >
                    View all
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                {/* Category menu */}
                {activeMenu === "shop" && (
                  <div className="grid grid-cols-3 gap-5 xl:grid-cols-6">
                    {categories.slice(0, 6).map((category) => (
                      <Link
                        key={category.id}
                        href={category.href}
                        className="group min-w-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden bg-[#e6eeeb]">
                          <img
                            src={category.image}
                            alt={category.name}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-[#071b18]/45 to-transparent" />
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-bold transition group-hover:text-[#23745f]">
                            {category.name}
                          </span>

                          <ArrowRight
                            size={14}
                            className="shrink-0 text-[#23745f] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {/* Concern menu */}
                {activeMenu === "concerns" && (
                  <div className="grid grid-cols-3 gap-5 xl:grid-cols-6">
                    {concerns.slice(0, 6).map((concern) => (
                      <Link
                        key={concern.id}
                        href={`/concern/${concern.id}`}
                        className="group min-w-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20"
                      >
                        <div className="relative aspect-[4/3] overflow-hidden bg-[#e6eeeb]">
                          <img
                            src={concern.image}
                            alt={concern.name}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-[#071b18]/45 to-transparent" />
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-bold transition group-hover:text-[#23745f]">
                            {concern.name}
                          </span>

                          <ArrowRight
                            size={14}
                            className="shrink-0 text-[#23745f] opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile navigation overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-[100] lg:hidden">
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.25,
              }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 h-full w-full cursor-default bg-[#061614]/70 backdrop-blur-[3px]"
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={
                shouldReduceMotion ? false : { x: "-100%" }
              }
              animate={{ x: 0 }}
              exit={
                shouldReduceMotion ? { opacity: 0 } : { x: "-100%" }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      type: "spring",
                      damping: 30,
                      stiffness: 280,
                    }
              }
              className="absolute left-0 top-0 flex h-[100dvh] w-[90%] max-w-[400px] flex-col bg-white text-[#10201b] shadow-[20px_0_60px_rgba(0,0,0,0.22)]"
            >
              {/* Drawer header */}
              <div className="flex min-h-[72px] items-center justify-between border-b border-[#dce6e2] px-5">
                <Link
                  href="/"
                  className="flex items-center gap-2.5"
                >
                  <span className="grid h-10 w-10 place-items-center bg-[#23745f] text-white">
                    <Leaf size={20} aria-hidden="true" />
                  </span>

                  <span className="font-[Manrope] text-xl font-bold tracking-[-0.04em]">
                    Wellora
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="grid h-10 w-10 place-items-center border border-[#d5e1dc] transition hover:bg-[#10201b] hover:text-white"
                >
                  <X size={19} aria-hidden="true" />
                </button>
              </div>

              {/* Drawer content */}
              <div className="flex-1 overflow-y-auto overscroll-contain">
                <nav aria-label="Mobile primary navigation">
                  {navigationLinks.map((link) => {
                    const isExpanded =
                      link.megaMenu === mobileExpandedMenu;

                    if (link.megaMenu) {
                      return (
                        <div
                          key={link.label}
                          className="border-b border-[#dce6e2]"
                        >
                          <div className="grid grid-cols-[1fr_auto]">
                            <Link
                              href={link.href}
                              className="px-5 py-4 text-sm font-bold"
                            >
                              {link.label}
                            </Link>

                            <button
                              type="button"
                              onClick={() =>
                                setMobileExpandedMenu(
                                  isExpanded
                                    ? null
                                    : link.megaMenu!,
                                )
                              }
                              aria-expanded={isExpanded}
                              aria-label={`${
                                isExpanded ? "Collapse" : "Expand"
                              } ${link.label}`}
                              className="grid w-14 place-items-center border-l border-[#dce6e2] text-[#63736d]"
                            >
                              <ChevronDown
                                size={17}
                                className={`transition-transform ${
                                  isExpanded ? "rotate-180" : ""
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          </div>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.div
                                initial={
                                  shouldReduceMotion
                                    ? false
                                    : { height: 0, opacity: 0 }
                                }
                                animate={{
                                  height: "auto",
                                  opacity: 1,
                                }}
                                exit={{
                                  height: 0,
                                  opacity: 0,
                                }}
                                className="overflow-hidden bg-[#f3f7f5]"
                              >
                                <div className="grid grid-cols-2 gap-3 p-4">
                                  {(link.megaMenu === "shop"
                                    ? categories
                                    : concerns
                                  )
                                    .slice(0, 6)
                                    .map((item) => (
                                      <Link
                                        key={item.id}
                                        href={
                                          link.megaMenu === "shop"
                                            ? "href" in item
                                              ? item.href
                                              : `/category/${item.id}`
                                            : `/concern/${item.id}`
                                        }
                                        className="bg-white p-2"
                                      >
                                        <div className="aspect-[4/3] overflow-hidden bg-[#dfe8e4]">
                                          <img
                                            src={item.image}
                                            alt={item.name}
                                            loading="lazy"
                                            className="h-full w-full object-cover"
                                          />
                                        </div>

                                        <p className="mt-2 line-clamp-1 text-xs font-bold">
                                          {item.name}
                                        </p>
                                      </Link>
                                    ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={link.label}
                        href={link.href}
                        className={`flex items-center justify-between border-b border-[#dce6e2] px-5 py-4 text-sm font-bold ${
                          isRouteActive(link.href)
                            ? "bg-[#eff7f4] text-[#23745f]"
                            : ""
                        }`}
                      >
                        {link.label}
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    );
                  })}
                </nav>

                {/* Mobile account shortcuts */}
                <div className="grid grid-cols-3 border-b border-[#dce6e2] bg-[#f3f7f5]">
                  <Link
                    href="/search"
                    className="flex flex-col items-center gap-2 border-r border-[#dce6e2] px-2 py-5 text-xs font-bold"
                  >
                    <Search
                      size={19}
                      className="text-[#23745f]"
                      aria-hidden="true"
                    />
                    Search
                  </Link>

                  <Link
                    href="/account"
                    className="flex flex-col items-center gap-2 border-r border-[#dce6e2] px-2 py-5 text-xs font-bold"
                  >
                    <User
                      size={19}
                      className="text-[#23745f]"
                      aria-hidden="true"
                    />
                    Account
                  </Link>

                  <Link
                    href="/wishlist"
                    className="flex flex-col items-center gap-2 px-2 py-5 text-xs font-bold"
                  >
                    <Heart
                      size={19}
                      className="text-[#23745f]"
                      aria-hidden="true"
                    />
                    Wishlist
                  </Link>
                </div>
              </div>

              {/* Drawer footer */}
              <div className="border-t border-[#dce6e2] p-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setCartOpen(true);
                  }}
                  className="flex min-h-13 w-full items-center justify-center gap-2 bg-[#23745f] px-5 py-4 text-sm font-bold text-white"
                >
                  <ShoppingBag size={18} aria-hidden="true" />
                  View cart
                  {totalCartItems > 0 && ` (${totalCartItems})`}
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
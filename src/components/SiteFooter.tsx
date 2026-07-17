import React from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Facebook,
  Instagram,
  Leaf,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Youtube,
} from "lucide-react";
import { Link } from "wouter";

type FooterLink = {
  label: string;
  href: string;
};

type FooterColumn = {
  title: string;
  links: FooterLink[];
};

type SocialLinks = {
  instagram?: string;
  facebook?: string;
  youtube?: string;
};

type SiteFooterProps = {
  supportEmail?: string;
  socialLinks?: SocialLinks;
};

const footerColumns: FooterColumn[] = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/shop" },
      { label: "Best Sellers", href: "/shop?collection=best-sellers" },
      { label: "New Arrivals", href: "/shop?collection=new-arrivals" },
      { label: "Value Bundles", href: "/shop?collection=bundles" },
      { label: "Gift Cards", href: "/gift-cards" },
    ],
  },
  {
    title: "Discover",
    links: [
      { label: "Shop by Concern", href: "/concerns" },
      { label: "Shop by Routine", href: "/routines" },
      { label: "Ingredient Library", href: "/ingredients" },
      { label: "Expert Journal", href: "/journal" },
      { label: "Product Finder", href: "/product-finder" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Our Standards", href: "/standards" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Careers", href: "/careers" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "Track Order", href: "/track-order" },
      { label: "Shipping & Delivery", href: "/shipping" },
      { label: "Returns & Refunds", href: "/returns" },
      { label: "Frequently Asked Questions", href: "/faq" },
      { label: "Contact Support", href: "/support" },
    ],
  },
];

export const SiteFooter: React.FC<SiteFooterProps> = ({
  supportEmail = "care@wellora.com",
  socialLinks = {},
}) => {
  const currentYear = new Date().getFullYear();

  const availableSocialLinks = [
    {
      label: "Instagram",
      href: socialLinks.instagram,
      icon: Instagram,
    },
    {
      label: "Facebook",
      href: socialLinks.facebook,
      icon: Facebook,
    },
    {
      label: "YouTube",
      href: socialLinks.youtube,
      icon: Youtube,
    },
  ].filter(
    (
      social,
    ): social is {
      label: string;
      href: string;
      icon: React.ElementType;
    } => Boolean(social.href),
  );

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#061614] text-white">
      {/* Decorative lighting */}
      <div
        aria-hidden="true"
        className="absolute -left-52 top-16 h-[440px] w-[440px] rounded-full bg-[#23745f]/15 blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-56 right-0 h-[500px] w-[500px] rounded-full bg-[#e8ff70]/[0.07] blur-[160px]"
      />

      {/* Trust strip */}
      <div className="relative border-b border-white/15 bg-white/[0.035]">
        <div className="mx-auto grid max-w-[1440px] divide-y divide-white/15 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex items-center gap-3 py-5 sm:px-5 sm:first:pl-0">
            <ShieldCheck
              size={21}
              className="shrink-0 text-[#a9e8d0]"
              aria-hidden="true"
            />

            <div>
              <p className="text-sm font-bold text-white">
                Quality-focused products
              </p>
              <p className="mt-0.5 text-xs text-white/45">
                Clear product information
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 py-5 sm:px-5">
            <LockKeyhole
              size={20}
              className="shrink-0 text-[#a9e8d0]"
              aria-hidden="true"
            />

            <div>
              <p className="text-sm font-bold text-white">
                Protected checkout
              </p>
              <p className="mt-0.5 text-xs text-white/45">
                Secure payment processing
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 py-5 sm:px-5">
            <Mail
              size={20}
              className="shrink-0 text-[#a9e8d0]"
              aria-hidden="true"
            />

            <div>
              <p className="text-sm font-bold text-white">
                Customer assistance
              </p>
              <a
                href={`mailto:${supportEmail}`}
                className="mt-0.5 block text-xs text-white/45 transition hover:text-[#a9e8d0]"
              >
                {supportEmail}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="relative mx-auto max-w-[1440px] px-5 pb-10 pt-14 sm:px-8 sm:pt-16 lg:px-12 lg:pb-12 lg:pt-20 xl:px-16">
        <div className="grid gap-12 border-b border-white/15 pb-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:pb-16">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4 lg:pr-12">
            <Link
              href="/"
              aria-label="Wellora home"
              className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a9e8d0]"
            >
              <span className="grid h-11 w-11 place-items-center bg-[#a9e8d0] text-[#071b18]">
                <Leaf size={23} strokeWidth={1.8} aria-hidden="true" />
              </span>

              <span className="font-[Manrope] text-2xl font-bold tracking-[-0.04em] text-white">
                Wellora
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/55">
              Thoughtfully developed personal-care and wellness products
              designed to fit naturally into everyday routines.
            </p>

            <div className="mt-8 border-l-2 border-[#a9e8d0] pl-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#a9e8d0]">
                Need assistance?
              </p>

              <a
                href={`mailto:${supportEmail}`}
                className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#a9e8d0]"
              >
                {supportEmail}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            {availableSocialLinks.length > 0 && (
              <div
                className="mt-8 flex items-center gap-2"
                aria-label="Wellora social media"
              >
                {availableSocialLinks.map(
                  ({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow Wellora on ${label}`}
                      className="grid h-11 w-11 place-items-center border border-white/20 text-white/65 transition duration-300 hover:border-[#a9e8d0] hover:bg-[#a9e8d0] hover:text-[#071b18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a9e8d0]"
                    >
                      <Icon size={18} aria-hidden="true" />
                    </a>
                  ),
                )}
              </div>
            )}
          </div>

          {/* Navigation */}
          {footerColumns.map((column) => (
            <nav
              key={column.title}
              aria-label={`${column.title} links`}
              className="lg:col-span-2"
            >
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#a9e8d0]">
                {column.title}
              </h2>

              <ul className="mt-6 space-y-3.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm text-white/55 transition duration-300 hover:text-white focus-visible:outline-none focus-visible:text-white"
                    >
                      <span className="h-px w-0 bg-[#a9e8d0] transition-all duration-300 group-hover:w-3" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Medical disclaimer */}
        <div className="border-b border-white/15 py-7">
          <p className="max-w-5xl text-[11px] leading-5 text-white/35">
            Product information and journal content are provided for general
            educational and product-discovery purposes. They are not intended
            to diagnose, treat, cure or prevent any disease and should not
            replace advice from a qualified healthcare professional. Always
            review individual product labels, ingredients, directions and
            warnings before use.
          </p>
        </div>

        {/* Legal bottom bar */}
        <div className="flex flex-col gap-6 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-xs text-white/40">
            © {currentYear} Wellora Wellness. DEMO WEBSITE.
          </p>

          <nav
            aria-label="Legal links"
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <Link
              href="/privacy-policy"
              className="text-xs text-white/45 transition hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-xs text-white/45 transition hover:text-white"
            >
              Terms of Use
            </Link>

            <Link
              href="/shipping"
              className="text-xs text-white/45 transition hover:text-white"
            >
              Shipping Policy
            </Link>

            <Link
              href="/returns"
              className="text-xs text-white/45 transition hover:text-white"
            >
              Returns Policy
            </Link>
          </nav>

          <div className="flex items-center justify-between gap-5 lg:justify-end">
            <div className="flex items-center gap-2 text-xs font-semibold text-white/45">
              <LockKeyhole
                size={14}
                className="text-[#a9e8d0]"
                aria-hidden="true"
              />
              Secure payment options
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="grid h-10 w-10 place-items-center border border-white/20 text-white/65 transition duration-300 hover:border-[#a9e8d0] hover:bg-[#a9e8d0] hover:text-[#071b18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a9e8d0]"
            >
              <ArrowUp size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
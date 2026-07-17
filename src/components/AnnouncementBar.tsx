import React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Gift,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

type Announcement = {
  id: string;
  message: string;
  mobileMessage: string;
  icon: React.ElementType;
  couponCode?: string;
};

const announcements: Announcement[] = [
  {
    id: "welcome-offer",
    message: "Get 10% off your first order",
    mobileMessage: "10% off your first order",
    icon: Sparkles,
    couponCode: "WELCOME10",
  },
  {
    id: "free-shipping",
    message: "Free standard shipping on eligible orders above ₹999",
    mobileMessage: "Free shipping above ₹999",
    icon: Truck,
  },
  {
    id: "prepaid-gift",
    message: "Receive a complimentary wellness gift on eligible prepaid orders",
    mobileMessage: "Free gift on eligible prepaid orders",
    icon: Gift,
  },
  {
    id: "quality-products",
    message: "Thoughtfully developed products with quality-focused formulations",
    mobileMessage: "Quality-focused wellness formulations",
    icon: ShieldCheck,
  },
];

const ROTATION_DELAY = 4500;

export const AnnouncementBar: React.FC = () => {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [isHovered, setIsHovered] = React.useState(false);
  const [copiedCode, setCopiedCode] = React.useState<string | null>(null);

  const shouldReduceMotion = useReducedMotion();
  const currentAnnouncement = announcements[currentIndex];
  const Icon = currentAnnouncement.icon;

  const showNextAnnouncement = React.useCallback(() => {
    setCurrentIndex((previous) => (previous + 1) % announcements.length);
    setCopiedCode(null);
  }, []);

  const showPreviousAnnouncement = React.useCallback(() => {
    setCurrentIndex((previous) =>
      previous === 0 ? announcements.length - 1 : previous - 1,
    );
    setCopiedCode(null);
  }, []);

  React.useEffect(() => {
    if (!isPlaying || isHovered || shouldReduceMotion) return;

    const timer = window.setInterval(
      showNextAnnouncement,
      ROTATION_DELAY,
    );

    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered, shouldReduceMotion, showNextAnnouncement]);

  const copyCouponCode = async () => {
    const code = currentAnnouncement.couponCode;

    if (!code) return;

    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);

      window.setTimeout(() => {
        setCopiedCode(null);
      }, 2000);
    } catch {
      setCopiedCode(null);
    }
  };

  return (
    <aside
      aria-label="Store announcements"
      className="relative z-50 border-b border-white/10 bg-[#123d33] text-white"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsHovered(false);
        }
      }}
    >
      <div className="mx-auto flex h-10 max-w-[1440px] items-center px-2 sm:h-11 sm:px-5 lg:px-8">
        {/* Previous button */}
        <button
          type="button"
          onClick={showPreviousAnnouncement}
          aria-label="Previous announcement"
          className="grid h-8 w-8 shrink-0 place-items-center text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff70]"
        >
          <ChevronLeft size={16} aria-hidden="true" />
        </button>

        {/* Announcement content */}
        <div className="relative flex min-w-0 flex-1 items-center justify-center overflow-hidden px-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentAnnouncement.id}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -12 }
              }
              transition={{
                duration: shouldReduceMotion ? 0 : 0.25,
                ease: "easeOut",
              }}
              className="flex min-w-0 items-center justify-center gap-2 text-center"
            >
              <Icon
                size={14}
                strokeWidth={2}
                aria-hidden="true"
                className="hidden shrink-0 text-[#dfffa0] xs:block"
              />

              <span className="truncate text-[11px] font-semibold tracking-[0.02em] sm:text-xs">
                <span className="sm:hidden">
                  {currentAnnouncement.mobileMessage}
                </span>

                <span className="hidden sm:inline">
                  {currentAnnouncement.message}
                </span>
              </span>

              {currentAnnouncement.couponCode && (
                <>
                  <span
                    aria-hidden="true"
                    className="hidden h-3 w-px bg-white/30 sm:block"
                  />

                  <button
                    type="button"
                    onClick={copyCouponCode}
                    aria-label={`Copy coupon code ${currentAnnouncement.couponCode}`}
                    className="group inline-flex shrink-0 items-center gap-1.5 border border-dashed border-white/40 bg-white/10 px-2 py-1 font-mono text-[10px] font-bold tracking-[0.1em] text-[#e8ff70] transition hover:border-[#e8ff70] hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff70] sm:px-2.5 sm:text-[11px]"
                  >
                    {copiedCode === currentAnnouncement.couponCode ? (
                      <>
                        <Check size={12} aria-hidden="true" />
                        <span className="hidden xs:inline">COPIED</span>
                      </>
                    ) : (
                      <>
                        {currentAnnouncement.couponCode}
                        <Copy
                          size={11}
                          aria-hidden="true"
                          className="opacity-70 transition group-hover:opacity-100"
                        />
                      </>
                    )}
                  </button>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Play/pause */}
        {!shouldReduceMotion && (
          <button
            type="button"
            onClick={() => setIsPlaying((playing) => !playing)}
            aria-label={
              isPlaying
                ? "Pause announcements"
                : "Play announcements"
            }
            className="hidden h-8 w-8 shrink-0 place-items-center text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff70] sm:grid"
          >
            {isPlaying ? (
              <Pause size={13} aria-hidden="true" />
            ) : (
              <Play size={13} aria-hidden="true" />
            )}
          </button>
        )}

        {/* Next button */}
        <button
          type="button"
          onClick={showNextAnnouncement}
          aria-label="Next announcement"
          className="grid h-8 w-8 shrink-0 place-items-center text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff70]"
        >
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>

      {/* Autoplay progress */}
      {isPlaying && !isHovered && !shouldReduceMotion && (
        <motion.div
          key={currentAnnouncement.id}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-[#e8ff70]"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            duration: ROTATION_DELAY / 1000,
            ease: "linear",
          }}
        />
      )}

      {/* Screen-reader feedback */}
      <span className="sr-only" aria-live="polite">
        {copiedCode
          ? `Coupon code ${copiedCode} copied`
          : currentAnnouncement.message}
      </span>
    </aside>
  );
};
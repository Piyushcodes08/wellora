import React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Gift,
  LoaderCircle,
  LockKeyhole,
  Mail,
  Sparkles,
} from "lucide-react";
import { Link } from "wouter";

type FormStatus = "idle" | "loading" | "success" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const NewsletterSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const [email, setEmail] = React.useState("");
  const [consent, setConsent] = React.useState(false);
  const [status, setStatus] = React.useState<FormStatus>("idle");
  const [error, setError] = React.useState("");

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setStatus("error");
      setError("Please enter a valid email address.");
      return;
    }

    if (!consent) {
      setStatus("error");
      setError("Please accept the email consent to continue.");
      return;
    }

    setStatus("loading");
    setError("");

    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: normalizedEmail,
          marketingConsent: true,
          source: "homepage",
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message ||
            "Subscription could not be completed. Please try again.",
        );
      }

      setStatus("success");
    } catch (requestError) {
      setStatus("error");
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="relative overflow-hidden bg-[#eef4f1] py-16 sm:py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#23745f]/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial={
            shouldReduceMotion ? false : { opacity: 0, y: 24 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="grid overflow-hidden bg-[#071b18] shadow-[0_30px_90px_rgba(7,27,24,0.16)] lg:grid-cols-[0.85fr_1.15fr]"
        >
          {/* Offer panel */}
          <div className="relative overflow-hidden border-b border-white/15 p-7 text-white sm:p-10 lg:min-h-[560px] lg:border-b-0 lg:border-r lg:p-12 xl:p-14">
            <div
              aria-hidden="true"
              className="absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-[#2e9175]/25 blur-[100px]"
            />

            <div
              aria-hidden="true"
              className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-[#e8ff70]/10 blur-[100px]"
            />

            <div className="relative flex h-full flex-col">
              <div className="inline-flex w-fit items-center gap-2 border border-[#a9e8d0]/30 bg-[#a9e8d0]/10 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#a9e8d0]">
                <Gift size={15} aria-hidden="true" />
                New subscriber benefit
              </div>

              <div className="my-auto py-12">
                <p className="font-[Manrope] text-[clamp(5rem,10vw,8rem)] font-bold leading-none tracking-[-0.08em] text-[#e8ff70]">
                  10%
                </p>

                <h3 className="mt-2 font-[Manrope] text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl">
                  off your first order
                </h3>

                <p className="mt-5 max-w-md text-sm leading-7 text-white/60">
                  Join our community and receive your eligible welcome
                  offer directly in your inbox.
                </p>
              </div>

              <div className="grid gap-3 border-t border-white/15 pt-6 text-xs font-medium text-white/60 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {[
                  "Early product access",
                  "Wellness education",
                  "Subscriber offers",
                  "Unsubscribe anytime",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <Check
                      size={14}
                      className="text-[#a9e8d0]"
                      aria-hidden="true"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Subscription panel */}
          <div className="relative flex min-h-[520px] items-center bg-white p-7 sm:p-10 lg:p-12 xl:p-16">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 18 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  aria-live="polite"
                  className="w-full"
                >
                  <div className="grid h-16 w-16 place-items-center bg-[#e7f3ed] text-[#23745f]">
                    <CheckCircle2 size={31} aria-hidden="true" />
                  </div>

                  <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-[#23745f]">
                    Subscription confirmed
                  </p>

                  <h2 className="mt-3 font-[Manrope] text-2xl font-bold leading-[1.05] tracking-[-0.045em] text-[#10201b] sm:text-3xl lg:text-4xl">
                    Welcome to
                    <span className="block text-[#23745f]">
                      the community.
                    </span>
                  </h2>

                  <p className="mt-5 max-w-lg text-sm leading-7 text-[#63736d] sm:text-base">
                    Subscription details and any eligible welcome offer
                    will be sent to{" "}
                    <strong className="font-semibold text-[#10201b]">
                      {email}
                    </strong>
                    .
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setEmail("");
                      setConsent(false);
                      setStatus("idle");
                    }}
                    className="mt-8 border border-[#b9ccc5] px-6 py-3 text-sm font-bold text-[#10201b] transition hover:border-[#10201b] hover:bg-[#10201b] hover:text-white"
                  >
                    Subscribe another email
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 18 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="w-full"
                >
                  <div className="mb-4 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#23745f]">
                    <span className="h-px w-8 bg-[#23745f]" />
                    <Sparkles size={15} aria-hidden="true" />
                    Stay connected
                  </div>

                  <h2
                    id="newsletter-heading"
                    className="font-[Manrope] text-2xl font-bold leading-[1.05] tracking-[-0.045em] text-[#10201b] sm:text-3xl lg:text-4xl"
                  >
                    Good routines
                    <span className="block text-[#23745f]">
                      start here.
                    </span>
                  </h2>

                  <p className="mt-5 max-w-xl text-sm leading-7 text-[#63736d] sm:text-base">
                    Receive product updates, practical wellness education
                    and selected subscriber offers.
                  </p>

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-8"
                  >
                    <label
                      htmlFor="newsletter-email"
                      className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[#52615c]"
                    >
                      Email address
                    </label>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <div className="relative min-w-0 flex-1">
                        <Mail
                          size={18}
                          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#7a8b85]"
                          aria-hidden="true"
                        />

                        <input
                          id="newsletter-email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          value={email}
                          onChange={(event) => {
                            setEmail(event.target.value);

                            if (status === "error") {
                              setStatus("idle");
                              setError("");
                            }
                          }}
                          placeholder="you@example.com"
                          disabled={status === "loading"}
                          aria-invalid={status === "error"}
                          aria-describedby="newsletter-error"
                          className="h-14 w-full border border-[#c8d6d1] bg-[#f7f9f8] pl-12 pr-4 text-sm font-semibold text-[#10201b] outline-none transition placeholder:font-normal placeholder:text-[#98a59f] focus:border-[#23745f] focus:bg-white focus:ring-4 focus:ring-[#23745f]/10 disabled:opacity-60"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="group inline-flex h-14 min-w-[155px] items-center justify-center gap-2 bg-[#23745f] px-6 text-sm font-bold text-white transition hover:bg-[#195c4b] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#23745f]/20 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {status === "loading" ? (
                          <>
                            <LoaderCircle
                              size={17}
                              className="animate-spin"
                              aria-hidden="true"
                            />
                            Joining
                          </>
                        ) : (
                          <>
                            Join now
                            <ArrowRight
                              size={17}
                              className="transition-transform group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </>
                        )}
                      </button>
                    </div>

                    <label className="mt-5 flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(event) => {
                          setConsent(event.target.checked);

                          if (status === "error") {
                            setStatus("idle");
                            setError("");
                          }
                        }}
                        disabled={status === "loading"}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#23745f]"
                      />

                      <span className="text-xs leading-5 text-[#71817c]">
                        I agree to receive promotional and educational
                        emails. I can unsubscribe at any time.
                      </span>
                    </label>

                    <AnimatePresence>
                      {status === "error" && (
                        <motion.p
                          id="newsletter-error"
                          role="alert"
                          initial={
                            shouldReduceMotion
                              ? false
                              : { opacity: 0, y: -5 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="mt-4 border-l-2 border-red-500 bg-red-50 px-3 py-2 text-xs font-medium leading-5 text-red-700"
                        >
                          {error}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <div className="mt-7 flex items-start gap-2 border-t border-[#dce6e2] pt-5">
                      <LockKeyhole
                        size={15}
                        className="mt-0.5 shrink-0 text-[#23745f]"
                        aria-hidden="true"
                      />

                      <p className="text-[11px] leading-5 text-[#71817c]">
                        Your information is handled according to our{" "}
                        <Link
                          href="/privacy-policy"
                          className="font-semibold text-[#23745f] underline underline-offset-2"
                        >
                          Privacy Policy
                        </Link>
                        . Welcome-offer eligibility and exclusions may
                        apply.
                      </p>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
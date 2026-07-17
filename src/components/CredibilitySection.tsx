import React from "react";
import {
  BadgeCheck,
  CheckCircle2,
  CreditCard,
  FlaskConical,
  Headphones,
  Leaf,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

type CredibilityClaim = {
  icon: React.ElementType;
  title: string;
  description: string;
};

const claims: CredibilityClaim[] = [
  {
    icon: Stethoscope,
    title: "Clinically Evaluated",
    description: "Products assessed using established quality standards.",
  },
  {
    icon: ShieldCheck,
    title: "Dermatologically Tested",
    description: "Selected products tested for skin compatibility.",
  },
  {
    icon: FlaskConical,
    title: "Quality Ingredients",
    description: "Carefully selected ingredients with transparent information.",
  },
  {
    icon: Leaf,
    title: "Cruelty-Free",
    description: "Created without animal testing where expressly stated.",
  },
  {
    icon: CheckCircle2,
    title: "Certified Facilities",
    description: "Manufactured through quality-controlled facilities.",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Protected checkout through trusted payment providers.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description: "Responsive assistance before and after your purchase.",
  },
];

export const CredibilitySection: React.FC = () => {
  return (
    <section
      aria-labelledby="credibility-heading"
      className="border-y border-[#dbe5e1] bg-white"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16 xl:px-16">
        {/* Section heading */}
        <div className="mb-9 flex flex-col justify-between gap-4 border-b border-[#e3ebe8] pb-7 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#23745f]">
              <BadgeCheck size={16} aria-hidden="true" />
              Our standards
            </div>

            <h2
              id="credibility-heading"
              className="font-[Manrope] text-2xl font-bold tracking-[-0.03em] text-[#10201b] sm:text-3xl lg:text-4xl"
            >
              Wellness you can choose with confidence
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-[#5d6c67] md:text-right">
            Clear product information, responsible quality practices and
            dependable customer service at every step.
          </p>
        </div>

        {/* Feature list */}
        <div className="relative">
          <div
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-7 lg:gap-0 lg:overflow-visible lg:pb-0"
            aria-label="Product and service standards"
          >
            {claims.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className={`group min-w-[230px] snap-start px-5 py-6 transition-colors duration-300 hover:bg-[#f3f8f6] lg:min-w-0 lg:px-4 ${
                  index !== claims.length - 1
                    ? "border-r border-[#e3ebe8]"
                    : ""
                }`}
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center border border-[#cfe0da] bg-[#eff7f4] text-[#23745f] transition-colors duration-300 group-hover:border-[#23745f] group-hover:bg-[#23745f] group-hover:text-white">
                  <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
                </div>

                <h3 className="min-h-10 text-sm font-bold leading-5 text-[#10201b]">
                  {title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-[#697873]">
                  {description}
                </p>
              </article>
            ))}
          </div>

          {/* Mobile scroll indicator */}
          <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#697873] lg:hidden">
            <span className="h-px w-8 bg-[#23745f]" />
            Swipe to explore
          </div>
        </div>
      </div>
    </section>
  );
};
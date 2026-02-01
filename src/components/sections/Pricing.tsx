"use client";

import { motion } from "framer-motion";
import { FaCheck } from "react-icons/fa";
import { pricingTiers, packageTiers, pricingNote } from "@/lib/data/pricing";
import { trackPricingView, trackQuoteClick } from "@/lib/tracking";

interface PricingProps {
  onOpenQuoteModal?: () => void;
}

export default function Pricing({ onOpenQuoteModal }: PricingProps) {
  const handlePricingClick = (tierId: string) => {
    trackPricingView(tierId);
    trackQuoteClick("home", `pricing_${tierId}`);
    onOpenQuoteModal?.();
  };

  return (
    <section id="pricing" className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="mb-4 text-[var(--color-navy)]">
            Transparent Pricing
          </h2>
          <p className="text-[var(--color-gray)] text-base max-w-xl mx-auto">
            Clear rates by home size. No hidden fees.
          </p>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`pricing-card ${tier.isPopular ? "pricing-card-featured" : ""}`}
            >
              <h4 className="text-lg font-semibold text-[var(--color-navy)] mb-1">
                {tier.title}
              </h4>
              <p className="text-[var(--color-gray)] text-xs mb-5">
                {tier.subtitle}
              </p>

              <div className="mb-5">
                {tier.isCustom ? (
                  <div className="text-xl font-semibold text-[var(--color-navy)]">
                    Custom Quote
                  </div>
                ) : (
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-xs text-[var(--color-gray)]">From</span>
                    <span className="text-2xl font-bold text-[var(--color-navy)]">
                      {tier.priceFrom.toLocaleString()}
                    </span>
                    <span className="text-xs text-[var(--color-gray)]">{tier.priceUnit}</span>
                  </div>
                )}
              </div>

              <ul className="space-y-2 mb-6 text-left">
                {tier.features.slice(0, 4).map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[var(--color-gray)]">
                    <FaCheck className="text-[var(--color-orange)] mt-0.5 flex-shrink-0 text-[10px]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handlePricingClick(tier.id)}
                className={`btn w-full justify-center text-sm ${
                  tier.isPopular ? "btn-primary" : "btn-secondary"
                }`}
              >
                Get Quote
              </button>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center text-[var(--color-gray-light)] text-xs"
        >
          {pricingNote}
        </motion.p>
      </div>
    </section>
  );
}

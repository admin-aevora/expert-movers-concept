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
          className="text-center mb-16"
        >
          <h2 className="mb-4 text-[var(--color-navy)]">
            Transparent <span className="text-[var(--color-orange)]">Pricing</span> You Can Trust
          </h2>
          <p className="text-[var(--color-gray)] text-lg max-w-2xl mx-auto">
            No hidden fees, no surprises. Get a clear quote upfront with our straightforward pricing.
          </p>
        </motion.div>

        {/* Package Pricing */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {packageTiers.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`pricing-card ${tier.isPopular ? "pricing-card-featured" : ""}`}
            >
              <h4 className="text-xl font-bold text-[var(--color-navy)] mb-1">{tier.title}</h4>
              <p className="text-[var(--color-gray)] text-sm mb-6">{tier.subtitle}</p>
              <div className="mb-6">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-sm text-[var(--color-gray)]">From</span>
                  <span className="text-3xl font-bold text-[var(--color-navy)]">
                    {tier.priceFrom.toLocaleString()}
                  </span>
                  <span className="text-sm text-[var(--color-gray)]">{tier.priceUnit}</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8 text-left">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[var(--color-gray)]">
                    <FaCheck className="text-[var(--color-orange)] mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handlePricingClick(tier.id)}
                className={`btn w-full justify-center ${tier.isPopular ? "btn-primary" : "btn-secondary"}`}
              >
                Order Package
              </button>
            </motion.div>
          ))}
        </div>

        {/* Size-Based Pricing */}
        <div className="text-center mb-8">
          <h3 className="text-[var(--color-navy)] text-2xl font-bold">
            Size-Based <span className="text-[var(--color-orange)]">Pricing</span>
          </h3>
          <p className="text-[var(--color-gray)] mt-2">
            Transparent starting rates by home size.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`pricing-card ${tier.isPopular ? "pricing-card-featured" : ""}`}
            >
              {/* Title */}
              <h4 className="text-xl font-bold text-[var(--color-navy)] mb-1">
                {tier.title}
              </h4>
              <p className="text-[var(--color-gray)] text-sm mb-6">
                {tier.subtitle}
              </p>

              {/* Price */}
              <div className="mb-6">
                {tier.isCustom ? (
                  <div className="text-2xl font-bold text-[var(--color-navy)]">
                    Custom Quote
                  </div>
                ) : (
                  <>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-sm text-[var(--color-gray)]">From</span>
                      <span className="text-3xl font-bold text-[var(--color-navy)]">
                        {tier.priceFrom.toLocaleString()}
                      </span>
                      <span className="text-sm text-[var(--color-gray)]">{tier.priceUnit}</span>
                    </div>
                  </>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 text-left">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[var(--color-gray)]">
                    <FaCheck className="text-[var(--color-orange)] mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={() => handlePricingClick(tier.id)}
                className={`btn w-full justify-center ${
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
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-[var(--color-gray)] text-sm"
        >
          {pricingNote}
        </motion.p>
      </div>
    </section>
  );
}

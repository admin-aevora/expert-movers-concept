"use client";

import { motion } from "framer-motion";
import { FaShieldAlt, FaUsers, FaMoneyBillWave, FaGem, FaClock, FaHeadset } from "react-icons/fa";
import { whyChooseUs } from "@/lib/data/services";
import { trackQuoteClick } from "@/lib/tracking";

interface WhyChooseUsProps {
  onOpenQuoteModal?: () => void;
}

// Icon mapping for each trust point
const iconMap: Record<string, typeof FaShieldAlt> = {
  licensed: FaShieldAlt,
  trained: FaUsers,
  pricing: FaMoneyBillWave,
  valuables: FaGem,
  ontime: FaClock,
  support: FaHeadset,
};

export default function WhyChooseUs({ onOpenQuoteModal }: WhyChooseUsProps) {
  const handleQuoteClick = () => {
    trackQuoteClick("home", "why_choose_us");
    onOpenQuoteModal?.();
  };

  return (
    <section className="section section-alt">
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
            Why Choose Us
          </h2>
          <p className="text-[var(--color-gray)] text-base max-w-xl mx-auto">
            14+ years of trusted service across the UAE.
          </p>
        </motion.div>

        {/* Trust Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyChooseUs.map((item, index) => {
            const Icon = iconMap[item.id] || FaShieldAlt;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="text-center"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-[var(--color-orange)]/10 text-[var(--color-orange)] rounded-lg mx-auto mb-4">
                  <Icon className="text-xl" />
                </div>
                <h4 className="text-base font-semibold mb-2 text-[var(--color-navy)]">
                  {item.title}
                </h4>
                <p className="text-[var(--color-gray)] text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-14"
        >
          <button onClick={handleQuoteClick} className="btn btn-primary">
            Get a Free Quote
          </button>
        </motion.div>
      </div>
    </section>
  );
}

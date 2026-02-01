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
          className="text-center mb-16"
        >
          <h2 className="mb-5 tracking-tight text-[var(--color-navy)]">
            Why Customers <span className="text-[var(--color-orange)]">Trust</span> Expert Mover
          </h2>
          <p className="text-[var(--color-gray)] text-lg max-w-2xl mx-auto leading-relaxed">
            14+ years of reliable service. We&apos;ve built our reputation on professionalism, 
            transparency, and results.
          </p>
        </motion.div>

        {/* Trust Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {whyChooseUs.map((item, index) => {
            const Icon = iconMap[item.id] || FaShieldAlt;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="light-card p-7 group"
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 flex items-center justify-center bg-[var(--color-orange)] text-white flex-shrink-0 group-hover:bg-[var(--color-navy)] transition-colors">
                    <Icon className="text-2xl" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-3 text-[var(--color-navy)] tracking-tight">
                      {item.title}
                    </h4>
                    <p className="text-[var(--color-gray)] text-base leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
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
          className="text-center"
        >
          <button onClick={handleQuoteClick} className="btn btn-primary btn-lg">
            Get a Free Quote
          </button>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { FaClipboardList, FaCalculator, FaTruck, FaCheckCircle } from "react-icons/fa";
import { howItWorks } from "@/lib/data/services";
import { trackQuoteClick } from "@/lib/tracking";

interface HowItWorksProps {
  onOpenQuoteModal?: () => void;
}

// Icon mapping for each step
const stepIcons = [FaClipboardList, FaCalculator, FaTruck, FaCheckCircle];

export default function HowItWorks({ onOpenQuoteModal }: HowItWorksProps) {
  const handleQuoteClick = () => {
    trackQuoteClick("home", "how_it_works");
    onOpenQuoteModal?.();
  };

  return (
    <section className="section section-white">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4 text-[var(--color-navy)]">
            How It Works
          </h2>
          <p className="text-[var(--color-gray)] text-base max-w-xl mx-auto">
            Four simple steps to a stress-free move.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {howItWorks.map((step, index) => {
            const Icon = stepIcons[index];
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                {/* Step number */}
                <div className="w-10 h-10 flex items-center justify-center bg-[var(--color-orange)]/10 text-[var(--color-orange)] rounded-lg mx-auto mb-4 font-semibold">
                  {step.step}
                </div>
                
                {/* Content */}
                <h4 className="text-base font-semibold mb-2 text-[var(--color-navy)]">
                  {step.title}
                </h4>
                <p className="text-[var(--color-gray)] text-sm leading-relaxed">
                  {step.description}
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
          className="text-center mt-12"
        >
          <button onClick={handleQuoteClick} className="btn btn-primary">
            Get Started
          </button>
        </motion.div>
      </div>
    </section>
  );
}
